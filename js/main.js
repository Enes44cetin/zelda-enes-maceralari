import {
  loadSave,
  markStarted,
  recordMemoryCollected,
  recordLevelCompletion,
  setSoundPreference,
  syncLegacyMemories,
  getCollectedMemoriesCount,
} from './storage.js';
import { sound } from './audio.js';
import { preloadCharacterPhotos, preloadStoryObjects } from './assets.js';
import { InputManager } from './engine/input.js';
import { GameEngine } from './engine/game.js';
import { TitleSceneController } from './ui/title_scene.js';
import { MapController } from './ui/map.js';
import { AlbumController } from './ui/album.js';
import { HeartIrisTransition } from './ui/transition.js';
import { HudController } from './ui/hud.js';
import { DialogueController } from './ui/dialogue.js';
import { LEVELS_META, getLevelMemories } from './levels/index.js';

// Ekran elementleri
const screens = {
  title: document.getElementById('screen-title'),
  map: document.getElementById('screen-map'),
  game: document.getElementById('screen-game'),
};

const btnStart = document.getElementById('btn-start');
const btnTitleAlbum = document.getElementById('btn-title-album');
const titleAlbumCount = document.getElementById('title-album-count');
const btnMapBack = document.getElementById('btn-map-back');
const btnMapAlbum = document.getElementById('btn-map-album');
const soundButtons = document.querySelectorAll('.sound-btn');
const fullscreenButtons = document.querySelectorAll('.fullscreen-btn');

const pauseModal = document.getElementById('pause-modal');
const pauseSubtitle = document.getElementById('pause-level-subtitle');
const btnGamePause = document.getElementById('btn-game-pause');
const btnResume = document.getElementById('btn-resume');
const btnRestart = document.getElementById('btn-restart');
const btnToMap = document.getElementById('btn-to-map');
const btnSwitchChar = document.getElementById('btn-switch-char');

const memoryBanner = document.getElementById('memory-banner');
const memoryBannerIcon = document.getElementById('memory-banner-icon');
const memoryBannerTitle = document.getElementById('memory-banner-title');
const memoryBannerNote = document.getElementById('memory-banner-note');

const completeModal = document.getElementById('complete-modal');
const completeTitle = document.getElementById('complete-title');
const completeStars = document.getElementById('complete-stars');
const completeScore = document.getElementById('complete-score');
const btnCompleteMap = document.getElementById('btn-complete-map');
const btnCompleteReplay = document.getElementById('btn-complete-replay');

const titleBgCanvas = document.getElementById('title-bg-canvas');
const irisCanvas = document.getElementById('iris-transition-canvas');
const gameCanvas = document.getElementById('game-canvas');

let currentScreen = 'title';
let currentLevelData = null;
let lastPlayedLevelId = 1;
let memoryBannerTimer = null;

const titleScene = new TitleSceneController(titleBgCanvas);
const iris = new HeartIrisTransition(irisCanvas);
const album = new AlbumController();
const hud = new HudController();
const dialogue = new DialogueController();

const input = new InputManager({
  leftBtn: document.getElementById('touch-left-btn'),
  rightBtn: document.getElementById('touch-right-btn'),
  jumpBtn: document.getElementById('touch-jump-btn'),
  actionBtn: document.getElementById('touch-action-btn'),
  onAnyInteraction: () => sound.unlock(),
  onPauseKey: () => {
    if (
      currentScreen === 'game' &&
      !dialogue.active &&
      !album.active &&
      completeModal.classList.contains('hidden')
    ) {
      togglePause();
    }
  },
  onSwitchCharKey: () => {
    if (currentScreen === 'game' && !game.paused) {
      const next = game.switchCharacter();
      if (next) game._emitHud();
    }
  },
});

const game = new GameEngine(gameCanvas, input, {
  onHudUpdate: (state) => hud.update(state),
  onMemoryCollected: (info) => {
    if (info.assetKey) {
      recordMemoryCollected(info.assetKey, info.levelId);
      refreshTitleMeta();
    }
    showMemoryBanner(info);
  },
  onOpenDialogue: (lines, onFinish) => dialogue.open(lines, onFinish),
  onLevelComplete: ({ level, stars, score }) => handleLevelComplete(level, stars, score),
});

const mapCtrl = new MapController({
  onPlayLevel: (levelMeta) => {
    if (!levelMeta || !levelMeta.ready || !levelMeta.data) return;
    lastPlayedLevelId = levelMeta.id;
    iris.run(() => {
      startLevel(levelMeta.data);
    });
  },
});

function showMemoryBanner({ icon, title, note, duringRace = false }) {
  memoryBannerIcon.textContent = icon || '⭐';
  memoryBannerTitle.textContent = title || 'Özel Anı';
  memoryBannerNote.textContent = note || '';
  memoryBanner.classList.toggle('race-offset', Boolean(duringRace));
  memoryBanner.classList.remove('hidden');

  memoryBanner.style.animation = 'none';
  // eslint-disable-next-line no-unused-expressions
  memoryBanner.offsetHeight;
  memoryBanner.style.animation = '';

  if (memoryBannerTimer) window.clearTimeout(memoryBannerTimer);
  memoryBannerTimer = window.setTimeout(() => {
    memoryBanner.classList.add('hidden');
  }, 2900);
}

function hideMemoryBanner() {
  if (memoryBannerTimer) {
    window.clearTimeout(memoryBannerTimer);
    memoryBannerTimer = null;
  }
  memoryBanner.classList.add('hidden');
}

function showScreen(name, { focusLevelId = null } = {}) {
  currentScreen = name;
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle('active', key === name);
  });

  if (name === 'title') {
    hideMemoryBanner();
    album.close();
    mapCtrl.stop();
    game.stop();
    sound.setBgmMode('menu');
    refreshTitleMeta();
    titleScene.start();
  } else {
    titleScene.stop();
  }

  if (name === 'map') {
    hideMemoryBanner();
    game.stop();
    sound.setBgmMode('menu');
    const save = loadSave();
    mapCtrl.render(LEVELS_META, save, focusLevelId || lastPlayedLevelId);
    mapCtrl.start();
  } else {
    mapCtrl.stop();
  }
}

function transitionToScreen(name, opts = {}) {
  iris.run(() => {
    showScreen(name, opts);
  });
}

function updateSoundButtons(enabled) {
  soundButtons.forEach((btn) => {
    btn.textContent = enabled ? '🔊' : '🔇';
    btn.setAttribute('aria-pressed', String(enabled));
  });
}

function refreshTitleMeta() {
  const save = loadSave();
  const hasProgress =
    save.hasStarted || Object.keys(save.completed).length > 0 || getCollectedMemoriesCount(save) > 0;
  btnStart.textContent = hasProgress ? 'Devam Et ▶' : 'Maceraya Başla ▶';

  const ownedCount = getCollectedMemoriesCount(save);
  const totalSlots = LEVELS_META.length * 3;
  if (titleAlbumCount) {
    titleAlbumCount.textContent = `${ownedCount}/${totalSlots}`;
  }
}

function startLevel(levelData) {
  currentLevelData = levelData;
  lastPlayedLevelId = levelData.id;
  pauseModal.classList.add('hidden');
  completeModal.classList.add('hidden');
  album.close();
  hideMemoryBanner();
  dialogue.close();

  showScreen('game');
  sound.setBgmMode(levelData.bgmMode || 'night');
  game.loadLevel(levelData);
  game.start();
}

function togglePause() {
  if (pauseModal.classList.contains('hidden')) {
    game.setPaused(true);
    pauseSubtitle.textContent = currentLevelData ? currentLevelData.title : 'Küçük bir mola 💛';
    pauseModal.classList.remove('hidden');
  } else {
    pauseModal.classList.add('hidden');
    game.setPaused(false);
  }
}

function handleLevelComplete(level, stars, score) {
  const collectedKeys = (game.collectibles || [])
    .filter((c) => c.type === 'memory' && c.collected && c.assetKey)
    .map((c) => c.assetKey);
  if (game.busRace && game.busRace.sealCollectedEver) {
    collectedKeys.push('fok_baligi');
  }

  recordLevelCompletion(level.id, stars, score, LEVELS_META.length, collectedKeys);
  refreshTitleMeta();

  const showSummary = () => {
    completeTitle.textContent = level.title;
    let starsText = '';
    for (let i = 0; i < 3; i++) {
      starsText += i < stars ? '⭐' : '☆';
    }
    completeStars.textContent = starsText;
    completeScore.textContent = `Puan: ${score}  •  Anı Yıldızı: ${stars} / 3`;
    completeModal.classList.remove('hidden');
  };

  if (level.endDialogue && level.endDialogue.length > 0) {
    dialogue.open(level.endDialogue, showSummary);
  } else {
    showSummary();
  }
}

// =========================================================
// MOBİL SES KİLİDİ & OLAY DİNLEYİCİLERİ
// =========================================================

// Mobil tarayıcıların otomatik ses engelini ilk dokunuşta sessizce aç
const unlockAudioOnce = () => {
  sound.unlock();
};
window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
window.addEventListener('keydown', unlockAudioOnce, { passive: true });

btnStart.addEventListener('click', () => {
  sound.unlock();
  sound.playUiTap();
  markStarted();
  refreshTitleMeta();
  transitionToScreen('map');
});

btnTitleAlbum.addEventListener('click', () => {
  sound.unlock();
  album.open(loadSave(), 'all');
});

btnMapBack.addEventListener('click', () => {
  sound.playUiTap();
  transitionToScreen('title');
});

btnMapAlbum.addEventListener('click', () => {
  sound.unlock();
  album.open(loadSave(), 'all');
});

soundButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock();
    const enabled = sound.toggle();
    setSoundPreference(enabled);
    updateSoundButtons(enabled);
  });
});

btnGamePause.addEventListener('click', () => {
  sound.playUiTap();
  togglePause();
});

btnResume.addEventListener('click', () => {
  sound.playUiTap();
  togglePause();
});

btnRestart.addEventListener('click', () => {
  sound.playUiTap();
  if (currentLevelData) {
    iris.run(() => startLevel(currentLevelData));
  }
});

btnToMap.addEventListener('click', () => {
  sound.playUiTap();
  pauseModal.classList.add('hidden');
  transitionToScreen('map', { focusLevelId: lastPlayedLevelId });
});

btnSwitchChar.addEventListener('click', () => {
  const next = game.switchCharacter();
  if (next) game._emitHud();
});

btnCompleteMap.addEventListener('click', () => {
  sound.playUiTap();
  completeModal.classList.add('hidden');
  transitionToScreen('map', { focusLevelId: lastPlayedLevelId });
});

btnCompleteReplay.addEventListener('click', () => {
  sound.playUiTap();
  completeModal.classList.add('hidden');
  if (currentLevelData) {
    iris.run(() => startLevel(currentLevelData));
  }
});

// =========================================================
// TAM EKRAN (FULLSCREEN API) & ARKA PLAN YAŞAM DÖNGÜSÜ
// =========================================================
const supportsFullscreen = Boolean(
  document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen
);

function getFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function updateFullscreenButtons() {
  const isFs = Boolean(getFullscreenElement());
  fullscreenButtons.forEach((btn) => {
    btn.classList.toggle('hidden', !supportsFullscreen);
    btn.textContent = isFs ? '✕' : '⛶';
    btn.setAttribute('aria-pressed', String(isFs));
    btn.title = isFs ? 'Tam Ekrandan Çık' : 'Tam Ekran';
  });
}

async function toggleFullscreen() {
  if (!supportsFullscreen) return;
  try {
    if (!getFullscreenElement()) {
      const el = document.documentElement;
      if (el.requestFullscreen) await el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      if (window.screen?.orientation?.lock) {
        window.screen.orientation.lock('landscape').catch(() => {});
      }
    } else {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch {
    // Bazı mobil tarayıcılar kısıtlayabilir; sessizce devam et
  }
  updateFullscreenButtons();
}

fullscreenButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.playUiTap();
    toggleFullscreen();
  });
});

document.addEventListener('fullscreenchange', updateFullscreenButtons);
document.addEventListener('webkitfullscreenchange', updateFullscreenButtons);
updateFullscreenButtons();

// Telefon arka plana atıldığında veya bildirim geldiğinde oyunu & müziği temizce durdur
function handleAppBackground() {
  input.reset();
  sound.suspendForBackground();

  if (currentScreen === 'title') {
    titleScene.stop();
  } else if (currentScreen === 'map') {
    mapCtrl.stop();
  } else if (currentScreen === 'game') {
    if (
      !game.paused &&
      !dialogue.active &&
      completeModal.classList.contains('hidden') &&
      pauseModal.classList.contains('hidden')
    ) {
      togglePause();
    }
  }
}

function handleAppForeground() {
  sound.resumeFromBackground();

  if (currentScreen === 'title') {
    titleScene.start();
  } else if (currentScreen === 'map') {
    mapCtrl.start();
  } else if (currentScreen === 'game') {
    game.lastTime = performance.now();
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) handleAppBackground();
  else handleAppForeground();
});

window.addEventListener('pagehide', handleAppBackground);

// Başlatma (yüz fotoğrafları hemen yüklenir, açılış ekranı anında açılır;
// optimize edilmiş objeler/ arka planda paralel tamamlanır!)
async function bootstrap() {
  const save = syncLegacyMemories(LEVELS_META, getLevelMemories);
  sound.init(save.soundEnabled);
  sound.setBgmMode('menu');
  updateSoundButtons(save.soundEnabled);

  const objectsPromise = preloadStoryObjects();
  await preloadCharacterPhotos();

  refreshTitleMeta();
  showScreen('title');

  // Arka planda özel obje çizimleri bittiğinde açık bir albüm varsa anında tazele
  objectsPromise.then(() => {
    if (album.active) {
      album.refresh(loadSave());
    }
  });
}

bootstrap();
