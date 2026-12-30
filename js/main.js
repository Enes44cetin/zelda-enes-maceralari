import {
  loadSave,
  markStarted,
  recordMemoryCollected,
  recordLevelCompletion,
  setSoundPreference,
  syncLegacyMemories,
  getCollectedMemoriesCount,
} from './storage.js';
import {openLetter} from './ui/new_year_letter.js';
import { sound } from './audio.js';
import { preloadCharacterPhotos, preloadStoryObjects } from './assets.js';
import { InputManager } from './engine/input.js';
import { GameEngine } from './engine/game.js';
import { TitleSceneController } from './ui/title_scene.js';
import { MapController } from './ui/map.js';
import { AlbumController, createMemoryThumbHtml } from './ui/album.js';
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
  onReadLetter: openLetter,
  titleCanvas: titleBgCanvas,
  onHudUpdate: (state) => hud.update(state),
  onMemoryCollected: (info) => {
    if (info.assetKey) {
      recordMemoryCollected(info.assetKey, info.levelId);
      refreshTitleMeta();
    }
    if (info.levelId === 6 && game.waffleFinale?.isActive) {
      hideMemoryBanner();
      return;
    }
    if (info.assetKey === 'yilbasi_mektubu') return;
    if (info.assetKey === 'ahsap_salincak') return; // Dedicated toast inside the swing scene.
    if (info.assetKey === 'mavi_bileklik') {
      hideMemoryBanner();
      memoryBannerTimer = window.setTimeout(() => showMemoryBanner(info), 720);
    } else {
      showMemoryBanner(info);
    }
  },
  onBirthdayScene: active => {
    gameCanvas.parentElement.classList.toggle('birthday-scene', active);
    if (active) hideMemoryBanner();
  },
  onCafeDialogue: hideMemoryBanner,
  onOpenDialogue: (lines, onFinish) => dialogue.open(lines, onFinish),
  onLevelComplete: ({ level, stars, score }) => handleLevelComplete(level, stars, score),
});

const mapCtrl = new MapController({
  onPlayLevel: (levelMeta) => {
    if (!levelMeta || !levelMeta.ready || !levelMeta.data) return;
    iris.run(() => {
      startLevel(levelMeta.data);
    });
  },
});

album.onLocate = id => {
  sound.playUiTap();
  iris.run(() => {
    showScreen('map', {focusLevelId:id});
    mapCtrl.openDrawerFor(LEVELS_META.find(l => l.id === id));
  });
};

function showMemoryBanner({ assetKey, icon, title, note, levelId, duringRace = false }) {
  memoryBanner.classList.toggle('april-note', levelId >= 1 && levelId <= 7);
  memoryBannerIcon.innerHTML = createMemoryThumbHtml({assetKey,icon,title},true);
  memoryBannerTitle.textContent = title || 'Özel Anı';
  memoryBannerNote.textContent = note || '';
  memoryBanner.classList.toggle('stop-memory', assetKey === 'kirmizi_canta');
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

  const catalog = LEVELS_META.filter(l => l.ready).flatMap(getLevelMemories);
  const ownedCount = catalog.filter(item => save.collectedMemories[item.assetKey]).length;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = (today - Date.UTC(2026, 3, 21)) / 86400000;
  document.querySelector('.title-ribbon').textContent = days > 0
    ? '♥  ' + days + ' gündür birlikteyiz' : '♥  21 Nisan 2026';
  const totalSlots = catalog.length;
  if (titleAlbumCount) {
    titleAlbumCount.textContent = `${ownedCount}/${totalSlots}`;
  }
}

function startLevel(levelData) {
  currentLevelData = levelData;
  lastPlayedLevelId = levelData.id;
  markStarted(lastPlayedLevelId);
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
    btnResume.focus({preventScroll:true});
  } else {
    pauseModal.classList.add('hidden');
    btnResume.blur();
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

  const finale=level.id===8;
  completeModal.querySelector('.complete-card').classList.toggle('hidden',finale);
  completeModal.querySelector('.final-menu').classList.toggle('hidden',!finale);
  completeModal.classList.toggle('new-year',finale);
  if(finale){
    completeModal.classList.remove('hidden');
    document.getElementById('final-letter').focus({preventScroll:true});
    return;
  }

  const showSummary = () => {
    completeTitle.textContent = level.title;
    const save = loadSave();
    const items = getLevelMemories(LEVELS_META.find(l => l.id === level.id));
    completeStars.replaceChildren();
    for (const item of items) {
      const owned = Boolean(save.collectedMemories[item.assetKey]);
      const slot = document.createElement('span');
      slot.className = owned ? 'result-memory earned' : 'result-memory';
      slot.innerHTML = createMemoryThumbHtml(item, owned);
      completeStars.append(slot);
    }
    const count = items.filter(item => save.collectedMemories[item.assetKey]).length;
    completeScore.textContent = 'Puan ' + score + '  •  Defterde ' + count + '/' + items.length + ' anı';
    const next = LEVELS_META.find(l => l.id === level.id + 1);
    const available = next?.ready && next.data && (next.forceUnlocked || next.id <= save.unlockedLevel);
    btnNext.classList.toggle('hidden', !available);
    btnCompleteMap.classList.toggle('primary-btn', !available);
    btnCompleteMap.classList.toggle('secondary-btn', Boolean(available));
    btnNext.onclick = available ? () => {
      sound.playUiTap();
      iris.run(() => startLevel(next.data));
    } : null;
    completeModal.classList.remove('hidden');
    (available ? btnNext : btnCompleteMap).focus({preventScroll:true});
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

const btnNext = document.getElementById('btn-next-level');
const restartCheck = document.getElementById('restart-check');
const preferences = document.getElementById('preferences');

btnRestart.addEventListener('click', () => {
  sound.playUiTap();
  restartCheck.returnValue = 'cancel';
  restartCheck.showModal();
});
restartCheck.addEventListener('close', () => {
  if (restartCheck.returnValue === 'restart' && currentLevelData) {
    iris.run(() => startLevel(currentLevelData));
  }
});
document.getElementById('btn-pause-album').onclick = () => album.open(loadSave(), currentLevelData.id);
document.getElementById('btn-pause-settings').onclick = () => {
  sound.playUiTap();
  preferences.showModal();
};

// Menü açıkken tuşlar mini oyunları ve sahne diyaloglarını ilerletmesin.
window.addEventListener('keydown', e => {
  if (document.getElementById('new-year-letter').open){
    e.stopImmediatePropagation();
    if(e.repeat&&['Enter','Space'].includes(e.code))e.preventDefault();
    return;
  }
  if (preferences.open || restartCheck.open || document.getElementById("green-card-overlay").open || document.getElementById("ios-fullscreen-guide")?.open) {
    e.stopImmediatePropagation();
    return;
  }
  const panel = album.active ? album.overlay :
    !pauseModal.classList.contains('hidden') ? pauseModal :
    !completeModal.classList.contains('hidden') ? completeModal : null;
  if (!panel) return;
  e.stopImmediatePropagation();
  if (e.code === 'Tab') {
    const scope = album.active && !album.detailOverlay.classList.contains('hidden') ? album.detailOverlay : panel;
    const buttons = [...scope.querySelectorAll('button:enabled')].filter(b => b.offsetWidth);
    const index = buttons.indexOf(document.activeElement);
    e.preventDefault();
    buttons[(index + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length]?.focus();
  } else if (e.code === 'Escape' && album.active) {
    if (album.detailOverlay.classList.contains('hidden')) album.close();
    else album.closeDetail();
  } else if (panel === pauseModal && ['Escape','KeyP'].includes(e.code) && !e.repeat) {
    togglePause();
  }
}, true);

const sizeControl = document.getElementById('pad-size');
const opacityControl = document.getElementById('pad-opacity');
const shakeControl = document.getElementById('shake');
const prefsKey = 'zelda_enes_ui_v1';
try {
  const stored = JSON.parse(localStorage.getItem(prefsKey));
  if (stored) {
    sizeControl.value = stored.size;
    opacityControl.value = stored.opacity;
    shakeControl.checked = stored.shake !== false;
  }
} catch { /* Depolama kapalıysa varsayılanlar kullanılır. */ }

function applyControls() {
  const root = document.documentElement.style;
  root.setProperty('--pad-scale',sizeControl.value / 100);
  root.setProperty('--pad-alpha',opacityControl.value / 100);
  game.shakeEnabled = shakeControl.checked;
  if (!game.shakeEnabled) game.shakeTimer = 0;
}
applyControls();
preferences.addEventListener('input', applyControls);
preferences.addEventListener('close', () => {
  try {
    localStorage.setItem(prefsKey, JSON.stringify({
      size:sizeControl.value, opacity:opacityControl.value, shake:shakeControl.checked
    }));
  } catch { /* Bu oturumda seçimler etkin kalır. */ }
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

document.getElementById('final-album').onclick=()=>album.open(loadSave(),'all');
document.getElementById('final-letter').onclick=()=>openLetter();
document.getElementById('final-map').onclick=()=>btnCompleteMap.click();
document.getElementById('final-replay').onclick=()=>btnCompleteReplay.click();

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
const iosFsGuide = document.getElementById('ios-fullscreen-guide');

function isStandaloneApp() {
  return Boolean(
    window.navigator.standalone ||
    window.matchMedia?.('(display-mode: standalone), (display-mode: fullscreen)').matches
  );
}

function getFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function updateFullscreenButtons() {
  const isFs = Boolean(getFullscreenElement());
  const hideBtn = !supportsFullscreen && isStandaloneApp();
  fullscreenButtons.forEach((btn) => {
    btn.classList.toggle('hidden', hideBtn);
    btn.textContent = isFs ? '✕' : '⛶';
    btn.setAttribute('aria-pressed', String(isFs));
    btn.title = isFs ? 'Tam Ekrandan Çık' : 'Tam Ekran';
  });
}

async function toggleFullscreen() {
  if (!supportsFullscreen) {
    if (iosFsGuide && !iosFsGuide.open) {
      const shouldResume = currentScreen === 'game' && !game.paused;
      if (shouldResume) game.setPaused(true);
      iosFsGuide.onclose = () => {
        if (shouldResume && pauseModal.classList.contains('hidden')) {
          game.setPaused(false);
        }
      };
      iosFsGuide.showModal();
    }
    return;
  }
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
      !document.getElementById('new-year-letter').open &&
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
  const last = LEVELS_META.find(level => level.id === save.lastPlayedLevelId);
  if (last?.ready && last.data && (last.forceUnlocked || last.id <= save.unlockedLevel)) {
    lastPlayedLevelId = last.id;
  }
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

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
