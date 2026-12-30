import { December } from './december.js';
import { November } from './november.js';
import { bridgeWater } from './october_front.js';
import { drawIremMoment, drawBiscuit } from './october.js';
import { augustWorld } from './august.js';
import { coast, waterLife } from './turkeli.js';
import { JuneStory, festivalWorld } from './june_story.js';
import { BirthdayFinale } from './birthday_finale.js';
import { drawMayWorld, drawMayDetails } from './renderer_level2.js';
import { Player } from './player.js';
import { Camera } from './camera.js';
import { PHYSICS, aabbOverlap, circleRectOverlap } from './physics.js';
import { BusRaceController } from './bus_race.js';
import { MackbearCutsceneController } from './cutscene_mackbear.js';
import { PhoneFinaleController } from './phone_finale.js';
import { PhoneLockMinigame } from './phone_lock_minigame.js';
import { SwingFinaleController } from './swing_finale.js';
import { OkeyMinigame } from './okey_minigame.js';
import { WaffleFinaleController } from './waffle_finale.js';
import {
  sampleAtmosphere,
  drawBackground,
  drawWorldProps,
  drawWorldLandmarks,
  drawPlatforms,
  drawMudPuddles,
  drawInteractives,
  drawCheckpoints,
  drawBirthdayFinale,
  drawCollectibles,
  drawHazards,
  drawRain,
  drawCandlelightOverlay,
  drawParticles,
  drawFloatingTexts,
  drawSpeechBubble,
  drawZeldaDmNotification,
  drawEnesMessageNotification,
  drawKayakTurquoiseSea,
  getSinopWaveY,
  getSinopWaveSlope,
  drawLevel1CornerPill,
  drawCameraFlash,
  drawKudurmaBar,
  drawRepelWaveEffect,
  drawZeldaLightningStrike,
  drawStealthBanner,
  drawStealthVignette,
  drawEmirhanConfrontationCard,
  drawFlyingTips,
  drawFloatingAutumnLeaves,
  drawBeciIntroCard,
  drawHeadwindOverlay,
} from './renderer.js';
import { sound } from '../audio.js';

const LOGICAL_HEIGHT = 460;

const DEFAULT_HURT_LINES = ['Domatesten nefret ederim!'];
const DEFAULT_RESPAWN_LINES = ['Niyaaağ olmadı!', 'Yaralı bir slayim bugün...'];
const CONFETTI_COLORS = ['#ff6b8b', '#ffd55a', '#5fb4f2', '#7ae582', '#ff9f68', '#c77dff'];

export class GameEngine {
  constructor(canvas, input, callbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.input = input;
    this.callbacks = callbacks || {};

    this.camera = new Camera();
    this.player = null;
    this.level = null;

    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastTime = 0;
    this.elapsed = 0;

    this.viewW = 820;
    this.viewH = LOGICAL_HEIGHT;
    this.worldZoom = 1;

    this.lives = 3;
    this.maxLives = 3;
    this.score = 0;
    this.starsCollected = 0;
    this.spawnPoint = { x: 80, y: 360 };

    this.platforms = [];
    this.mudPuddles = [];
    this.interactives = [];
    this.hazards = [];
    this.collectibles = [];
    this.checkpoints = [];
    this.triggers = [];
    this.particles = [];
    this.floatingTexts = [];
    this.bubble = null;
    this.npcBubble = null;
    this.queuedBubble = null;
    this.zeldaDm = null;
    this.enesDm = null;
    this.timedEvents = [];
    this.commonTraitsFound = 0;
    this.commonTraitsTotal = 0;
    this.lastGroundPlatform = null;
    this.activeZoneBgm = 'night';

    this.levelFinished = false;
    this.finishTimer = 0;
    this.mudBubbleCooldown = 0;
    this.mudSplashTimer = 0;
    this.trampolineBubbleCooldown = 0;
    this.stompGraceTimer = 0;

    // Balonla süzülme, otobüs yarışı ve Mackbear ara sahnesi
    this.heldBalloon = null;
    this.glideTimer = 0;
    this.balloonCooldown = 0;
    this.busRace = null;
    this.mackbearCutscene = null;
    this.phoneFinale = null;
    this.swingFinale = null;
    this.waffleFinale = null;
    this.lockMinigame = new PhoneLockMinigame();
    this.okeyMinigame = new OkeyMinigame();
    this.cameraFlashAlpha = 0;
    this.steamSoundCooldown = 0;
    this.batHostCooldown = 0;
    this.beeSoundCooldown = 0;
    this.kayakSplashTimer = 0;
    this.kudurmaMeter = 0;
    this.repelWave = null;
    this.lightningStrike = null;
    this.stealthState = { active: false, phase: 'sleeping', timer: 0, completed: false, noteLeft: false, caughtCooldown: 0 };
    this.emirhanConfrontation = null;
    this.beciIntro = null;
    this.dormLightOff = false;
    this.dormLightTimer = 0;
    this.leafSlipTipShown = false;
    this.leafSlipCooldown = 0;
    this.guideSpeedTimer = 0;
    this.freshmanSlowTimer = 0;
    this.windSoundCooldown = 0;
    this.windState = { inZone: false, phase: 'calm', sheltered: false };
    this.flyingTips = [];
    this.crumbleTipShown = false;
    this.flyHairBanterShown = false;
    this.flyBuzzCooldown = 0;
    this.actionBtnEl = document.getElementById('touch-action-btn');

    // Etkileşimli elektrik kesintisi durumu (sigorta -> karanlık -> şalter)
    this.blackoutActive = false;
    this.blackoutAmount = 0;

    // Saliselik hafif ekran titremesi (screen shake)
    this.shakeTimer = 0;
    this.shakeDuration = 0.15;
    this.shakeIntensity = 0;

    this._handleResize = this.resize.bind(this);
    window.addEventListener('resize', this._handleResize);
    this.canvas.addEventListener('pointerup', () => {
      if (this.june?.active) this.june.next();
    });
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.paused) return;
      if (this.june?.active) {
        e.preventDefault();
        return;
      }
      if (this.birthday?.phase) return this.birthday.next();
      if (this.emirhanConfrontation && this.emirhanConfrontation.active) {
        this._advanceEmirhanConfrontation();
      } else if (this.beciIntro && this.beciIntro.active) {
        this._advanceBeciIntro();
      } else if (this.mackbearCutscene && this.mackbearCutscene.isActive) {
        this.mackbearCutscene.onPointerTap();
      } else if (this.phoneFinale && this.phoneFinale.isActive) {
        this.phoneFinale.onUserTapOrNext();
      } else if (this.swingFinale && this.swingFinale.isActive) {
        this.swingFinale.onUserTapOrNext();
      } else if (this.waffleFinale && this.waffleFinale.isActive) {
        this.waffleFinale.onUserTapOrNext();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (this.paused || !this.running) return;
      if (e.code === 'Enter' || e.code === 'Space') {
        if(this.chapter && e.code==='Enter'){
          e.preventDefault();
          if(!e.repeat)this.chapter.tapped=true;
          return;
        }
        if (this.june?.active) {
          e.preventDefault();
          if (!e.repeat) this.june.next();
          return;
        }
        if (this.birthday?.phase) {
          e.preventDefault();
          if (!e.repeat) this.birthday.next();
          return;
        }
        if (this.emirhanConfrontation && this.emirhanConfrontation.active) {
          e.preventDefault();
          this._advanceEmirhanConfrontation();
          return;
        }
        if (this.beciIntro && this.beciIntro.active) {
          e.preventDefault();
          this._advanceBeciIntro();
          return;
        }
      }
      if (e.code === 'Enter') {
        if (this.phoneFinale && this.phoneFinale.isActive && !e.repeat) {
          e.preventDefault();
          this.phoneFinale.onUserTapOrNext();
        } else if (this.swingFinale && this.swingFinale.isActive && !e.repeat) {
          e.preventDefault();
          this.swingFinale.onUserTapOrNext();
        } else if (this.waffleFinale && this.waffleFinale.isActive) {
          e.preventDefault();
          this.waffleFinale.onUserTapOrNext();
        }
      }
    });
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(320, rect.width || window.innerWidth);
    const cssH = Math.max(200, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, cssH <= 480 ? 1.5 : 2);

    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);

    // 1-6. bölümlerde karakteri engellerle 1:1 orantılı tut (worldZoom tüm dünyayı orantılı yakınlaştırır);
    // 7-8. bölümler (this.chapter) worldZoom kullanmadığı için kendi tasarlandığı displayScale'i korur.
    if (this.player) {
      this.player.displayScale = this.chapter ? (cssH <= 480 ? 1.28 : 1.22) : 1;
    }
    this.worldZoom = cssH <= 480 ? 1.38 : 1;
    this.viewH = LOGICAL_HEIGHT;
    this.viewW = Math.round((cssW / cssH) * LOGICAL_HEIGHT);
  }

  get visibleViewW() {
    return this.viewW / (this.worldZoom || 1);
  }

  loadLevel(levelData) {
    this.chapter?.dispose();
    this.chapter = null;
    this.actionBtnEl?.classList.remove('wedding-action');
    this.callbacks.onBirthdayScene?.(false);
    this.june = levelData.id === 3 ? new JuneStory(this) : null;
    this.birthday = levelData.birthday ? new BirthdayFinale(levelData.birthday, this) : null;
    this.level = levelData;
    this.paused = false;
    this.lastTime = performance.now();
    this.lives = this.maxLives;
    this.score = 0;
    this.starsCollected = 0;
    this.elapsed = 0;
    this.levelFinished = false;
    this.finishTimer = 0;
    this.mudBubbleCooldown = 0;
    this.mudSplashTimer = 0;
    this.trampolineBubbleCooldown = 0;
    this.stompGraceTimer = 0;
    this.heldBalloon = null;
    this.glideTimer = 0;
    this.balloonCooldown = 0;
    this.blackoutActive = false;
    this.blackoutAmount = 0;
    this.shakeTimer = 0;
    this.particles = [];
    this.floatingTexts = [];
    this.bubble = null;
    this.npcBubble = null;
    this.queuedBubble = null;
    this.zeldaDm = null;
    this.enesDm = null;
    this.timedEvents = [];
    this.commonTraitsFound = 0;
    this.lastGroundPlatform = null;
    this.activeZoneBgm = levelData.bgmMode || 'night';
    this.cameraFlashAlpha = 0;
    this.istanbulProgress = 0;
    this.stepsCelebration = 0;
    this.bagSnag = null;
    this.steamSoundCooldown = 0;
    this.batHostCooldown = 0;
    this.beeSoundCooldown = 0;
    this.kayakSplashTimer = 0;
    this.kudurmaMeter = 0;
    this.repelWave = null;
    this.lightningStrike = null;
    this.stealthState = { active: false, phase: 'sleeping', timer: 0, completed: false, noteLeft: false, caughtCooldown: 0 };
    this.emirhanConfrontation = null;
    this.beciIntro = null;
    this.iremTime = 0;
    this.rainMessageWait = 0;
    this.autumnDate = 0;
    this.dateShown = false;
    this.dormLightOff = false;
    this.dormLightTimer = levelData.dormLightOffDelay || 0;
    this.leafSlipTipShown = false;
    this.leafSlipCooldown = 0;
    this.guideSpeedTimer = 0;
    this.freshmanSlowTimer = 0;
    this.windSoundCooldown = 0;
    this.windState = { inZone: false, phase: 'calm', sheltered: false };
    this.flyingTips = [];
    this.crumbleTipShown = false;
    this.flyHairBanterShown = false;
    this.flyBuzzCooldown = 0;
    if (this.lockMinigame) this.lockMinigame.close();
    if (this.okeyMinigame) this.okeyMinigame.close();
    this.waffleFinale?.dispose();
    if (this.actionBtnEl) this.actionBtnEl.classList.add('hidden');
    const touchElReset = document.getElementById('touch-controls');
    if (touchElReset) touchElReset.classList.remove('hidden');

    this.spawnPoint = { ...levelData.spawn };
    this.platforms = levelData.platforms.map((p) => ({
      ...p,
      startX: p.x,
      startY: p.y,
      vx: p.moving ? (p.speed || 95) : 0,
      dx: 0,
      dy: 0,
      pauseTimer: 0,
      rideBubbleShown: false,
      bounceOffset: 0,
      traitTriggered: false,
      seen: false,
      sliding: false,
      slideProgress: 0,
      slideReturnDelay: 0,
      crumbleState: 'solid',
      crumbleTimer: 0,
      respawnTimer: 0,
      dustTimer: 0,
    }));
    this.commonTraitsTotal = this.platforms.filter((p) => p.style === 'dm_special').length;
    this.mudPuddles = (levelData.mudPuddles || []).map((m) => ({ ...m }));
    this.interactives = (levelData.interactives || []).map((obj) => ({
      ...obj,
      startX: obj.x,
      startY: obj.y,
      triggered: false,
      activated: false,
      compress: 0,
      held: false,
      jumpTimer: 0,
      cooldown: 0,
      whistlePlayed: false,
      walking: false,
      throwTimer: obj.throwInterval ? 0.85 : 0,
      throwAnim: 0,
      triggerAnim: 0,
      state: obj.type === 'marmaray_door' || obj.type === 'marmaray_train' ? 'open' : 'idle',
      closeAmount: 0,
    }));
    this.busRace = levelData.busRace ? new BusRaceController(levelData.busRace, this) : null;
    this.mackbearCutscene = levelData.mackbearCutscene
      ? new MackbearCutsceneController(levelData.mackbearCutscene, this)
      : null;
    this.sandSteps = [];
    this.phoneFinale = levelData.phoneFinale
      ? new PhoneFinaleController(levelData.phoneFinale, this)
      : null;
    this.swingFinale = levelData.swingFinale
      ? new SwingFinaleController(levelData.swingFinale, this)
      : null;
    this.waffleFinale = levelData.waffleFinale
      ? new WaffleFinaleController(levelData.waffleFinale, this)
      : null;
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.remove('hidden');
    if (levelData.id === 5) sound.playRooster();
    this.hazards = (levelData.hazards || []).map((h) => ({
      ...h,
      startX: h.x,
      startY: h.y,
      vx: h.motion === 'patrol' ? (h.speed || 82) : 0,
      phase: h.phase || 0,
      rollAngle: 0,
      fadeTimer: 0,
      defeated: false,
      aggro: false,
      honkCooldown: 0,
      pikeState: 'patrol',
      pikeTimer: 0,
      pikeCooldown: 0,
      diveProgress: 0,
      diveOriginX: h.x,
      diveOriginY: h.y,
      diveEndX: h.x,
      diveTargetY: h.y + 90,
    }));
    this.collectibles = (levelData.collectibles || []).map((c) => ({
      ...c,
      collected: false,
    }));
    this.checkpoints = (levelData.checkpoints || []).map((cp) => ({
      ...cp,
      activated: false,
    }));
    this.triggers = (levelData.triggers || []).map((t) => ({
      ...t,
      triggered: false,
    }));

    this.player = new Player(levelData.character || 'zelda', this.spawnPoint.x, this.spawnPoint.y);
    if(levelData.id===7)this.chapter=new November(this);
    if(levelData.id===8)this.chapter=new December(this);
    this.player.accessory = levelData.characterAccessory || null;
    this.player.rolledCuffs = !!levelData.birthday;
    if(levelData.id===6)this.player.outfit='october';
    this.player.shoeColorOverride = levelData.defaultShoeColor || null;
    this.player.guideWave = this.player.slipping = false;
    this.resize();
    this.camera.y = 0;
    this.camera.snapTo(this.player.x, this.visibleViewW, levelData.width);

    if (levelData.introSequence && levelData.introSequence.length > 0) {
      this.timedEvents = levelData.introSequence.map((ev) => ({ ...ev }));
    } else if (levelData.introBubble) {
      this.showBubble(levelData.introBubble, 3.2);
    }

    this._emitHud();
  }

  start() {
    this.paused = false;
    this.lastTime = performance.now();
    if (this.running) return;
    this.running = true;
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.033, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;

      if (!this.paused) {
        this.update(dt);
      }
      this.render();
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  stop() {
    this.chapter?.dispose();
    this.chapter = null;
    this.june = null;
    this.birthday = null;
    this.callbacks.onBirthdayScene?.(false);
    this.running = false;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.input.reset();
    if (this.lockMinigame) this.lockMinigame.close();
    if (this.okeyMinigame) this.okeyMinigame.close();
    this.waffleFinale?.dispose();
    if (this.actionBtnEl) this.actionBtnEl.classList.add('hidden');
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.remove('hidden');
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    if (this.paused) {
      this.input.reset();
    } else {
      this.lastTime = performance.now();
    }
  }

  switchCharacter() {
    if (!this.player || !this.level || !this.level.allowCharacterSwitch) return null;
    const next = this.player.charId === 'zelda' ? 'enes' : 'zelda';
    this.player.setCharacter(next);
    this.spawnBurst(this.player.x + this.player.w / 2, this.player.y + 24, '#ffd166', 10);
    sound.playClick();
    return next;
  }

  showBubble(text, duration = 2.4) {
    this.bubble = { text, timer: duration, duration };
  }

  showZeldaDm({
    text,
    sender = 'Zelda • DM',
    duration = 2.4,
    expression = 'mutlu',
    showLikeHeart = false,
    storyMode = false,
  }) {
    this.zeldaDm = { text, sender, timer: duration, duration, expression, showLikeHeart, storyMode };
  }

  showEnesDm({
    text,
    sender = 'Enes • Mesaj',
    duration = 3.2,
    expression = 'mutlu',
  }) {
    this.enesDm = { text, sender, timer: duration, duration, expression };
  }

  spawnWhatsappCelebration(cx, cy) {
    this.spawnConfetti(cx, cy, 62);
    for (let i = 0; i < 14; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 105 + Math.random() * 145;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 90,
        y: cy - 18,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 45,
        size: 16 + Math.random() * 5,
        color: '#ffffff',
        emoji: i % 3 === 0 ? '💚' : i % 3 === 1 ? '💙' : '✨',
        life: 1.7 + Math.random() * 0.8,
        maxLife: 2.5,
      });
    }
  }

  addFloatingText(text, x, y, color = '#ffe066', size = 16) {
    this.floatingTexts.push({
      text,
      x,
      y,
      vy: -42,
      color,
      size,
      life: 1.05,
      maxLife: 1.05,
    });
  }

  triggerShake(intensity = 5, duration = 0.16) {
    if (this.shakeEnabled === false) return;
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDuration = duration;
    this.shakeTimer = duration;
  }

  spawnBurst(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 55 + Math.random() * 115;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 45,
        size: 3 + Math.random() * 3,
        color,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }

  spawnMudSplash(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y - 1,
        vx: (Math.random() - 0.5) * 100,
        vy: -75 - Math.random() * 75,
        size: 2.6 + Math.random() * 2.4,
        color: i % 2 === 0 ? '#6e4529' : '#4a2c19',
        life: 0.36 + Math.random() * 0.2,
        maxLife: 0.56,
      });
    }
  }

  /**
   * Bastığı zeminin türüne göre ayak ucundan pıtırdayan toz / yaprak / su damlacığı!
   */
  spawnSurfaceParticles(x, y, style = 'default', count = 6, isJump = false) {
    if (this.player && this.player.inMud) {
      this.spawnMudSplash(x, y, count + 1);
      return;
    }

    const atmo = this.level ? sampleAtmosphere(this.level, x) : null;
    const isWet =
      style === 'karasu_road' ||
      style === 'bosphorus_quay' ||
      style === 'pier' ||
      style === 'wet_boulevard' ||
      (atmo && (atmo.rainAlpha || 0) > 0.28);
    const isAutumnLeafy =
      style === 'autumn_campus_walk' ||
      style === 'autumn_stairs' ||
      style === 'autumn_pergola' ||
      style === 'waffle_evening_walk';
    const isLeafy =
      style === 'april_road' ||
      style === 'campus_path' ||
      style === 'campus_ledge' ||
      style === 'campus_bench' ||
      style === 'park_path';
    const isPastel =
      style === 'dm_bubble' ||
      style === 'dm_special' ||
      style === 'stage_truss';

    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * (isJump ? 115 : 135);
      const lift = -(isJump ? 68 : 52) - Math.random() * 58;

      if (isWet) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 22,
          y: y - 2,
          vx: spread,
          vy: lift - 18,
          size: 2.3 + Math.random() * 2.1,
          color: i % 2 === 0 ? '#93c5fd' : '#e0f2fe',
          life: 0.34 + Math.random() * 0.18,
          maxLife: 0.52,
        });
      } else if (isAutumnLeafy && i < 3) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y - 3,
          vx: spread * 0.9,
          vy: lift - 14,
          size: 3.1 + Math.random() * 1.4,
          color: i % 2 === 0 ? '#f59e0b' : '#ea580c',
          leaf: true,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          life: 0.5 + Math.random() * 0.24,
          maxLife: 0.74,
        });
      } else if (isLeafy && i < 3) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y - 3,
          vx: spread * 0.9,
          vy: lift - 12,
          size: 2.8 + Math.random() * 1.4,
          color: i % 2 === 0 ? '#6ee7b7' : '#86efac',
          leaf: true,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 9,
          life: 0.48 + Math.random() * 0.24,
          maxLife: 0.72,
        });
      } else if (isPastel) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y - 2,
          vx: spread * 0.85,
          vy: lift,
          size: 3.4 + Math.random() * 2.0,
          color: i % 2 === 0 ? '#f9a8d4' : '#c4b5fd',
          sparkle: i % 2 === 0,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 6,
          life: 0.36 + Math.random() * 0.2,
          maxLife: 0.56,
        });
      } else {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y - 2,
          vx: spread,
          vy: lift * 0.75,
          size: 2.8 + Math.random() * 2.4,
          color: i % 2 === 0 ? 'rgba(244, 238, 228, 0.88)' : 'rgba(220, 228, 240, 0.82)',
          life: 0.32 + Math.random() * 0.18,
          maxLife: 0.5,
        });
      }
    }
  }

  /**
   * Ani frende (skid) ayakkabı dibinden sıçrayan minik fren tozu pufçukları!
   */
  spawnSkidDust(x, y, moveSign = 1) {
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y - 2 - Math.random() * 4,
        vx: moveSign * (45 + Math.random() * 65),
        vy: -32 - Math.random() * 42,
        size: 3.2 + Math.random() * 2.6,
        color: i === 0 ? 'rgba(255, 252, 245, 0.85)' : 'rgba(226, 232, 240, 0.75)',
        life: 0.28 + Math.random() * 0.14,
        maxLife: 0.42,
      });
    }
  }

  /**
   * Yüksek zıplamalarda karakterin arkasından süzülen imza yıldız parıltıları!
   * Zelda -> altın-mavi yıldızlar (✨), Enes -> açık mavi parıltılar.
   */
  spawnSignatureSparkle(x, y, charId = 'zelda') {
    const palette =
      charId === 'zelda'
        ? ['#ffd55a', '#7dd3fc', '#fff3b0']
        : ['#7dd3fc', '#bae6fd', '#60a5fa'];

    for (let i = 0; i < 2; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 34,
        vy: 14 + Math.random() * 26,
        size: 5.5 + Math.random() * 3.4,
        color: palette[Math.floor(Math.random() * palette.length)],
        sparkle: true,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 5.5,
        life: 0.42 + Math.random() * 0.22,
        maxLife: 0.64,
      });
    }
  }

  spawnTomatoSplat(x, y) {
    for (let i = 0; i < 16; i++) {
      const ang = -Math.PI + Math.random() * Math.PI * 1.15;
      const speed = 75 + Math.random() * 145;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 50,
        size: 3 + Math.random() * 3.5,
        color: i < 13 ? (i % 2 === 0 ? '#e63946' : '#ff5a67') : '#38a169',
        life: 0.45 + Math.random() * 0.3,
        maxLife: 0.75,
      });
    }
  }

  spawnConfetti(cx, cy, count = 72) {
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const speed = 130 + Math.random() * 230;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 95,
        y: cy - 30 + (Math.random() - 0.5) * 30,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 60,
        size: 4 + Math.random() * 3.2,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        confetti: true,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 10,
        life: 1.9 + Math.random() * 0.9,
        maxLife: 2.8,
      });
    }
  }

  // 4 Haziran Kavuşma Kutlaması: gökyüzüne yükselen kırmızı kalpli balonlar + fok balıkları + konfeti
  spawnJune4Celebration(cx, cy) {
    this.spawnConfetti(cx, cy, 65);
    for (let i = 0; i < 11; i++) {
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 180,
        y: cy + 35 + Math.random() * 40,
        vx: (Math.random() - 0.5) * 26,
        vy: -95 - Math.random() * 65,
        size: 11 + Math.random() * 4,
        color: '#ef3e5b',
        balloon: true,
        life: 2.8 + Math.random() * 1.1,
        maxLife: 3.9,
      });
    }
    for (let i = 0; i < 8; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const speed = 110 + Math.random() * 115;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 70,
        y: cy - 20,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - 40,
        size: 18 + Math.random() * 6,
        color: '#ffffff',
        emoji: '🦭',
        life: 1.7 + Math.random() * 0.7,
        maxLife: 2.4,
      });
    }
  }

  update(dt) {
    this.elapsed += dt;
    if (this.chapter) return this.chapter.update(dt);
    if (this.june?.active) return this.june.update(dt);
    if (this.birthday?.phase) return this.birthday.update(dt);

    if (this.mudBubbleCooldown > 0) this.mudBubbleCooldown = Math.max(0, this.mudBubbleCooldown - dt);
    if (this.trampolineBubbleCooldown > 0) this.trampolineBubbleCooldown = Math.max(0, this.trampolineBubbleCooldown - dt);
    if (this.stompGraceTimer > 0) this.stompGraceTimer = Math.max(0, this.stompGraceTimer - dt);
    if (this.balloonCooldown > 0) this.balloonCooldown = Math.max(0, this.balloonCooldown - dt);
    if (this.steamSoundCooldown > 0) this.steamSoundCooldown = Math.max(0, this.steamSoundCooldown - dt);
    if (this.batHostCooldown > 0) this.batHostCooldown = Math.max(0, this.batHostCooldown - dt);
    if (this.beeSoundCooldown > 0) this.beeSoundCooldown = Math.max(0, this.beeSoundCooldown - dt);
    if (this.kayakSplashTimer > 0) this.kayakSplashTimer = Math.max(0, this.kayakSplashTimer - dt);
    if (this.flyBuzzCooldown > 0) this.flyBuzzCooldown = Math.max(0, this.flyBuzzCooldown - dt);
    if (this.leafSlipCooldown > 0) this.leafSlipCooldown = Math.max(0, this.leafSlipCooldown - dt);
    if (this.guideSpeedTimer > 0) this.guideSpeedTimer = Math.max(0, this.guideSpeedTimer - dt);
    if (this.freshmanSlowTimer > 0) this.freshmanSlowTimer = Math.max(0, this.freshmanSlowTimer - dt);
    if (this.windSoundCooldown > 0) this.windSoundCooldown = Math.max(0, this.windSoundCooldown - dt);
    if (this.repelWave) {
      this.repelWave.timer -= dt;
      if (this.repelWave.timer <= 0) this.repelWave = null;
    }
    if (this.lightningStrike) {
      this.lightningStrike.timer -= dt;
      if (this.lightningStrike.timer <= 0) this.lightningStrike = null;
    }

    // 5. Bölüm: İnteraktif Emirhan telefon kilidi mini-oyunu açıkken uyku/alarm sayacını işlet
    if (this.lockMinigame && this.lockMinigame.active) {
      this.lockMinigame.update(dt);
      return;
    }
    if (this.iremTime > 0) {
      const previous = this.iremTime;
      this.iremTime = Math.max(0,this.iremTime-dt);
      if (previous > 2.8 && this.iremTime <= 2.8) sound.playStealthAlert(false);
      if (!this.iremTime) {
        this.canvas.parentElement.classList.remove('october-focus');
        this.input.reset();
        this.player.setExpression('saskin', 1.6, 'sweat');
        this.player.invincibleTimer = Math.max(this.player.invincibleTimer, 1.15);
      }
      return;
    }
    if(this.autumnDate > 0) this.autumnDate -= dt;
    if (this.rainMessageWait > 0) this.rainMessageWait -= dt;
    // 6. Bölüm: Biscuit 4 kişilik 101 Okey mini-oyunu açıkken tur süresini işlet
    if (this.okeyMinigame && this.okeyMinigame.active) {
      this.okeyMinigame.update(dt);
      return;
    }
    // 5. Bölüm: Ev girişinde Enes–Emirhan alt diyalog kartı açıkken dünyayı temizce beklet
    if (this.emirhanConfrontation && this.emirhanConfrontation.active) {
      if (this.emirhanConfrontation.cooldown > 0) {
        this.emirhanConfrontation.cooldown = Math.max(0, this.emirhanConfrontation.cooldown - dt);
      }
      if (this.input.consumeJumpPressed()) {
        this._advanceEmirhanConfrontation();
      }
      return;
    }
    // 6. Bölüm: Biscuit 101 Okey masası giriş diyalog kartı açıkken dünyayı temizce beklet
    if (this.beciIntro && this.beciIntro.active) {
      if (this.beciIntro.cooldown > 0) {
        this.beciIntro.cooldown = Math.max(0, this.beciIntro.cooldown - dt);
      }
      if (this.input.consumeJumpPressed()) {
        this._advanceBeciIntro();
      }
      return;
    }
    if (this.cameraFlashAlpha > 0) this.cameraFlashAlpha = Math.max(0, this.cameraFlashAlpha - dt * 1.9);
    if (this.bagSnag && (this.bagSnag.left -= dt) <= 0) this.bagSnag = null;

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      if (this.shakeTimer <= 0) this.shakeIntensity = 0;
    }

    // Aktif paralel otobüs yarışı varsa yarış kontrolcüsü sahneyi yönetir!
    if (this.busRace && this.busRace.isActive) {
      if (this.bubble) {
        this.bubble.timer -= dt;
        if (this.bubble.timer <= 0) this.bubble = null;
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }
      this.particles.length = 0;
      this.busRace.update(dt, this.player, this.input);
      return;
    }

    // Aktif Mackbear İlk Buluşma ara sahnesi varsa kontrolü ona devret!
    if (this.mackbearCutscene && this.mackbearCutscene.isActive) {
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 240 * dt;
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      this.mackbearCutscene.update(dt, this.player, this.input);
      return;
    }

    // Aktif 4. Bölüm Sahilde Sesli Telefon Finali varsa kontrolü ona devret!
    if (this.phoneFinale && this.phoneFinale.isActive) {
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }
      this.phoneFinale.update(dt, this.player, this.input);
      return;
    }

    // Aktif 5. Bölüm Ceviz Ağacı Salıncağı & 4. Ay Finali varsa kontrolü ona devret (parçacıklar akmaya devam etsin!)
    if (this.swingFinale && this.swingFinale.isActive) {
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 190 * dt;
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      this.swingFinale.update(dt, this.player, this.input);
      return;
    }

    // Aktif 6. Bölüm 21 Ekim Berrak Akşam & 6. Ay Waffle Kitchen Finali varsa kontrolü ona devret!
    if (this.waffleFinale && this.waffleFinale.isActive) {
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.vy *= 0.96;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 190 * dt;
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      this.waffleFinale.update(dt, this.player, this.input);
      return;
    }

    // Elektrik kesintisi karanlığını yumuşakça aç/kapa
    const targetDark = this.blackoutActive ? 1 : 0;
    const darkSpeed = this.blackoutActive ? 3.2 : 2.3;
    this.blackoutAmount += (targetDark - this.blackoutAmount) * Math.min(1, dt * darkSpeed);
    if (Math.abs(targetDark - this.blackoutAmount) < 0.005) {
      this.blackoutAmount = targetDark;
    }

    if (this.bubble) {
      this.bubble.timer -= dt;
      if (this.bubble.timer <= 0) this.bubble = null;
    }
    if (this.npcBubble) {
      this.npcBubble.timer -= dt;
      if (this.npcBubble.timer <= 0) this.npcBubble = null;
    }
    if (this.queuedBubble) {
      this.queuedBubble.delay -= dt;
      if (this.queuedBubble.delay <= 0) {
        this.showBubble(this.queuedBubble.text, this.queuedBubble.duration);
        this.queuedBubble = null;
      }
    }
    if (this.zeldaDm) {
      this.zeldaDm.timer -= dt;
      if (this.zeldaDm.timer <= 0) this.zeldaDm = null;
    }
    if (this.enesDm) {
      this.enesDm.timer -= dt;
      if (this.enesDm.timer <= 0) this.enesDm = null;
    }
    if (this.timedEvents.length > 0) {
      for (let i = this.timedEvents.length - 1; i >= 0; i--) {
        const ev = this.timedEvents[i];
        ev.delay -= dt;
        if (ev.delay <= 0) {
          this.timedEvents.splice(i, 1);
          if (ev.kind === 'zelda_dm') {
            if (ev.playClick !== false) sound.playDmClick();
            this.showZeldaDm(ev);
            if (this.level.id === 1 && this.elapsed < 3) {
              this.player.triggerHappy(1.45, true);
              if (this.player.onGround && Math.abs(this.player.vx) < 5) this.player.idleTimer = 3.2;
            }
            if (ev.heartBurst && this.player) {
              this.spawnBurst(this.player.x + this.player.w / 2, this.player.y - 18, '#ff7aa8', 12);
            }
          } else if (ev.kind === 'enes_dm') {
            if (ev.playClick !== false) sound.playDmClick();
            this.showEnesDm(ev);
          } else {
            this.showBubble(ev.text, ev.duration || 2.5);
          }
        }
      }
    }

    // Bölgelere göre dinamik arka plan müziği (ör. 1. Bölüm: april -> istanbul -> april)
    if (this.level?.zoneBgm && this.player && !this.levelFinished) {
      const px = this.player.x + this.player.w / 2;
      let chosen = this.level.bgmMode || 'night';
      for (const zb of this.level.zoneBgm) {
        if (px >= zb.startX) chosen = zb.mode;
      }
      if (chosen !== this.activeZoneBgm) {
        this.activeZoneBgm = chosen;
        sound.setBgmMode(chosen);
      }
    }

    // Floating efekt yazıları
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.vy *= 0.96;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }

    // Parçacıklar, konfetiler, yıldız parıltıları, yapraklar, yükselen balonlar ve fok balığı efektleri
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.balloon || pt.heart) {
        pt.x += Math.sin(this.elapsed * 3.4 + i) * 18 * dt;
      } else if (pt.sparkle) {
        pt.vx *= 0.94;
        pt.vy += 35 * dt;
        pt.rot = (pt.rot || 0) + (pt.vRot || 0) * dt;
      } else if (pt.leaf) {
        pt.x += Math.sin(this.elapsed * 6.5 + i) * 24 * dt;
        pt.vy += 120 * dt;
        pt.rot = (pt.rot || 0) + (pt.vRot || 0) * dt;
      } else {
        pt.vy += (pt.confetti ? 165 : pt.emoji ? 185 : 285) * dt;
      }
      if (pt.confetti) {
        pt.vx *= 0.985;
        pt.rot += pt.vRot * dt;
      }
      pt.life -= dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }
    if (this.particles.length > 130) {
      this.particles.splice(0, this.particles.length - 130);
    }

    // 1. Hareketli platformları (Servis Minibüsü), Dinamik Kayan DM Balonlarını & Çürük Kiremit Çatıları güncelle
    for (const p of this.platforms) {
      if (p.crumble) {
        const standingOnRoof = this.player && this.player.onGround && this.player.groundPlatform === p;
        if (p.crumbleState === 'solid' && standingOnRoof) {
          p.crumbleState = 'shaking';
          p.crumbleTimer = p.crumbleDelay || 0.52;
          p.dustTimer = 0;
          sound.playTileCrack(false);
          this.spawnBurst(p.x + p.w / 2, p.y + p.h, '#c4553a', 6);
        } else if (p.crumbleState === 'shaking') {
          p.crumbleTimer -= dt;
          p.dustTimer -= dt;
          if (p.dustTimer <= 0) {
            p.dustTimer = 0.11;
            this.spawnBurst(p.x + 14 + Math.random() * (p.w - 28), p.y + p.h, '#a8432c', 2);
          }
          if (p.crumbleTimer <= 0) {
            p.crumbleState = 'fallen';
            p.respawnTimer = p.respawnDelay || 2.6;
            sound.playTileCrack(true);
            this.spawnBurst(p.x + p.w / 2, p.y + 10, '#c4553a', 11);
            this.spawnBurst(p.x + p.w / 2, p.y + 14, '#784421', 6);
            if (!this.crumbleTipShown) {
              this.crumbleTipShown = true;
              this.showBubble('kiremitler gitti yaa 😅', 1.5);
            }
          }
        } else if (p.crumbleState === 'fallen') {
          p.respawnTimer -= dt;
          if (p.respawnTimer <= 0) {
            p.crumbleState = 'solid';
            this.spawnBurst(p.x + p.w / 2, p.y + 8, '#fde68a', 6);
          }
        }
        p.dx = 0;
        p.dy = 0;
        continue;
      }
      if (p.bounceOffset && Math.abs(p.bounceOffset) > 0.05) {
        p.bounceOffset *= Math.pow(0.0005, dt);
      } else if (p.bounceOffset) {
        p.bounceOffset = 0;
      }
      if (p.slideOnLand) {
        const prevX = p.x;
        const prevY = p.y;
        const sdx = p.slideOnLand.dx || 0;
        const sdy = p.slideOnLand.dy || 0;
        const totalDist = Math.max(1, Math.hypot(sdx, sdy));
        const speed = p.slideOnLand.speed || 92;
        const standingOnP = this.player && this.player.onGround && this.player.groundPlatform === p;

        if (standingOnP && p.sliding) {
          p.slideReturnDelay = 2.6;
        }
        if (p.sliding && p.slideProgress < 1) {
          p.slideProgress = Math.min(1, p.slideProgress + (speed / totalDist) * dt);
        } else if (!standingOnP && p.slideProgress > 0) {
          p.slideReturnDelay -= dt;
          if (p.slideReturnDelay <= 0) {
            p.slideProgress = Math.max(0, p.slideProgress - ((speed * 0.65) / totalDist) * dt);
            if (p.slideProgress <= 0) {
              p.sliding = false;
            }
          }
        }
        const smoothT = p.slideProgress * p.slideProgress * (3 - 2 * p.slideProgress);
        p.x = p.startX + sdx * smoothT;
        p.y = p.startY + sdy * smoothT;
        p.dx = p.x - prevX;
        p.dy = p.y - prevY;
        continue;
      }
      if (!p.moving) {
        p.dx = 0;
        p.dy = 0;
        continue;
      }
      const prevX = p.x;
      if (p.pauseTimer > 0) {
        p.pauseTimer -= dt;
        p.dx = 0;
        p.dy = 0;
      } else {
        p.x += p.vx * dt;
        const minX = p.minX ?? p.startX;
        const maxX = p.maxX ?? p.startX + 200;
        if (p.x <= minX) {
          p.x = minX;
          p.vx = Math.abs(p.speed || 95);
          p.pauseTimer = p.endPause ?? 0.55;
        } else if (p.x >= maxX) {
          p.x = maxX;
          p.vx = -Math.abs(p.speed || 95);
          p.pauseTimer = p.endPause ?? 0.55;
        }
        p.dx = p.x - prevX;
        p.dy = 0;
      }
    }

    // Oyuncu hareketli veya kayan DM platformunun üstündeyse pürüzsüz birlikte taşı!
    if (
      this.player.onGround &&
      this.player.groundPlatform &&
      (this.player.groundPlatform.moving || this.player.groundPlatform.slideOnLand)
    ) {
      this.player.x += this.player.groundPlatform.dx;
      this.player.y = this.player.groundPlatform.y - this.player.h;
      if (this.player.groundPlatform.rideBubble && !this.player.groundPlatform.rideBubbleShown) {
        this.player.groundPlatform.rideBubbleShown = true;
        this.showBubble(this.player.groundPlatform.rideBubble, 3.0);
      }
    }

    // Trambolin, Zorb, Hoparlör yaylanma, kedi & fıskiye zamanlayıcıları
    for (const obj of this.interactives) {
      if (
        (obj.type === 'trampoline' ||
          obj.type === 'zorb_trampoline' ||
          obj.type === 'bass_speaker' ||
          obj.type === 'beach_bump') &&
        obj.compress > 0
      ) {
        obj.compress = Math.max(0, obj.compress - dt * 5.2);
      }
      if (obj.type === 'sleeping_cat') {
        if (obj.jumpTimer > 0) obj.jumpTimer = Math.max(0, obj.jumpTimer - dt);
        if (obj.cooldown > 0) obj.cooldown = Math.max(0, obj.cooldown - dt);
      }
      if (obj.type === 'fountain') {
        const period = obj.period || 3.2;
        const t = (this.elapsed + (obj.phase || 0)) % period;
        if (t < period * 0.42) obj.state = 'idle';
        else if (t < period * 0.66) obj.state = 'warn';
        else obj.state = 'active';
      }
      if (obj.type === 'glide_balloon' && !obj.held) {
        obj.x += (obj.startX - obj.x) * Math.min(1, dt * 3.2);
        obj.y += (obj.startY - obj.y) * Math.min(1, dt * 3.2);
      }
      if (obj.type === 'marmaray_door' || obj.type === 'marmaray_train') {
        const period = obj.period || 4.1;
        const t = (this.elapsed + (obj.phase || 0)) % period;
        const openEnd = period * (obj.openRatio || 0.48);
        const warnEnd = openEnd + period * (obj.warnRatio || 0.2);
        const prevState = obj.state;

        if (t < openEnd) obj.state = 'open';
        else if (t < warnEnd) obj.state = 'warn';
        else obj.state = 'closed';

        const nearPlayer = this.player && Math.abs(this.player.x - obj.x) < 420;
        if (nearPlayer && obj.state !== prevState) {
          if (obj.state === 'warn') sound.playDoorWarn();
          else if (obj.state === 'closed') sound.playDoorClose();
        }

        const targetClose = obj.state === 'closed' ? 1 : obj.state === 'warn' ? 0.16 : 0;
        obj.closeAmount = (obj.closeAmount || 0) + (targetClose - (obj.closeAmount || 0)) * Math.min(1, dt * 14);
      }
      if (obj.type === 'bosphorus_ferry') {
        const period = obj.period || 3.4;
        const t = (this.elapsed + (obj.phase || 0)) % period;
        const prevState = obj.state;
        if (t < period * 0.25) obj.state = 'idle';
        else if (t < period * 0.45) obj.state = 'warn';
        else obj.state = 'active';

        const nearFerry = this.player && Math.abs(this.player.x - (obj.x + (obj.w || 295) / 2)) < 420;
        if (nearFerry && obj.state === 'active' && prevState !== 'active' && !obj.whistlePlayed) {
          obj.whistlePlayed = true;
          sound.playFerryWhistle();
        }
      }
    }

    // Düşman hareketleri (domates, muavin, yuvarlanan zorb topu, kumpirci, psikopat kaz!)
    for (const h of this.hazards) {
      if (h.defeated) {
        if (h.fadeTimer > 0) {
          h.fadeTimer = Math.max(0, h.fadeTimer - dt * 1.15);
          h.x += (h.retreatDir || 1) * 48 * dt;
        }
        continue;
      }
      if (h.type === 'psycho_goose') {
        if (h.honkCooldown > 0) h.honkCooldown = Math.max(0, h.honkCooldown - dt);
        const minX = h.minX ?? h.startX - 85;
        const maxX = h.maxX ?? h.startX + 85;
        const gCenter = h.x + h.w / 2;
        const pCenter = this.player ? this.player.x + this.player.w / 2 : -9999;
        const distX = Math.abs(pCenter - gCenter);
        const distY = this.player ? Math.abs((this.player.y + this.player.h) - (h.y + h.h)) : 999;
        const wasAggro = h.aggro;
        h.aggro = distX < 215 && distY < 92;

        if (h.aggro) {
          if (!wasAggro && h.honkCooldown <= 0) {
            sound.playGooseHonk();
            h.honkCooldown = 2.4;
          }
          const chaseDir = pCenter >= gCenter ? 1 : -1;
          const speed = h.aggroSpeed || 122;
          h.vx = chaseDir * speed;
        } else {
          const baseSpeed = h.speed || 74;
          h.vx = (h.vx >= 0 ? 1 : -1) * baseSpeed;
        }

        h.x += h.vx * dt;
        if (h.x <= minX) {
          h.x = minX;
          h.vx = Math.abs(h.vx);
        } else if (h.x + h.w >= maxX) {
          h.x = maxX - h.w;
          h.vx = -Math.abs(h.vx);
        }
        h.y = h.startY;
        continue;
      }
      if (h.motion === 'patrol') {
        h.x += h.vx * dt;
        const minX = h.minX ?? h.startX - 70;
        const maxX = h.maxX ?? h.startX + 70;
        if (h.x <= minX) {
          h.x = minX;
          h.vx = Math.abs(h.vx);
        } else if (h.x + h.w >= maxX) {
          h.x = maxX - h.w;
          h.vx = -Math.abs(h.vx);
        }
        if (h.type === 'zorb_roll') {
          h.rollAngle = (h.rollAngle || 0) + (h.vx * dt) / Math.max(12, h.w * 0.5);
          h.y = h.startY;
        } else if (h.type === 'muavin' || h.type === 'kumpirci' || h.type === 'phone_walker') {
          h.y = h.startY;
        } else {
          h.y = h.startY + Math.sin(this.elapsed * 4.5 + h.phase) * (h.bobAmp || 5);
        }
      } else if (h.motion === 'float') {
        const ampY = h.ampY ?? 48;
        const ampX = h.ampX ?? 0;
        const freq = h.freq ?? 2.3;
        h.y = h.startY + Math.sin(this.elapsed * freq + h.phase) * ampY;
        h.x = h.startX + Math.cos(this.elapsed * (freq * 0.7) + h.phase) * ampX;
      } else if (h.motion === 'bounce') {
        const jumpH = h.jumpH ?? 78;
        const freq = h.freq ?? 2.8;
        h.y = h.startY - Math.abs(Math.sin(this.elapsed * freq + h.phase)) * jumpH;
      } else if (h.motion === 'wave_float') {
        h.y = getSinopWaveY(h.x + h.w / 2, this.elapsed) - h.h * 0.68;
      } else if (h.motion === 'bat_swoop') {
        if (h.flyingAway) {
          h.y -= 240 * dt;
          h.x -= 95 * dt;
          h.fadeTimer = Math.max(0, (h.fadeTimer ?? 1) - dt * 1.4);
          if (h.fadeTimer <= 0) h.defeated = true;
        } else {
          const freq = h.freq ?? 2.0;
          const span = h.swoopSpan ?? 85;
          const depth = h.diveDepth ?? 112;
          const s = Math.sin(this.elapsed * freq + h.phase);
          h.x = h.startX + Math.cos(this.elapsed * (freq * 0.7) + h.phase) * span;
          h.y = h.startY + Math.max(0, s) * depth;
        }
      } else if (h.motion === 'fly_dive') {
        const freq = h.freq ?? 2.2;
        const span = h.swoopSpan ?? 74;
        const depth = h.diveDepth ?? 96;
        const s = Math.sin(this.elapsed * freq + h.phase);
        const prevX = h.x;
        h.x = h.startX + Math.cos(this.elapsed * (freq * 0.72) + h.phase) * span;
        h.vx = h.x - prevX;
        h.y = h.startY + Math.max(0, s) * depth;
      } else if (h.motion === 'fly_pike') {
        // 5. Bölüm v3: Yukarıda devriye gezen -> Enes yaklaşınca uyarıyla kavisli PİKE YAPAN dev sinek!
        const freq = h.freq ?? 2.0;
        const patrolSpan = h.patrolSpan ?? 58;
        const pCenter = this.player ? this.player.x + this.player.w / 2 : -9999;
        const hCenter = h.x + h.w / 2;
        if (h.pikeCooldown > 0) h.pikeCooldown = Math.max(0, h.pikeCooldown - dt);

        if (h.pikeState === 'patrol') {
          const prevX = h.x;
          const targetX = h.startX + Math.cos(this.elapsed * freq + h.phase) * patrolSpan;
          const targetY = h.startY + Math.sin(this.elapsed * (freq * 1.4) + h.phase) * 10;
          h.x += (targetX - h.x) * Math.min(1, dt * 6);
          h.y += (targetY - h.y) * Math.min(1, dt * 6);
          h.vx = h.x - prevX;

          if (this.player && Math.abs(pCenter - hCenter) < 235 && h.pikeCooldown <= 0) {
            if(!h.buzzed && !this.bubble){
              this.showBubble(h.startX<1000?'olm bu sinek ne yaa 😂':'bi rahat bırakın beni yaa',1.35);
              h.buzzed=true;
            }
            h.pikeState = 'telegraph';
            h.pikeTimer = 0.45;
            h.vx = pCenter >= hCenter ? 1 : -1;
            h.diveOriginX = h.x;
            h.diveOriginY = h.y;
            const diveDir = pCenter >= hCenter ? 1 : -1;
            const span = h.diveSpan || 118;
            h.diveEndX = Math.max(h.startX - span, Math.min(h.startX + span, pCenter + diveDir * 54));
            h.diveTargetY = Math.min(316, Math.max(h.startY + 62, this.player.y + 12));
            if (this.flyBuzzCooldown <= 0) {
              sound.playFlyBuzz();
              this.flyBuzzCooldown = 1.6;
            }
          }
        } else if (h.pikeState === 'telegraph') {
          // Kısa uyarı titremesi (kırmızı "!" ikonu çizilir!)
          h.pikeTimer -= dt;
          h.y = h.diveOriginY + Math.sin(this.elapsed * 42) * 2.5;
          if (h.pikeTimer <= 0) {
            h.pikeState = 'dive';
            h.diveProgress = 0;
          }
        } else if (h.pikeState === 'dive') {
          // Mobil refleksler için adil ve okunaklı kavisli pike dalışı (~0.88 sn)
          const prevX = h.x;
          h.diveProgress = Math.min(1, h.diveProgress + dt * 1.14);
          const t = h.diveProgress;
          h.x = h.diveOriginX + (h.diveEndX - h.diveOriginX) * t;
          h.y = h.diveOriginY + Math.sin(t * Math.PI) * (h.diveTargetY - h.diveOriginY);
          h.vx = h.x - prevX;
          if (t >= 1) {
            h.pikeState = 'recover';
            h.pikeTimer = 0.55;
            h.pikeCooldown = 1.65;
          }
        } else {
          // Devriye yüksekliğine yumuşak dönüş
          const prevX = h.x;
          h.x += (h.startX - h.x) * Math.min(1, dt * 3.8);
          h.y += (h.startY - h.y) * Math.min(1, dt * 4.2);
          h.vx = h.x - prevX;
          h.pikeTimer -= dt;
          if (h.pikeTimer <= 0) {
            h.pikeState = 'patrol';
          }
        }
      } else if (h.motion === 'umbrella_gust') {
        // 6. Bölüm 3. Etap: Sonbahar rüzgarıyla savrulan ters dönmüş şemsiye engeli!
        const freq = h.freq ?? 1.9;
        const span = h.gustSpan ?? 118;
        const bob = h.bobAmp ?? 24;
        h.x = h.startX + Math.cos(this.elapsed * freq + h.phase) * span;
        h.y = h.startY + Math.sin(this.elapsed * (freq * 1.75) + h.phase) * bob;
        if (
          this.windSoundCooldown <= 0 &&
          this.player &&
          Math.abs((this.player.x + this.player.w / 2) - (h.x + h.w / 2)) < 175
        ) {
          sound.playWindGust();
          this.windSoundCooldown = 2.6;
        }
      }
    }

    // 2. Oyuncu fizik ve platform çarpışması (yarış otobüsü + Boğaz Vapuru + 4. Bölüm Dalgalı Kano!)
    const extraPlatforms = [];
    if (this.busRace && this.busRace.getWorldBusPlatform()) {
      extraPlatforms.push(this.busRace.getWorldBusPlatform());
    }
    for (const obj of this.interactives) {
      if (obj.type === 'bosphorus_ferry') {
        extraPlatforms.push({
          x: obj.x + 4,
          y: obj.y,
          w: (obj.w || 295) - 8,
          h: 18,
          oneWay: true,
        });
      } else if (obj.type === 'treadmill') {
        extraPlatforms.push({
          x: obj.x + 4,
          y: obj.y - (obj.h || 18) + 4,
          w: (obj.w || 235) - 8,
          h: 14,
          oneWay: true,
          style: 'treadmill',
          pushSpeed: obj.pushSpeed || -112,
        });
      }
    }

    // 4. Bölüm: Turkuaz Dalgalarda Kano Etabı (su yüzeyi dinamik dalga zemini!)
    const kz = this.level?.kayakZone;
    const pFootCenter = this.player.x + this.player.w / 2;
    const inKayakWater = Boolean(kz && pFootCenter >= kz.startX && pFootCenter <= kz.endX);
    let currentWaveY = 350;

    if (kz) {
      if (inKayakWater) {
        currentWaveY = getSinopWaveY(pFootCenter, this.elapsed);
        if (this.player.vehicle !== 'kayak') {
          this.player.vehicle = 'kayak';
          // İlk temas yüksek dalgaya denk geldiğinde iskele suyun altında kalabilir.
          if (this.player.y + this.player.h >= currentWaveY) {
            this.player.y = currentWaveY - this.player.h;
            this.player.vy = 0;
          }
          this.player.boardingTime = 0.4;
          sound.playKayakSplash();
          this.player.triggerHappy(1.3, false);
          for (const obj of this.interactives) {
            if (obj.type === 'kayak_dock') obj.activated = true;
          }
        }
        extraPlatforms.push({
          x: kz.startX - 24,
          y: currentWaveY,
          w: kz.endX - kz.startX + 48,
          h: 130,
          oneWay: true,
          style: 'kayak_wave',
        });
        // Dalga kaldırma kuvveti: iskeleden inerken veya dalga inip çıkarken kanoyu pürüzsüz su yüzeyinde tutar!
        const pBottom = this.player.y + this.player.h;
        if (this.player.vy >= 0 && pBottom >= currentWaveY - 2 && pBottom <= currentWaveY + 34) {
          this.player.y = currentWaveY - this.player.h;
          this.player.vy = 0;
          this.player.onGround = true;
          this.player.groundPlatform = extraPlatforms[extraPlatforms.length - 1];
        }
      } else if (this.player.vehicle === 'kayak') {
        // Kumsala yanaşınca veya iskeleye geri dönünce kanodan temizce in!
        this.player.vehicle = null;
        this.player.kayakTilt = 0;
        this.player.boardingTime = 0;
        for (const obj of this.interactives) {
          if (obj.type === 'kayak_dock') obj.activated = pFootCenter > kz.endX;
        }
        this.spawnBurst(pFootCenter, this.player.y + this.player.h, '#f4c089', 8);
      }
    }
    // 4. Bölüm: Akşam/gece olduğunda güneş gözlüğünü çıkar, iskele başında bisikleti park et, kendi yerinde yarasaları uzaklaştır!
    if (this.level?.sunglassesEndX && !this.levelFinished) {
      const wantAcc = pFootCenter >= this.level.sunglassesEndX ? null : (this.level.characterAccessory || null);
      if (this.player.accessory !== wantAcc) {
        this.player.removingGlasses = wantAcc ? 0 : .45;
        this.player.accessory = wantAcc;
      }
    }
    this.player.removingGlasses = Math.max(0, (this.player.removingGlasses || 0) - dt);
    if (this.level?.bikeEndX && this.player.vehicle === 'bike' && pFootCenter >= this.level.bikeEndX) {
      this.player.vehicle = null;
      this.player.bikeSuspension = 0;
      this.player.bikeAirPitch = 0;
      sound.playBikeBell();
      this.spawnBurst(pFootCenter, this.player.y + this.player.h - 10, '#e2e8f0', 8);
    }
    if (kz && this.sandSteps.length && this.elapsed - this.sandSteps[0].time > 2) this.sandSteps.shift();
    if (this.player.groundPlatform?.style === 'sunset_sand' && Math.abs(this.player.vx)>40 &&
        this.elapsed - (this.sandSteps.at(-1)?.time ?? -1) > .12) {
      this.sandSteps.push({ x:pFootCenter, time:this.elapsed, dir:this.player.facing });
    }
    if (this.level?.phoneFinale && pFootCenter >= 5910) {
      for (const h of this.hazards) {
        if (h.type === 'sunset_bat' && !h.defeated && !h.flyingAway) {
          h.flyingAway = true;
          h.fadeTimer = 1.0;
        }
      }
    }

    const solidPlatforms = this.platforms.filter((p) => !p.crumble || p.crumbleState !== 'fallen');
    const activePlatforms = extraPlatforms.length > 0 ? [...solidPlatforms, ...extraPlatforms] : solidPlatforms;

    const prevPlayerY = this.player.y;

    if (this.heldBalloon) {
      // Kırmızı kalpli balona tutunup havada yavaşça süzülme!
      this.glideTimer -= dt;
      const moveDir = (this.input.right ? 1 : 0) - (this.input.left ? 1 : 0);
      if (moveDir !== 0) {
        this.player.facing = moveDir;
        this.player.vx += moveDir * 950 * dt;
        this.player.vx = Math.max(-235, Math.min(235, this.player.vx));
      } else {
        this.player.vx *= Math.pow(0.08, dt);
      }
      this.player.vy = 32;
      this.player.x += this.player.vx * dt;
      this.player.y += this.player.vy * dt;
      this.player.x = Math.max(10, Math.min(this.level.width - 10 - this.player.w, this.player.x));
      this.player.onGround = false;

      this.heldBalloon.x = this.player.x + this.player.w / 2 + this.player.facing * 8;
      this.heldBalloon.y = this.player.y - 44 - 106*(this.player.displayScale-1);

      // Balonla süzülürken mutlu ifade + imza parıltı izi
      if (Math.random() < dt * 7.5) {
        this.spawnSignatureSparkle(this.player.x + this.player.w / 2, this.player.y + 44, this.player.charId);
      }

      if (this.input.consumeJumpPressed() || this.glideTimer <= 0 || this.player.y + this.player.h >= 368) {
        this.heldBalloon.held = false;
        this.heldBalloon = null;
        this.balloonCooldown = 0.5;
        this.player.bounceUp(-425);
        this.player.triggerHighJumpBoost(0.75);
        sound.playJump();
      }
    } else {
      this.player.update(dt, this.input, activePlatforms, this.level.width, {
        onJump: (x, y, style, isQuietHop) => {
          if (style === 'kayak_wave') {
            const waveNow = getSinopWaveY(x, this.elapsed);
            sound.playKayakSplash();
            if (waveNow < 340) {
              // Dalga tepesinde zamanlı zıplama -> ekstra yüksek sıçrama!
              this.player.vy = -705;
              this.player.triggerHighJumpBoost(0.95);
              this.addFloatingText('Dalga zıplaması! 🌊', x, y - 52, '#bae6fd', 16);
              this.spawnBurst(x, y, '#7dd3fc', 12);
              this.spawnBurst(x, y, '#ffffff', 6);
            } else {
              this.player.vy = -570;
              this.spawnBurst(x, y, '#7dd3fc', 8);
            }
          } else if (isQuietHop) {
            // Gizlilik etabında parmak ucu sessiz mini-hop!
            sound.playUiTap();
          } else {
            sound.playJump();
            this.spawnSurfaceParticles(x, y, style, 6, true);
          }
        },
        onLand: (x, y, style, isQuietHop) => {
          if (style === 'kayak_wave') {
            sound.playKayakSplash();
            this.spawnBurst(x, y, '#bae6fd', 9);
          } else if (!isQuietHop) {
            this.spawnSurfaceParticles(x, y, style, 6, false);
          }
        },
        onSkidDust: (x, y, dir) => {
          this.spawnSkidDust(x, y, dir);
        },
        onSparkleTrail: (x, y, charId) => {
          this.spawnSignatureSparkle(x, y, charId);
        },
      });

      // Kano dalga eğimi & kürek su pıtırı
      if (this.player.vehicle === 'kayak') {
        const fx = this.player.x + this.player.w / 2;
        if (this.player.onGround) {
          const targetTilt = getSinopWaveSlope(fx, this.elapsed);
          this.player.kayakTilt += (targetTilt - this.player.kayakTilt) * Math.min(1, dt * 10);
          if (Math.abs(this.player.vx) > 28 && this.kayakSplashTimer <= 0) {
            this.kayakSplashTimer = 0.24;
            this.spawnBurst(fx - this.player.facing * 20, this.player.y + this.player.h - 2, '#e0f2fe', 3);
          }
        } else {
          const airTilt = this.player.vy < 0 ? -this.player.facing * 0.14 : this.player.facing * 0.08;
          this.player.kayakTilt += (airTilt - this.player.kayakTilt) * Math.min(1, dt * 8);
        }
      }
    }

    // Paralel Otobüs Yarışı tetiklenme kontrolü (Enes BOLU • DÜZCE otobüsünün tavanına atladığı an!)
    if (this.busRace?.isWaiting && this.player.x > 4565) {
      this.player.x = 4565;
      this.player.vx = Math.min(0, this.player.vx);
    }
    if (this.busRace?.isDone && this.player.x < 4820) this.player.x = 4820;
    if (this.busRace && this.busRace.checkTrigger(this.player)) {
      return;
    }

    // 1. Bölüm: Dinamik DM Baloncuğu platformuna iniş yaylanması, ✓✓ görülmesi, kayması & "Ortak Yön!" sürprizi!
    if (this.player.onGround && this.player.groundPlatform && this.player.groundPlatform !== this.lastGroundPlatform) {
      const gp = this.player.groundPlatform;
      if (gp.style === 'dm_bubble' || gp.style === 'dm_special') {
        gp.bounceOffset = 7.5;
        gp.seen = true;
        if (gp.slideOnLand) {
          gp.sliding = true;
          gp.slideReturnDelay = 2.6;
        }
        if (gp.style === 'dm_special' && !gp.traitTriggered) {
          gp.traitTriggered = true;
          this.commonTraitsFound += 1;
          this.score += 30;
          sound.playCommonTrait();
          this.player.triggerHappy(1.65, true);
          this.spawnBurst(gp.x + gp.w / 2, gp.y, '#5eead4', 10);
          this.spawnBurst(gp.x + gp.w / 2, gp.y, '#fef08a', 9);
          this.addFloatingText(gp.traitText || 'Ortak yön! ✨', gp.x + gp.w / 2, gp.y - 28, '#fef08a', 17);
          if (this.commonTraitsFound === this.commonTraitsTotal && this.commonTraitsTotal > 0) {
            this.score += 50;
            this.addFloatingText('5/5 Ortak Yön! +50 💜', gp.x + gp.w / 2, gp.y - 54, '#f9a8d4', 16);
          }
          this._emitHud();
        } else {
          if (gp.slideOnLand) sound.playDmSpring();
          else sound.playDmClick();
          this.spawnBurst(gp.x + gp.w / 2, gp.y, '#5eead4', 8);
        }
      } else if (gp.bouncy) {
        // 6. Bölüm: Yaylı Kampüs / Dükkan Tentesi -> Zelda'yı üst katmanlara fırlatır!
        gp.bounceOffset = 10;
        this.player.bounceUp(gp.boost || -735);
        this.player.triggerHighJumpBoost(0.95);
        sound.playTrampoline();
        this.spawnBurst(gp.x + gp.w / 2, gp.y, '#fef08a', 11);
        this.spawnBurst(gp.x + gp.w / 2, gp.y, '#ffffff', 6);
        this.addFloatingText('Boing! ☂️', gp.x + gp.w / 2, gp.y - 18, '#fef08a', 16);
      }
    }
    this.lastGroundPlatform = this.player.onGround ? this.player.groundPlatform : null;

    if (this.level.id === 1) {
      const progress = (this.player.x + this.player.w / 2 - 1920) / (4115 - 1920);
      if (progress >= 1 && this.istanbulProgress < 1) this.stepsCelebration = 1.6;
      this.stepsCelebration = Math.max(0, this.stepsCelebration - dt);
      this.istanbulProgress = Math.max(this.istanbulProgress, Math.min(1, progress));
    }

    // 1. Bölüm: Mackbear İlk Buluşma ara sahnesi tetiklenmesi (tek seferlik!)
    if (this.mackbearCutscene && this.mackbearCutscene.checkTrigger(this.player)) {
      return;
    }

    // 4. Bölüm: Zelda'nın Sahildeki Kendi Yeri & Sesli Telefon Finali tetiklenmesi!
    if (this.phoneFinale && this.phoneFinale.checkTrigger(this.player)) {
      return;
    }

    // 5. Bölüm: Ceviz Ağacı Salıncağı & 4. Ay Finali tetiklenmesi!
    if (this.swingFinale && this.swingFinale.checkTrigger(this.player)) {
      return;
    }

    // 6. Bölüm: 21 Ekim Berrak Sonbahar Akşamı & 6. Ay Waffle Kitchen Finali tetiklenmesi!
    if (this.waffleFinale && this.waffleFinale.checkTrigger(this.player)) {
      return;
    }

    // 5. Bölüm Özel Mekanikler: Kuma Savaşları (SEVGİLİM VAR! 🚫 + Kudurma Barı) & Gece Gizlilik!
    this._updateLevel5Mechanics(dt);

    // 6. Bölüm Özel Mekanikler: Kız Yurdu 22:30 Işık, YOL GÖSTER! 👉, İrem Sandım, Beçi 101 Okey & 15 Ekim Sağanağı!
    this._updateLevel6Mechanics(dt);

    // 3. Çamur Birikintisi Kontrolü (yer teması kesinleştikten SONRA!)
    let onMudNow = false;
    if (this.player.onGround) {
      const footCenterX = this.player.x + this.player.w / 2;
      const footY = this.player.y + this.player.h;
      for (const m of this.mudPuddles) {
        if (
          footCenterX >= m.x - 4 &&
          footCenterX <= m.x + m.w + 4 &&
          Math.abs(footY - m.y) <= 8
        ) {
          onMudNow = true;
          break;
        }
      }
    }
    this.player.inMud = onMudNow;
    if (this.birthday) this.birthday.trackMud(dt, onMudNow);

    if (onMudNow) {
      if (this.mudBubbleCooldown <= 0) {
        this.showBubble(this.level.mudBubble || 'Çamura battım çünkü!', 2.4);
        this.mudBubbleCooldown = 3.4;
        this.spawnMudSplash(this.player.x + this.player.w / 2, this.player.y + this.player.h, 7);
      }
      if (Math.abs(this.player.vx) > 18) {
        this.mudSplashTimer -= dt;
        if (this.mudSplashTimer <= 0) {
          this.spawnMudSplash(this.player.x + this.player.w / 2, this.player.y + this.player.h, 4);
          this.mudSplashTimer = 0.2;
        }
      }
    }

    // Kamera takibi
    this.camera.update(
      this.player.x + this.player.w / 2,
      this.player.facing,
      this.visibleViewW,
      this.level.width,
      dt
    );
    // Yakın mobil kamerada yüksek platforma/buhara çıkınca kamerayı yumuşakça yukarı kaldır
    const targetCamY = this.worldZoom > 1 && this.player.y < 245
      ? Math.min(114, (245 - this.player.y) * 0.78)
      : 0;
    this.camera.y += (targetCamY - (this.camera.y || 0)) * Math.min(1, dt * 6);

    if (this.levelFinished) {
      this.finishTimer -= dt;
      if (this.finishTimer <= 0 && this.callbacks.onLevelComplete) {
        const cb = this.callbacks.onLevelComplete;
        this.paused = true;
        cb({
          level: this.level,
          stars: this.starsCollected,
          score: this.score,
        });
      }
      return;
    }

    // Boşluğa düşerken anlık şaşkın tepki + ünlem (!)
    if (!this.player.onGround && this.player.y + this.player.h > 395 && this.player.vy > 240) {
      this.player.triggerFallShock();
    }

    // Boşluğa düşme -> Game Over yok, son checkpoint'ten devam!
    if (this.player.y > this.viewH + 95) {
      this._respawnFromCheckpoint();
      return;
    }

    // 4. Etkileşimli Objeler (Sigorta Kutusu, Şalter, Battaniye Trambolini)
    for (const obj of this.interactives) {
      if (obj.type === 'breaker' && !obj.triggered) {
        const triggerBox = { x: obj.x - 24, y: obj.y - 105, w: 54, h: 105 };
        if (aabbOverlap(this.player, triggerBox) || (this.birthday && this.player.x >= obj.x)) {
          obj.triggered = true;
          this.blackoutActive = true;
          sound.playBuzz();
          this.triggerShake(6.5, 0.24);
          this.spawnBurst(obj.x, obj.y - 72, '#fef08a', 16);
          this.spawnBurst(obj.x, obj.y - 72, '#7dd3fc', 8);
          this.addFloatingText('CIZZT! ⚡', obj.x, obj.y - 98, '#fde047', 19);
          this.showBubble(obj.message || 'Elektrikler yokmuşş, şarjım %27', 3.4);
        }
      } else if (obj.type === 'power_switch' && !obj.activated) {
        const switchBox = { x: obj.x - 24, y: obj.y - 105, w: 56, h: 105 };
        if (aabbOverlap(this.player, switchBox) || (this.birthday && this.player.x >= obj.x)) {
          obj.activated = true;
          this.blackoutActive = false;
          sound.playSwitchOn();
          this.spawnBurst(obj.x, obj.y - 74, '#ffd55a', 16);
          this.spawnBurst(obj.x, obj.y - 74, '#86efac', 10);
          this.addFloatingText('TIK! 💡', obj.x, obj.y - 98, '#86efac', 18);
          this.showBubble(obj.message || 'Oh be, ışıklar geri geldi! ✨', 2.8);
        }
      } else if (obj.type === 'trampoline') {
        const trampBox = { x: obj.x - 4, y: obj.y - 8, w: obj.w + 8, h: obj.h + 8 };
        if (this.player.vy >= -20 && aabbOverlap(this.player, trampBox)) {
          const prevBottom = prevPlayerY + this.player.h;
          if (prevBottom <= obj.y + obj.h * 0.85 || this.player.onGround) {
            obj.compress = 1;
            this.player.bounceUp(obj.boost || PHYSICS.TRAMPOLINE_VELOCITY);
            if (this.birthday) this.player.autoBounce = true;
            this.player.triggerHighJumpBoost(0.95);
            sound.playTrampoline();
            this.spawnBurst(obj.x + obj.w / 2, obj.y, '#fff5e4', 10);
            this.spawnBurst(obj.x + obj.w / 2, obj.y, '#f29cb8', 6);
            this.addFloatingText('Boing! 🛏️', obj.x + obj.w / 2, obj.y - 14, '#fff2c2', 16);
            if (this.trampolineBubbleCooldown <= 0 && obj.message) {
              this.showBubble(obj.message, 2.2);
              this.trampolineBubbleCooldown = 4.0;
            }
          }
        }
      } else if (obj.type === 'zorb_trampoline') {
        const zorbBox = { x: obj.x - 4, y: obj.y - 6, w: obj.w + 8, h: obj.h + 6 };
        if (this.player.vy >= -25 && aabbOverlap(this.player, zorbBox)) {
          const prevBottom = prevPlayerY + this.player.h;
          if (prevBottom <= obj.y + obj.h * 0.8 || this.player.onGround) {
            obj.compress = 1;
            this.player.bounceUp(obj.boost || -790);
            this.player.triggerHighJumpBoost(0.95);
            sound.playZorbBounce();
            this.spawnBurst(obj.x + obj.w / 2, obj.y + 8, '#7dd3fc', 10);
            this.spawnBurst(obj.x + obj.w / 2, obj.y + 8, '#ff9ec4', 8);
            this.addFloatingText('Boing! 🫧', obj.x + obj.w / 2, obj.y - 12, '#e0f2fe', 17);
            if (this.trampolineBubbleCooldown <= 0 && obj.message) {
              this.showBubble(obj.message, 2.4);
              this.trampolineBubbleCooldown = 3.8;
            }
          }
        }
      } else if (obj.type === 'fountain' && obj.state === 'active') {
        if (this.player.invincibleTimer <= 0) {
          const jetH = obj.jetHeight || 108;
          const jetBox = { x: obj.x + 3, y: obj.y - jetH + 8, w: obj.w - 6, h: jetH - 10 };
          const pBox = { x: this.player.x + 8, y: this.player.y + 12, w: this.player.w - 16, h: this.player.h - 14 };
          if (aabbOverlap(pBox, jetBox)) {
            sound.playSplash();
            this.spawnBurst(this.player.x + this.player.w / 2, this.player.y + 30, '#7dd3fc', 14);
            this._handleHurt({
              x: obj.x,
              w: obj.w,
              hurtMessage: obj.hurtMessage || 'Islandım ya, tam da DÜFEST öncesi!',
            });
          }
        }
      } else if (obj.type === 'sleeping_cat' && obj.cooldown <= 0) {
        const catBox = { x: obj.x + 4, y: obj.y - 24, w: obj.w - 8, h: 24 };
        const pBox = { x: this.player.x + 6, y: this.player.y + this.player.h - 28, w: this.player.w - 12, h: 28 };
        if (aabbOverlap(pBox, catBox)) {
          obj.jumpTimer = 0.55;
          obj.cooldown = 1.6;
          sound.playMeow();
          const knockDir = this.player.x + this.player.w / 2 < obj.x + obj.w / 2 ? -1 : 1;
          this.player.vx = knockDir * 195;
          this.player.vy = -245;
          this.player.onGround = false;
          this.addFloatingText('Miyav! 🐱', obj.x + obj.w / 2, obj.y - 42, '#ffe0a3', 16);
          this.showBubble(obj.message || 'Pardon pisi pisi!', 2.2);
        }
      } else if (obj.type === 'glide_balloon' && !this.heldBalloon && this.balloonCooldown <= 0) {
        const grabBox = { x: obj.x - 24, y: obj.y - 30, w: 48, h: 72 };
        if (aabbOverlap(this.player, grabBox)) {
          this.heldBalloon = obj;
          obj.held = true;
          this.glideTimer = obj.maxDuration || 3.4;
          this.player.vx = Math.max(this.player.vx, 120);
          this.player.triggerHappy(1.8, true);
          sound.playBalloonGrab();
          this.spawnBurst(obj.x, obj.y - 24, '#ff8eb3', 10);
          if (obj.message && this.trampolineBubbleCooldown <= 0) {
            this.showBubble(obj.message, 2.2);
            this.trampolineBubbleCooldown = 4.0;
          } else {
            this.addFloatingText('Süzül! 🎈', obj.x, obj.y + 52, '#ffb3c6', 15);
          }
        }
      } else if (obj.type === 'bass_speaker') {
        const spkBox = { x: obj.x - 4, y: obj.y - 8, w: obj.w + 8, h: obj.h + 8 };
        if (this.player.vy >= -20 && aabbOverlap(this.player, spkBox)) {
          const prevBottom = prevPlayerY + this.player.h;
          if (prevBottom <= obj.y + obj.h * 0.7 || this.player.onGround) {
            obj.compress = 1;
            this.player.bounceUp(obj.boost || -790);
            this.player.autoBounce = true;
            this.player.triggerHighJumpBoost(0.95);
            sound.playBassBounce();
            this.triggerShake(3.8, 0.12);
            this.spawnBurst(obj.x + obj.w / 2, obj.y, '#c77dff', 12);
            this.spawnBurst(obj.x + obj.w / 2, obj.y, '#ffd55a', 8);
            this.addFloatingText('BOOM! 🔊', obj.x + obj.w / 2, obj.y - 16, '#ffd55a', 17);
            if (obj.message && this.trampolineBubbleCooldown <= 0) {
              this.showBubble(obj.message, 2.3);
              this.trampolineBubbleCooldown = 4.0;
            }
          }
        }
      } else if (
        (obj.type === 'marmaray_door' || obj.type === 'marmaray_train') &&
        obj.state === 'closed' &&
        (obj.closeAmount || 0) > 0.55
      ) {
        const doorW = obj.w || 66;
        const doorH = obj.h || 106;
        const doorBox = { x: obj.x + 8, y: obj.y - doorH + 10, w: doorW - 16, h: doorH - 10 };
        const pBox = { x: this.player.x + 8, y: this.player.y + 10, w: this.player.w - 16, h: this.player.h - 12 };
        if (aabbOverlap(pBox, doorBox)) {
          const knockDir = this.player.x + this.player.w / 2 < obj.x + doorW / 2 ? -1 : 1;
          this.player.x = knockDir < 0 ? obj.x - this.player.w + 4 : obj.x + doorW - 4;
          if (this.player.invincibleTimer <= 0) {
            if (this.level.id === 1) this.bagSnag = { x: obj.x + doorW / 2, y: obj.y - 44, left: 0.48 };
            this._handleHurt({
              x: obj.x,
              w: doorW,
              hurtMessage: obj.hurtMessage || 'Lan noluyo, çantayı kapıya sıkıştırdım!',
            });
          } else {
            this.player.vx = knockDir * 140;
          }
        }
      } else if (obj.type === 'bosphorus_ferry') {
        // Boğaz Vapuru baca buharı yükselme alanı!
        const w = obj.w || 295;
        const chimneyX = obj.x + w * 0.5;
        const steamH = obj.steamHeight || 175;
        const steamBox = {
          x: chimneyX - 34,
          y: obj.y - 64 - steamH,
          w: 68,
          h: steamH + 58,
        };
        if (aabbOverlap(this.player, steamBox)) {
          if (obj.state === 'active') {
            this.player.onGround = false;
            this.player.groundPlatform = null;
            if (this.player.y > 90) {
              this.player.vy = Math.max(-455, this.player.vy - 2450 * dt);
              if (this.player.vy > -320) this.player.vy = -345;
            } else {
              // Mavi Bileklik yüksekliğinde yumuşakça havada süzül (ekran üstüne fırlamasın)
              this.player.vy = Math.max(this.player.vy, -95);
            }
            if (this.steamSoundCooldown <= 0) {
              sound.playSteamLift();
              this.steamSoundCooldown = 0.48;
              this.player.triggerHighJumpBoost(0.65);
              this.spawnBurst(chimneyX, this.player.y + this.player.h, 'rgba(255, 255, 255, 0.9)', 8);
              if (!obj.steamTipShown) {
                obj.steamTipShown = true;
                this.addFloatingText('Buhar uçuruyor! ⛴️', chimneyX, obj.y - 108, '#fff7d6', 15);
              }
            }
          } else if (obj.state === 'warn' && this.player.vy < -150) {
            // Uyarı anında bacaya zıplarsa da ufak tatlı destek ver
            this.player.vy = Math.min(this.player.vy, -460);
          }
        }
      } else if (obj.type === 'story_spot' && !obj.triggered) {
        const pCenter = this.player.x + this.player.w / 2;
        if (Math.abs(pCenter - obj.x) < 42) {
          obj.triggered = true;
          this.cameraFlashAlpha = 0.65;
          sound.playCameraShutter();
          this.spawnBurst(obj.x, obj.y - 52, '#fff5d6', 14);
          this.spawnBurst(obj.x, obj.y - 52, '#f9a8d4', 10);
          this.player.triggerHappy(1.25, false);
          this.showBubble(obj.enesText || 'İlk defa hikaye attım, sen beğenicek misin diye!', 2.25);
          this.timedEvents.push({
            delay: 0.95,
            kind: 'zelda_dm',
            sender: 'Zelda • Hikayeni Beğendi',
            text: obj.zeldaText || 'Beğenimi attımm, güzel güzel!',
            expression: 'mutlu',
            storyMode: true,
            heartBurst: true,
            duration: 1.85,
          });
        }
      } else if (obj.type === 'bike_pickup' && !obj.activated) {
        const bikeBox = { x: obj.x - 8, y: obj.y - 52, w: (obj.w || 62) + 16, h: 54 };
        if (aabbOverlap(this.player, bikeBox) || (this.player.x >= obj.x && this.player.x < this.level.bikeEndX && this.player.onGround)) {
          obj.activated = true;
          this.player.vehicle = 'bike';
          sound.playBikeBell();
          this.player.triggerHappy(1.6, true);
          this.spawnBurst(obj.x + 30, obj.y - 24, '#7dd3fc', 12);
          this.showBubble('ya bu koltuk niye oynuyo yine 😂', 2.3);
        }
      } else if (obj.type === 'beach_bump' && this.player.vehicle === 'bike') {
        const bumpBox = { x: obj.x - 4, y: obj.y - (obj.h || 18) - 4, w: (obj.w || 58) + 8, h: (obj.h || 18) + 6 };
        if (this.player.vy >= -20 && aabbOverlap(this.player, bumpBox)) {
          const prevBottom = prevPlayerY + this.player.h;
          if (prevBottom <= obj.y + 4 || this.player.onGround) {
            obj.compress = 1;
            this.player.bounceUp(obj.boost || -630);
            this.player.autoBounce = true;
            this.player.triggerHighJumpBoost(0.85);
            if (this.player.vehicle === 'bike') sound.playBikeBell();
            else sound.playTrampoline();
            this.spawnBurst(obj.x + obj.w / 2, obj.y - 6, '#fef08a', 10);
            this.addFloatingText('Hop! 🚲', obj.x + obj.w / 2, obj.y - 28, '#fef08a', 16);
          }
        }
      }
    }

    // Konuşma ve bildirim tetikleyicileri
    for (const t of this.triggers) {
      if (!t.triggered && this.player.x + this.player.w >= t.x) {
        if (this.level.id === 6 && t.enesDm) {
          if (this.rainMessageWait > 0) continue;
          this.rainMessageWait = t.followUp ? t.followUp.delay + t.followUp.duration : t.enesDm.duration;
        }
        t.triggered = true;
        if (t.bikeOnly && this.player.vehicle !== 'bike') continue;
        if (t.zeldaDm) {
          sound.playDmClick();
          this.showZeldaDm(t.zeldaDm);
        }
        if (t.enesDm) {
          sound.playDmClick();
          this.showEnesDm(t.enesDm);
        }
        if (t.text) {
          this.showBubble(t.text, t.duration || 3.0);
        }
        if (t.followUp) {
          this.timedEvents.push({ ...t.followUp });
        }
      }
    }

    // Checkpoint kontrolü
    for (const cp of this.checkpoints) {
      if (cp.activated) continue;
      const cpRect = { x: cp.x - 24, y: cp.y - 86, w: 50, h: 86 };
      if ((kz && pFootCenter >= cp.x) || aabbOverlap(this.player, cpRect) || ((this.birthday || this.june) && this.player.x >= cp.x && this.player.onGround)) {
        cp.activated = true;
        this.spawnPoint = { x: cp.x - this.player.w / 2, y: cp.y };
        sound.playCheckpoint();
        this.player.triggerHappy(1.2, false);
        this.spawnBurst(cp.x, cp.y - 48, '#ffd55a', 14);
        if (cp.message) this.showBubble(cp.message, cp.duration || 2.6);
      }
    }

    // Toplanabilir objeler (kalpler, yağmur damlaları + 3 Özel Anı Objesi)
    for (const item of this.collectibles) {
      if (
        item.collected ||
        item.autoOnSwing ||
        item.autoOnLockComplete ||
        item.autoOnOkeyComplete ||
        item.autoOnBouquet
      ) {
        continue;
      }
      const radius = item.type === 'memory' ? 24 : 16;
      if (circleRectOverlap(item.x, item.y, radius, this.player)) {
        item.collected = true;
        if (item.type === 'memory') {
          if (!this.zeldaDm?.storyMode) this.zeldaDm = null;
          this.starsCollected = Math.min(3, this.starsCollected + 1);
          this.score += 100;
          sound.playStar();
          this.player.triggerHappy(1.9, true);
          this.spawnBurst(item.x, item.y, '#ffd55a', 18);
          this.spawnBurst(item.x, item.y, '#ffffff', 8);
          if (item.kind === 'thermos' && this.june) {
            this.lives = Math.min(this.maxLives, this.lives + 1);
            this.june.tea = true;
          }
          if (item.collectBubble) {
            this.showBubble(item.collectBubble, 3.0);
          }
          if (this.callbacks.onMemoryCollected) {
            this.callbacks.onMemoryCollected({
              assetKey: item.assetKey || null,
              levelId: this.level ? this.level.id : null,
              icon: item.icon || '⭐',
              title: item.title || 'Özel Anı',
              note: item.note || '',
            });
          }
        } else {
          this.score += item.points || 10;
          sound.playCoin();
          this.spawnBurst(item.x, item.y, item.type === 'drop' ? '#7dd3fc' : '#ff9ec4', 9);
        }
        this._emitHud();
      }
    }

    // 5. Düşman Çarpışması (Domates, Muavin, Yuvarlanan Zorb Topu) — Üstten ezme her zaman öncelikli!
    const stompBox = {
      x: this.player.x + 6,
      y: this.player.y + this.player.h - 18,
      w: this.player.w - 12,
      h: 18,
    };
    const hurtBox = {
      x: this.player.x + 7,
      y: this.player.y + 12,
      w: this.player.w - 14,
      h: this.player.h - 16,
    };
    const prevBottom = prevPlayerY + this.player.h;

    const pCenterX = this.player.x + this.player.w / 2;
    const pCenterY = this.player.y + this.player.h / 2;

    for (const h of this.hazards) {
      if (h.defeated || h.flyingAway) continue;

      // Düşman (kaz, kumpirci, muavin, domates, zorb) çok yaklaşınca anlık şaşkın + ter damlası (💧)!
      const hCenterX = h.x + h.w / 2;
      const hCenterY = h.y + h.h / 2;
      if (
        this.player.invincibleTimer <= 0 &&
        Math.abs(pCenterX - hCenterX) < 92 &&
        Math.abs(pCenterY - hCenterY) < 62
      ) {
        this.player.triggerNearDanger();
      }

      // 4. Bölüm: Yaz arısı yaklaşınca vızıltı, "Hoşt!" yarasası yaklaşınca/üstünden geçince "HOŞT! 🦇"
      if (h.type === 'summer_bee' && this.beeSoundCooldown <= 0 && Math.abs(pCenterX - hCenterX) < 145 && Math.abs(pCenterY - hCenterY) < 110) {
        sound.playBeeBuzz();
        this.beeSoundCooldown = 2.5;
      }
      if (h.type === 'giant_fly' && Math.abs(pCenterX - hCenterX) < 118 && Math.abs(pCenterY - hCenterY) < 92) {
        if (this.flyBuzzCooldown <= 0) {
          sound.playFlyBuzz();
          this.flyBuzzCooldown = 2.2;
        }
        if (!this.flyHairBanterShown) {
          this.flyHairBanterShown = true;
          this.showBubble('saçıma girdi ya!', 1.2);
          this.timedEvents.push({
            delay: 1.35,
            kind: 'zelda_dm',
            sender: 'Zelda • WhatsApp',
            text: 'saçını kestirmenin zamanı geldi bence',
            expression: 'mutlu',
            duration: 2.8,
          });
        }
      }
      if (
        h.type === 'sunset_bat' &&
        this.batHostCooldown <= 0 &&
        this.player.invincibleTimer <= 0 &&
        Math.abs(pCenterX - hCenterX) < 118 &&
        Math.abs(pCenterY - hCenterY) < 95
      ) {
        this.batHostCooldown = 2.6;
        sound.playBatSqueak();
        this.showBubble('HOŞT! 🦇', 1.45);
      }

      const isPureObstacle = h.type === 'buoy' || h.type === 'sea_rock';
      const canStomp = !isPureObstacle && this.player.invincibleTimer <= 0 && this.player.vy > 40;
      const stompZone = { x: h.x + 1, y: h.y - 4, w: h.w - 2, h: h.h * 0.56 };
      if (canStomp && aabbOverlap(stompBox, stompZone) && prevBottom <= h.y + h.h * 0.5) {
        if (h.type === 'zorb_roll') {
          this.player.bounceUp(-500);
          this.player.triggerHighJumpBoost(0.75);
          this.stompGraceTimer = 0.25;
          sound.playZorbBounce();
          this.spawnBurst(h.x + h.w / 2, h.y + 6, '#7dd3fc', 10);
          this.addFloatingText('Hop! 🫧', h.x + h.w / 2, h.y - 10, '#e0f2fe', 16);
          continue;
        }
        if (h.type === 'psycho_goose') {
          this.player.bounceUp(-465);
          this.stompGraceTimer = 0.25;
          sound.playGooseHonk();
          this.spawnBurst(h.x + h.w / 2, h.y + 6, '#ffffff', 9);
          this.addFloatingText('VAK! 🦢', h.x + h.w / 2, h.y - 14, '#fde68a', 16);
          continue;
        }
        if (h.type === 'flying_umbrella') {
          this.player.bounceUp(-455);
          this.stompGraceTimer = 0.25;
          sound.playWindGust();
          this.spawnBurst(h.x + h.w / 2, h.y + 6, '#bae6fd', 10);
          this.addFloatingText('Hop! ☂️', h.x + h.w / 2, h.y - 12, '#e0f2fe', 15);
          continue;
        }
        if (h.type === 'phone_walker') {
          this.player.bounceUp(-465);
          this.stompGraceTimer = 0.25;
          this.score += 20;
          sound.playKumpirBounce();
          this.spawnBurst(h.x + h.w / 2, h.y + 6, '#bae6fd', 10);
          this.addFloatingText('Önüne bak kanka! +20', h.x + h.w / 2, h.y - 14, '#fef08a', 15);
          this._emitHud();
          continue;
        }

        h.defeated = true;
        this.player.bounceUp(PHYSICS.STOMP_BOUNCE);
        this.player.triggerHappy(1.15, false);
        this.stompGraceTimer = 0.22;
        this.score += 25;
        this.triggerShake(4.2, 0.13);

        if (h.type === 'muavin') {
          h.fadeTimer = 1.0;
          h.retreatDir = this.player.x < h.x ? 1 : -1;
          sound.playHatPop();
          this.spawnBurst(h.x + h.w / 2, h.y + 10, '#ffd55a', 12);
          this.addFloatingText('Pardon beyefendi! +25', h.x + h.w / 2, h.y - 14, '#fef08a', 16);
        } else if (h.type === 'kumpirci') {
          h.fadeTimer = 1.0;
          h.retreatDir = this.player.x < h.x ? 1 : -1;
          sound.playKumpirBounce();
          this.spawnBurst(h.x + h.w / 2, h.y + 10, '#fde047', 12);
          this.addFloatingText('Vay be! +25', h.x + h.w / 2, h.y - 14, '#fde047', 16);
        } else if (h.type === 'sunset_bat') {
          h.fadeTimer = 1.0;
          h.retreatDir = this.player.x < h.x ? 1 : -1;
          sound.playBatSqueak();
          this.spawnBurst(h.x + h.w / 2, h.y + h.h / 2, '#e9d5ff', 10);
          this.addFloatingText('HOŞT! 🦇 +25', h.x + h.w / 2, h.y - 12, '#fef08a', 16);
          this.showBubble('HOŞT! 🦇', 1.4);
          this.batHostCooldown = 2.4;
        } else if (h.type === 'summer_bee' || h.type === 'seagull' || h.type === 'giant_fly') {
          h.fadeTimer = 0.8;
          h.retreatDir = this.player.x < h.x ? 1 : -1;
          if (h.type === 'giant_fly') sound.playFlyBuzz();
          else sound.playBeeBuzz();
          this.spawnBurst(h.x + h.w / 2, h.y + h.h / 2, '#fef08a', 10);
          this.addFloatingText('Kışşt! +25', h.x + h.w / 2, h.y - 12, '#fef08a', 15);
        } else if (h.type === 'notif_bell') {
          sound.playDmClick();
          this.spawnBurst(h.x + h.w / 2, h.y + h.h / 2, '#ffd166', 10);
          this.addFloatingText('Sessize alındı! +25', h.x + h.w / 2, h.y - 12, '#f9a8d4', 15);
        } else {
          sound.playSplat();
          this.spawnTomatoSplat(h.x + h.w / 2, h.y + h.h / 2);
          this.addFloatingText('Splat! +25', h.x + h.w / 2, h.y - 10, '#ff758f', 17);
        }
        this._emitHud();
        continue;
      }

      // Yandan/alttan temas -> hasar
      if (this.player.invincibleTimer <= 0 && this.stompGraceTimer <= 0) {
        const hurtZone = { x: h.x + 5, y: h.y + 6, w: h.w - 10, h: h.h - 8 };
        if (aabbOverlap(hurtBox, hurtZone)) {
          this._handleHurt(h);
          break;
        }
      }
    }

    // Yolculuk mesajları yalnızca güvenli bir inişte açılır.
    if (this.birthday && !this.birthday.read && this.player.onGround &&
        (this.player.groundPlatform?.style === 'minibus' || this.player.x >= 3505)) {
      return this.birthday.enter('messages');
    }
    if (this.birthday && this.player.x + this.player.w >= this.level.goal.x && this.player.onGround) {
      return this.birthday.enter('table');
    }
    if (this.june) return this.june.check();
    if (!this.birthday && this.level.goal && aabbOverlap(this.player, this.level.goal)) {
      this.levelFinished = true;
      this.finishTimer = 1.85;
      this.player.celebrating = true;
      this.player.facing = 1;
      this.player.setExpression('mutlu', 0);
      this.zeldaDm = null;
      const gx = this.level.goal.x + this.level.goal.w / 2;
      const gy = this.level.goal.y;
      if (this.level.finale?.celebrationStyle === 'june4') {
        sound.playWin();
        this.spawnJune4Celebration(gx, gy);
      } else if (this.level.finale?.celebrationStyle === 'whatsapp') {
        sound.playWhatsappPortal();
        this.bubble = null;
        this.spawnWhatsappCelebration(gx, gy - 64);
      } else {
        sound.playWin();
        this.spawnConfetti(gx, gy, 78);
      }
      if (this.level.winBubble) {
        this.showBubble(this.level.winBubble, 2.2);
      }
    }
  }

  _updateLevel5Mechanics(dt) {
    if (!this.level || this.level.id !== 5 || !this.player) return;

    const pCenter = this.player.x + this.player.w / 2;
    this.player.outfit = pCenter>=3450 && pCenter<4990 ? 'gym' : null;
    this.player.dj = pCenter>2100 && pCenter<2320;
    this.player.repel = this.repelWave?.hearts && this.repelWave.timer > .1;
    const kz = this.level.kumaZone;
    const inKuma = Boolean(kz && pCenter >= kz.startX && pCenter <= kz.endX && !this.levelFinished);

    // Mobil aksiyon tuşunu ("SEVGİLİM VAR! 🚫" veya DJ masasında "OYUN HAVASI AÇ! 🎶") yönet
    const dayi = this.interactives.find((o) => o.type === 'bolulu_dayi');
    if (this.actionBtnEl) {
      this.actionBtnEl.classList.toggle('hidden', !inKuma);
      this.actionBtnEl.classList.toggle('wedding-action',inKuma);
      if (inKuma) {
        const nearDjForDayi = dayi && !dayi.cleared && Math.abs(pCenter - dayi.djX) < 175;
        const lbl = this.actionBtnEl.querySelector('.touch-action-label');
        if (lbl) {
          const title = nearDjForDayi ? 'OYUN HAVASI AÇ! 🎶' : 'SEVGİLİM VAR! 🚫';
          if(lbl.textContent!==title){lbl.textContent=title;this.actionBtnEl.setAttribute('aria-label',title);}
        }
      }
    }

    // 2. Etap Aksiyon Tuşu: Oyun Havası Aç / Kızları Püskürt / Spor Salonu "PAS GEÇTİ!"
    const actionPressed = this.input.consumeActionPressed();
    if (inKuma && actionPressed) {
      sound.playRepelWave();
      this.repelWave = { x: pCenter, y: this.player.y + 38, hearts:dayi?.cleared, timer: 0.36, duration: 0.36 };
      this.spawnBurst(pCenter, this.player.y + 36, '#ff6b8b', 10);

      let handled = false;
      if (dayi && !dayi.cleared && Math.abs(pCenter - dayi.djX) < 175) {
        dayi.cleared = true;
        handled = true;
        sound.playHalayCheer();
        this.score += 40;
        this.player.triggerHappy(1.8, true);
        // Oyun havası açılınca düğün meydanına renkli konfeti & müzik notaları fırlat!
        this.spawnConfetti(dayi.x, dayi.y - 54, 34);
        for (let n = 0; n < 6; n++) {
          this.particles.push({
            x: dayi.x + (Math.random() - 0.5) * 84,
            y: dayi.y - 44 - Math.random() * 24,
            vx: (Math.random() - 0.5) * 65,
            vy: -105 - Math.random() * 55,
            size: 16 + Math.random() * 5,
            color: '#fef08a',
            emoji: n % 2 === 0 ? '🎶' : '🎵',
            life: 1.5 + Math.random() * 0.5,
            maxLife: 2.0,
          });
        }
        this.addFloatingText('🎶 +40', dayi.x, dayi.y - 136, '#fef08a', 16);
        // Önce dayının halay balonu netçe görünsün, ardından Enes'in cevabı sırayla çıksın!
        this.bubble = null;
        this.queuedBubble = {
          text: 'Oyun havası açıldı, halay başlasın dayı! 🎶',
          duration: 2.1,
          delay: 1.35,
        };
        this._emitHud();
      }

      for (const obj of this.interactives) {
        if (obj.type === 'kuma_girl' && !obj.repelled && !obj.gone && Math.abs(pCenter - obj.x) < 185) {
          obj.repelled = true;
          obj.walking = false;
          obj.fadeTimer = 1.25;
          handled = true;
          if(!this.interactives.some(o=>o!==obj && o.type==='kuma_girl' && o.repelled)){
            this.showZeldaDm({sender:'Zelda • WhatsApp',text:'kumalarım nasıllar askımm 😇',expression:'normal',duration:2.35});
          }
          this.kudurmaMeter = Math.max(0, this.kudurmaMeter - 14);
          this.score += 25;
          this.player.triggerHappy(1.3, true);
          this.showBubble('SEVGİLİM VAR! 🚫', 1.45);
          // Kızların "Pardon yaa!" baloncuğuyla çakışmaması için daha yukarıdan uçar!
          this.addFloatingText('+25 ♥', obj.x+55, obj.y - 125, '#ff8eb3', 15);
          this._emitHud();
        } else if (obj.type === 'gym_bench_npc' && !obj.cleared && Math.abs(pCenter - obj.x) < 185) {
          obj.cleared = true;
          handled = true;
          this.kudurmaMeter = 0;
          this.score += 50;
          this.player.triggerHappy(1.8, true);
          this.showBubble('Görmedim bile, kendin kaldır!', 2.0);
          this.addFloatingText('PAS GEÇTİ! +50', obj.x, obj.y - 86, '#86efac', 16);
          this.timedEvents.push({
            delay: 1.25,
            kind: 'zelda_dm',
            sender: 'Zelda • WhatsApp',
            text: 'aferinn askımm, erkeklere istediğin kadar yardım et!',
            expression: 'mutlu',
            duration: 3.1,
          });
          this._emitHud();
        }
      }

      // Havadaki uçan bahşiş paralarını (💵) SEVGİLİM VAR! 🚫 dalgasıyla geri sektir!
      for (const tip of this.flyingTips) {
        if (!tip.deflected && Math.hypot(tip.x - pCenter, tip.y - (this.player.y + 38)) < 195) {
          tip.deflected = true;
          tip.vx = 285;
          tip.vy = -240;
          tip.life = 0.55;
          handled = true;
          this.score += 15;
          this.kudurmaMeter = Math.max(0, this.kudurmaMeter - 8);
          sound.playTipThrow(true);
          this.spawnBurst(tip.x, tip.y, '#fde047', 10);
          this.addFloatingText('İSTEMEM! +15', tip.x, tip.y - 26, '#fde047', 14);
          this._emitHud();
        }
      }

      if (!handled) {
        this.showBubble('SEVGİLİM VAR! 🚫', 1.15);
      }
    }

    // 2A: Bolulu Dayı engeli & halayla yol açma
    if (dayi) {
      if (!dayi.cleared) {
        if (this.player.x + this.player.w > dayi.x - 16) {
          this.player.x = dayi.x - 16 - this.player.w;
          if (this.player.vx > 0) this.player.vx = 0;
          if (!this.bubble) {
            this.showBubble('DJ masasında aksiyon tuşuna basıp oyun havası aç! 🎶', 2.2);
          }
        }
      } else if (dayi.x > dayi.djX - 105) {
        // Halay çekerek kenara açılır
        dayi.x -= 68 * dt;
      }
    }

    // 2B-1: Ters çalışan koşu bandı zemin itişini hesapla
    let treadmillPush = 0;
    if (this.player.onGround && this.player.groundPlatform?.style === 'treadmill') {
      treadmillPush = this.player.groundPlatform.pushSpeed || -112;
    } else if (this.player.onGround) {
      for (const obj of this.interactives) {
        if (
          obj.type === 'treadmill' &&
          pCenter >= obj.x + 2 &&
          pCenter <= obj.x + (obj.w || 235) - 2 &&
          Math.abs((this.player.y + this.player.h) - obj.y) <= 22
        ) {
          treadmillPush = obj.pushSpeed || -112;
          break;
        }
      }
    }
    this.player.beltPushVx = treadmillPush;

    // 2A & 2B & 3A: Yürüyen kızlar (+ uçan bahşiş), elektrikli ağırlık makinesi, bench press, Emirhan
    for (const obj of this.interactives) {
      if (obj.type === 'kuma_girl') {
        if (obj.gone) continue;
        if (obj.throwAnim > 0) obj.throwAnim = Math.max(0, obj.throwAnim - dt);
        if (obj.repelled) {
          obj.walking = false;
          obj.x += 135 * dt;
          obj.fadeTimer = Math.max(0, (obj.fadeTimer ?? 1) - dt * 1.1);
          if (obj.fadeTimer <= 0) obj.gone = true;
          continue;
        }
        const inRange = Boolean(dayi && dayi.cleared && pCenter > obj.x - 350 && pCenter < obj.x + 200);
        obj.walking = inRange;
        if (inRange) {
          const dir = pCenter < obj.x ? -1 : 1;
          const nextX = obj.x + dir * (obj.speed || 64) * dt;
          obj.x = Math.max((obj.minX || obj.startX - 160) - 40, Math.min((obj.maxX || obj.startX + 80) + 40, nextX));

          // Menzildeyse kavisli uçan bahşiş parası (💵) fırlat!
          obj.throwTimer = (obj.throwTimer ?? 1.2) - dt;
          const horizDist = obj.x - pCenter;
          if (obj.throwTimer <= 0 && horizDist > 82 && horizDist < 340) {
            obj.throwTimer = obj.throwInterval || 1.9;
            obj.throwAnim = 0.35;
            sound.playTipThrow(false);
            this.flyingTips.push({
              x: obj.x - 24,
              y: obj.y - 44,
              vx: -Math.min(220, Math.max(155, horizDist * 0.78)),
              vy: -145,
              rot: 0,
              deflected: false,
              life: 2.6,
            });
          }

          if (Math.abs(pCenter - obj.x) < 34 && Math.abs((this.player.y + this.player.h) - obj.y) < 48) {
            obj.x += 110;
            this.kudurmaMeter = Math.min(100, this.kudurmaMeter + 52);
            if(this.kudurmaMeter<100 && !this.zeldaDm)this.showZeldaDm({sender:'Zelda • WhatsApp',text:'heee baya eğleniyosun sen orda 😂',expression:'saskin',duration:2.1});
            this.triggerShake(4.5, 0.16);
            if (this.kudurmaMeter >= 100) {
              this._triggerZeldaLightning();
            } else {
              sound.playHurt();
              this.player.setExpression('saskin', 1.0, 'sweat');
              this.showBubble('SEVGİLİM VAR! tuşuna bas! 🚫', 1.7);
            }
          }
        }
      } else if (obj.type === 'electric_gym_machine') {
        const period = obj.period || 3.4;
        const t = (this.elapsed + (obj.phase || 0)) % period;
        const prevState = obj.state;
        if (t < period * 0.46) obj.state = 'idle';
        else if (t < period * 0.68) obj.state = 'warn';
        else obj.state = 'active';

        const nearGym = Math.abs(pCenter - (obj.x + (obj.w || 96) / 2)) < 360;
        if (nearGym && obj.state !== prevState) {
          if (obj.state === 'warn') sound.playElectricSpark(false);
          else if (obj.state === 'active') sound.playElectricSpark(true);
        }

        if (obj.state === 'active' && this.player.invincibleTimer <= 0) {
          const sparkBox = { x: obj.x + 8, y: obj.y - 98, w: (obj.w || 96) - 16, h: 96 };
          const pBox = { x: this.player.x + 8, y: this.player.y + 12, w: this.player.w - 16, h: this.player.h - 14 };
          if (aabbOverlap(pBox, sparkBox)) {
            this.spawnBurst(pCenter, this.player.y + 34, '#38bdf8', 14);
            this.spawnBurst(pCenter, this.player.y + 34, '#fef08a', 8);
            this._handleHurt({
              x: obj.x,
              w: obj.w || 96,
              hurtMessage: obj.hurtMessage || 'salonda nereye dokunsam elektrik çarpıyor ya!',
              hurtDuration: 2.1,
            });
          }
        }
      } else if (obj.type === 'gym_bench_npc' && !obj.cleared) {
        // Spor salonu bench press: üstünden atlayıp geçerse otomatik aferin!
        if (pCenter > obj.x + 76) {
          obj.cleared = true;
          this.kudurmaMeter = 0;
          this.score += 50;
          this.showBubble('Görmedim bile, kendin kaldır!', 2.0);
          this.addFloatingText('PAS GEÇTİ! +50', obj.x, obj.y - 86, '#86efac', 16);
          this.timedEvents.push({
            delay: 1.15,
            kind: 'zelda_dm',
            sender: 'Zelda • WhatsApp',
            text: 'aferinn askımm, erkeklere istediğin kadar yardım et!',
            expression: 'mutlu',
            duration: 3.1,
          });
          this._emitHud();
        } else if (Math.abs(pCenter - obj.x) < 58 && this.player.onGround) {
          // Durup beklerse Kudurma Barı hızla yükselir!
          this.kudurmaMeter = Math.min(100, this.kudurmaMeter + 36 * dt);
          if (this.kudurmaMeter >= 100) {
            this.player.x = obj.x - 95;
            this._triggerZeldaLightning();
          }
        }
      } else if (obj.type === 'emirhan_intro' && !obj.triggered) {
        if (pCenter >= obj.x - 140) {
          obj.triggered = true;
          this._openEmirhanConfrontation();
          return;
        }
      }
    }

    // Havadaki uçan bahşiş paralarını (💵) güncelle & Enes'e çarparsa Kudurma Barını artır!
    for (let i = this.flyingTips.length - 1; i >= 0; i--) {
      const tip = this.flyingTips[i];
      tip.x += tip.vx * dt;
      tip.y += tip.vy * dt;
      tip.vy += (tip.deflected ? 480 : 255) * dt;
      tip.rot += (tip.deflected ? 14 : -5.2) * dt;
      tip.life -= dt;

      if (tip.life <= 0 || tip.y > 410) {
        this.flyingTips.splice(i, 1);
        continue;
      }

      if (!tip.deflected) {
        const pRect = { x: this.player.x + 6, y: this.player.y + 10, w: this.player.w - 12, h: this.player.h - 12 };
        if (circleRectOverlap(tip.x, tip.y, 13, pRect)) {
          this.flyingTips.splice(i, 1);
          this.kudurmaMeter = Math.min(100, this.kudurmaMeter + 36);
          this.triggerShake(4.2, 0.14);
          this.spawnBurst(tip.x, tip.y, '#4ade80', 9);
          if (this.kudurmaMeter >= 100) {
            this._triggerZeldaLightning();
          } else {
            sound.playHurt();
            this.player.setExpression('saskin', 0.95, 'sweat');
            this.showBubble('bahşiş istemiyom ya! 🚫', 1.35);
          }
        }
      }
    }

    // 3. Etap: Gece Yarısı Gizlilik (Stealth), Gıcırdayan Parke, Şarj Kablosu & İnteraktif Telefon Kilidi!
    const sz = this.level.stealthZone;
    if (sz && !this.stealthState.completed) {
      if (this.stealthState.caughtCooldown > 0) {
        this.stealthState.caughtCooldown = Math.max(0, this.stealthState.caughtCooldown - dt);
      }
      const inStealth = pCenter >= sz.startX && pCenter <= sz.endX;
      this.stealthState.active = inStealth;
      this.player.sneaking = inStealth;

      if (inStealth) {
        // Yatak odasına girince koridordaki giriş Emirhan'ı gizle
        const introEmir = this.interactives.find((o) => o.type === 'emirhan_intro');
        if (introEmir) introEmir.hidden = true;

        // Adil gizlilik uyku döngüsü (mini-hop yaparken havada haksız yakalanmaması için nefes alan ritim!)
        this.stealthState.timer += dt;
        const prevPhase = this.stealthState.phase;
        if (this.stealthState.phase === 'sleeping' && this.stealthState.timer >= 3.1) {
          this.stealthState.phase = 'warning';
          this.stealthState.timer = 0;
          sound.playStealthAlert(false);
        } else if (this.stealthState.phase === 'warning' && this.stealthState.timer >= 1.15) {
          this.stealthState.phase = 'peeking';
          this.stealthState.timer = 0;
        } else if (this.stealthState.phase === 'peeking' && this.stealthState.timer >= 1.1) {
          this.stealthState.phase = 'sleeping';
          this.stealthState.timer = 0;
        }

        // Gıcırdayan Parke Tahtası ("GICIRT!") & Yerdeki Beyaz Şarj Kablosu ("TAK!") kontrolü
        for (const obj of this.interactives) {
          if (obj.type !== 'creaky_board' && obj.type !== 'charger_cable') continue;
          if (obj.cooldown > 0) obj.cooldown = Math.max(0, obj.cooldown - dt);
          if (obj.triggerAnim > 0) obj.triggerAnim = Math.max(0, obj.triggerAnim - dt);

          const footCenter = this.player.x + this.player.w / 2;
          const onFloor = this.player.onGround && Math.abs((this.player.y + this.player.h) - obj.y) <= 6;
          if (
            onFloor &&
            obj.cooldown <= 0 &&
            this.stealthState.caughtCooldown <= 0 &&
            footCenter >= obj.x + 5 &&
            footCenter <= obj.x + (obj.w || 50) - 5 &&
            Math.abs(this.player.vx) > 12
          ) {
            obj.cooldown = 1.65;
            obj.triggerAnim = 0.45;
            const isCable = obj.type === 'charger_cable';
            sound.playCreakOrTrip(isCable);
            this.addFloatingText(isCable ? 'TAK! 🔌' : 'GICIRT! 🪵', obj.x + (obj.w || 50) / 2, obj.y - 44, '#fef08a', 16);
            this.spawnBurst(obj.x + (obj.w || 50) / 2, obj.y - 4, isCable ? '#e2e8f0' : '#c89b6e', 7);

            if (this.stealthState.phase === 'sleeping') {
              // Uyuyan Emirhan'ı anında huylandır -> sarı uyarıya geçir (oyuncu hemen durmalı!)
              this.stealthState.phase = 'warning';
              this.stealthState.timer = 0.15;
              sound.playStealthAlert(false);
              this.player.setExpression('saskin', 0.9, 'sweat');
            } else {
              // Zaten kıpırdanırken veya bakarken ses çıkarsa direkt uyanır -> gizlilik başına dön!
              sound.playStealthAlert(true);
              this.triggerShake(5.5, 0.22);
              this.stealthState.caughtCooldown = 1.2;
              this.stealthState.phase = 'sleeping';
              this.stealthState.timer = 0;
              this.player.x = sz.resetX;
              this.player.vx = 0;
              this.player.setExpression('saskin', 1.25, 'exclaim');
              this.showBubble(isCable ? 'Kabloya takıldım, uyandı ya! 🔌' : 'Parke gıcırdadı, eyvah! 🤫', 2.2);
              return;
            }
          }
        }

        // Emirhan bakarken hareket edersek uyanır ve gizlilik etabının başına döneriz!
        if (
          prevPhase === 'peeking' &&
          this.stealthState.caughtCooldown <= 0 &&
          (Math.abs(this.player.vx) > 22 || (!this.player.onGround && Math.abs(this.player.vy) > 65))
        ) {
          sound.playStealthAlert(true);
          this.triggerShake(5.5, 0.22);
          this.stealthState.caughtCooldown = 1.1;
          this.stealthState.phase = 'sleeping';
          this.stealthState.timer = 0;
          this.player.x = sz.resetX;
          this.player.vx = 0;
          this.player.setExpression('saskin', 1.25, 'exclaim');
          this.showBubble('Eyvah kıpırdandı! Baştan sessizce yaklaşalım 🤫', 2.4);
          return;
        }

        // Komodindeki telefona ulaşınca İnteraktif Telefon Kilidi Mini-Oyunu açılır (gerçek yanma riskli!)
        if (pCenter >= sz.phoneX - 24 && this.lockMinigame && !this.lockMinigame.active) {
          this.input.reset();
          this.player.vx = 0;
          this.lockMinigame.open(
            () => {
              this.stealthState.completed = true;
              this.stealthState.noteLeft = true;
              this.stealthState.active = false;
              this.player.sneaking = false;
              this.player.x = sz.endX + 24;
              this.player.vx = 0;
              this.player.triggerHappy(1.9, true);
              // 2. Özel Anı Objesi ("Kilitli Ajan Telefonu") yıldız parıltısıyla otomatik toplanır!
              this.collectLockMemory(this.player.x + this.player.w / 2, this.player.y + 12);
              this.showBubble('B planı tamam, sessizce sıvıştık! 🕵️', 2.6);
            },
            () => {
              // 3. yanlış şifre VEYA uyku süresi doldu -> Emirhan uyanır, 1 can (🦭) gider, gizlilik başına dönülür!
              this.stealthState.phase = 'peeking';
              this.stealthState.timer = 0;
              this.stealthState.caughtCooldown = 1.8;
              this.bubble = null;
              this.queuedBubble = null;
              this.npcBubble = {
                text: 'LAN TELEFONUMU MU KARIŞTIRIYON?!',
                x: sz.bedX,
                y: sz.groundY - 104,
                timer: 2.5,
                duration: 2.5,
              };
              this.player.x = sz.resetX;
              this.player.vx = 0;
              this.player.vy = 0;
              this.triggerShake(7.5, 0.28);
              this.lives -= 1;
              sound.playHurt();
              if (this.lives <= 0) {
                this._respawnFromCheckpoint();
              } else {
                this.player.setExpression('saskin', 1.4, 'exclaim');
                this.player.invincibleTimer = 1.2;
                this._emitHud();
              }
            }
          );
        }
      }
    } else if (this.player) {
      this.player.sneaking = false;
    }
  }

  _openEmirhanConfrontation() {
    this.input.reset();
    if (this.player) {
      this.player.vx = 0;
      this.player.facing = 1;
      this.player.setExpression('saskin', 0);
    }
    this.bubble = null;
    this.npcBubble = null;
    this.queuedBubble = null;
    this.emirhanConfrontation = {
      active: true,
      index: 0,
      cooldown: 0.28,
      lines: [
        {
          speaker: 'emirhan',
          text: "oo wp açık kalmış, fotoları çektim ifşan var bende! 'askım sen elraen misin' ahahaha!",
        },
        {
          speaker: 'enes',
          text: 'lan sil şunları, haftaya sünnette seni palyaço yaparım bak!',
        },
      ],
    };
    sound.playUiTap();
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.add('hidden');
  }

  _advanceEmirhanConfrontation() {
    if (!this.emirhanConfrontation || !this.emirhanConfrontation.active) return;
    if (this.emirhanConfrontation.cooldown > 0) return;
    sound.playUiTap();
    this.emirhanConfrontation.index += 1;
    this.emirhanConfrontation.cooldown = 0.22;
    if (this.emirhanConfrontation.index >= this.emirhanConfrontation.lines.length) {
      this.emirhanConfrontation.active = false;
      this.emirhanConfrontation = null;
      if (this.player) this.player.setExpression('normal', 0);
      const touchEl = document.getElementById('touch-controls');
      if (touchEl) touchEl.classList.remove('hidden');
    }
  }

  collectLockMemory(fx, fy) {
    const item = this.collectibles.find((c) => c.type === 'memory' && c.autoOnLockComplete && !c.collected);
    if (!item) return;
    item.collected = true;
    this.starsCollected = Math.min(3, this.starsCollected + 1);
    this.score += 100;
    sound.playStar();
    this.spawnBurst(fx, fy, '#ffd55a', 20);
    this.spawnBurst(fx, fy, '#7dd3fc', 12);
    this.addFloatingText('Kilitli Ajan Telefonu! ⭐', fx, fy - 42, '#fef08a', 17);
    if (this.callbacks.onMemoryCollected) {
      this.callbacks.onMemoryCollected({
        assetKey: item.assetKey || null,
        levelId: this.level ? this.level.id : null,
        icon: item.icon || '📱',
        title: item.title || 'Kilitli Ajan Telefonu',
        note: item.note || '',
      });
    }
    this._emitHud();
  }

  collectSwingMemory(fx, fy) {
    const item = this.collectibles.find((c) => c.type === 'memory' && c.autoOnSwing && !c.collected);
    if (!item) return;
    item.collected = true;
    this.starsCollected = Math.min(3, this.starsCollected + 1);
    this.score += 100;
    sound.playStar();
    this.spawnBurst(fx, fy, '#ffd55a', 22);
    this.spawnBurst(fx, fy, '#ffffff', 12);
    this.addFloatingText('Ahşap Salıncak! ⭐', fx, fy - 42, '#fef08a', 17);
    if (this.callbacks.onMemoryCollected) {
      this.callbacks.onMemoryCollected({
        assetKey: item.assetKey || null,
        levelId: this.level ? this.level.id : null,
        icon: item.icon || '⭐',
        title: item.title || 'Özel Anı',
        note: item.note || '',
      });
    }
    this._emitHud();
  }

  // =========================================================
  // 6. BÖLÜM ÖZEL MEKANİKLER ("Düzce'ye Dönüş & 6. Ay")
  // =========================================================
  _updateLevel6Mechanics(dt) {
    if (!this.level || this.level.id !== 6 || !this.player) return;

    const pCenter = this.player.x + this.player.w / 2;
    const footY = this.player.y + this.player.h;

    if(pCenter >= 5380 && !this.dateShown && !this.enesDm && this.rainMessageWait <= 0) {
      this.dateShown = true;
      this.autumnDate = 2.4;
    }

    // 1. Kız Yurdu (Saat 22:30): Pencere ışığı "ÇAT!" diye kapanır!
    if (!this.dormLightOff && this.dormLightTimer > 0) {
      this.dormLightTimer -= dt;
      if (this.dormLightTimer <= 0) {
        this.dormLightOff = true;
        sound.playLightSnap();
        this.player.setExpression('saskin', 1.45, 'exclaim');
        this.addFloatingText('ÇAT! 💡', 142, 232, '#fde047', 16);
      }
    }

    // 2. Ayakkabı rengi geçişi: 1-2-4. etapta beyaz (#f8fafc), 3. etap yağmurda KIRMIZI (#dc2626)!
    const rsz = this.level.redShoeZone;
    if (rsz) {
      const inRedShoes = pCenter >= rsz.startX && pCenter <= rsz.endX;
      this.player.shoeColorOverride = inRedShoes ? rsz.color : (this.level.defaultShoeColor || '#f8fafc');
    }

    // 3. "YOL GÖSTER! 👉" mobil aksiyon tuşu yönetimi (1. Etap sonbahar kampüsü)
    const gz = this.level.guideZone;
    const nearStudent = obj => obj.type === 'freshman_student' && !obj.guided && !obj.gone &&
      Math.abs(pCenter-obj.x) < 205 && Math.abs(footY-obj.y) < 46;
    const inGuideZone = Boolean(this.interactives.some(nearStudent) && gz && pCenter >= gz.startX && pCenter <= gz.endX && !this.levelFinished);
    if (this.actionBtnEl) {
      this.actionBtnEl.classList.toggle('hidden', !inGuideZone);
      if (inGuideZone) {
        const lbl = this.actionBtnEl.querySelector('.touch-action-label');
        if (lbl) lbl.textContent = 'YOL GÖSTER! 👉';
        this.actionBtnEl.setAttribute('aria-label','Yol göster');
      }
    }

    // Islak kaldırımda koşarken ayak hizasında küçük su damlaları
    if (this.player.groundPlatform?.style === 'wet_boulevard' && Math.abs(this.player.vx)>95 &&
        Math.floor(this.elapsed*9)!==Math.floor((this.elapsed-dt)*9)) {
      this.spawnSurfaceParticles(pCenter,footY,'wet_boulevard',2,false);
    }

    // 3B. Islak üst katman platformları (balkon/tabela) basınca hafif aşağı esneyip harekete zorlar!
    if (this.player.onGround && this.player.groundPlatform && this.player.groundPlatform.wetFlex) {
      const gp = this.player.groundPlatform;
      gp.bounceOffset = Math.min(7.5, (gp.bounceOffset || 0) + dt * 26);
    }

    // 3C. 3. Etap Karşıdan Esen Gerçek Rüzgar Fiziği (7.6s döngü: 4.4s sakin -> 1.2s uyarı -> 2.0s esinti!)
    const wz = this.level.windZone;
    const inWindZone = Boolean(wz && pCenter >= wz.startX && pCenter <= wz.endX && !this.levelFinished);
    let windPhase = 'calm';
    let sheltered = false;
    if (inWindZone) {
      const cycle = this.elapsed % 7.6;
      if (cycle < 4.4) windPhase = 'calm';
      else if (cycle < 5.6) windPhase = 'warn';
      else windPhase = 'blowing';

      if (windPhase === 'blowing' && this.windState.phase !== 'blowing') {
        sound.playWindGust();
      }
      if (wz.shelters && footY >= 340) {
        sheltered = wz.shelters.some((s) => pCenter >= s.startX && pCenter <= s.endX);
      }
    }
    this.windState = { inZone: inWindZone, phase: windPhase, sheltered };

    // Yatay dış etki toplamı (yön gösterme hız bonusu, 1. sınıf çarpma yavaşlaması, 3. etap rüzgar itmesi!)
    let pushVx = 0;
    this.player.campusBag = pCenter < 2220;
    this.player.guideWave = this.guideSpeedTimer > .8;
    this.player.slipping = this.leafSlipCooldown > .6;
    if (this.guideSpeedTimer > 0 && this.player.facing > 0) pushVx += 55;
    if (this.freshmanSlowTimer > 0 && Math.abs(this.player.vx) > 20) {
      pushVx -= Math.sign(this.player.vx) * 95;
    }
    if (inWindZone && windPhase === 'blowing' && !sheltered) {
      pushVx -= 96;
    }
    this.player.beltPushVx = pushVx;

    const actionPressed = this.input.consumeActionPressed();
    if (inGuideZone && actionPressed) {
      this.repelWave = { x: pCenter, y: this.player.y + 36, timer: 0.34, duration: 0.34 };
      let guidedAny = false;
      for (const obj of this.interactives) {
        if (nearStudent(obj)) {
          obj.guided = true;
          obj.fadeTimer = 1.4;
          guidedAny = true;
          this.guideSpeedTimer = 1.45;
          this.freshmanSlowTimer = 0;
          this.score += 35;
          sound.playGuideCheer();
          this.player.triggerHappy(1.6, true);
          this.spawnBurst(obj.x, obj.y - 44, '#fde047', 12);
          this.spawnBurst(obj.x, obj.y - 44, '#5eead4', 8);
          this.addFloatingText('YOL GÖSTERDİ! 👉 +35', obj.x, obj.y - 118, '#fde047', 15);
          // Önce 1. sınıf öğrencisinin teşekkür balonu okunsun, ardından Zelda'nın cevabı çakışmadan gelsin!
          this.bubble = null;
          this.queuedBubble = {
            text: obj.zeldaReply || 'heee aynen bayan çok bilir kişi olduk başlarına!',
            duration: 2.35,
            delay: 1.15,
          };
          this._emitHud();
        }
      }
      if (!guidedAny) {
        sound.playUiTap();
        this.showBubble('Şu taraftan gidiliyor gençler! 👉', 1.25);
      }
    }

    // 4. Etkileşimli kampüs, Biscuit ve 15 Ekim yağmur engelleri
    for (const obj of this.interactives) {
      if (obj.type === 'slippery_leaves') {
        // Yemekhane merdivenlerinde kaygan sonbahar yaprakları!
        if (
          this.player.onGround &&
          this.leafSlipCooldown <= 0 &&
          pCenter >= obj.x &&
          pCenter <= obj.x + (obj.w || 84) &&
          Math.abs(footY - obj.y) <= 8 &&
          Math.abs(this.player.vx) > 26
        ) {
          this.leafSlipCooldown = 1.05;
          this.player.vx = this.player.facing * 315;
          sound.playLeafSlip();
          this.player.setExpression('saskin', 0.9, 'sweat');
          for (let k = 0; k < 6; k++) {
            this.particles.push({
              x: pCenter + (Math.random() - 0.5) * 26,
              y: footY - 4,
              vx: -this.player.facing * (45 + Math.random() * 85),
              vy: -65 - Math.random() * 55,
              size: 3.4 + Math.random() * 1.6,
              color: k % 2 === 0 ? '#f59e0b' : '#dc2626',
              leaf: true,
              rot: Math.random() * Math.PI * 2,
              vRot: (Math.random() - 0.5) * 11,
              life: 0.55 + Math.random() * 0.25,
              maxLife: 0.8,
            });
          }
          if (!this.leafSlipTipShown) {
            this.leafSlipTipShown = true;
            this.showBubble('ay bugün uçuyordum yemekhaneye inerken, az kalsın gidiyoduk!', 2.5);
          }
        }
      } else if (obj.type === 'freshman_student') {
        if (obj.gone) continue;
        if (obj.bumpCooldown > 0) obj.bumpCooldown = Math.max(0, obj.bumpCooldown - dt);
        if (!obj.guided) {
          // Zelda alt yolda yaklaşınca 1. sınıf öğrencisi küçük adımlarla ona doğru seğirir!
          const distX = obj.x - pCenter;
          const onLowerRow = Math.abs(footY - obj.y) < 42;
          obj.walking = false;
          if (onLowerRow && distX > 26 && distX < 240) {
            const minLim = obj.minX ?? (obj.startX - 110);
            obj.walking = obj.x > minLim;
            obj.x = Math.max(minLim, obj.x - 54 * dt);
          }
          // YOL GÖSTER! 👉 basılmadan çarpılırsa can yakmadan tatlı bir tempo yavaşlaması & "bi dur ya!" tepkisi!
          if (onLowerRow && Math.abs(pCenter - obj.x) < 28 && (obj.bumpCooldown || 0) <= 0) {
            obj.bumpCooldown = 2.0;
            this.freshmanSlowTimer = 1.15;
            this.player.vx *= 0.25;
            this.player.setExpression('saskin', 0.9, 'sweat');
            sound.playUiTap();
            this.showBubble('bi dur ya!', 1.45);
          }
        } else {
          obj.x += 165 * dt;
          obj.fadeTimer = Math.max(0, (obj.fadeTimer ?? 1) - dt * 0.95);
          if (obj.fadeTimer <= 0) obj.gone = true;
        }
      } else if (obj.type === 'fake_irem_npc') {
        if (!obj.triggered && pCenter >= obj.x - 74 && pCenter <= obj.x + 86) {
          obj.triggered = true;
          obj.phase = 'done';
          this.iremTime = 5.1;
          this.canvas.parentElement.classList.add('october-focus');
          this.bubble = this.queuedBubble = null;
          this.input.reset();
          this.player.vx = 0;
          this.actionBtnEl?.classList.add('hidden');
          return;
        }
      } else if (obj.type === 'beci_okey_table' && !obj.triggered && !obj.completed) {
        if (pCenter >= obj.x - 96) {
          obj.triggered = true;
          this._openBeciIntro(obj);
          return;
        }
      } else if (obj.type === 'deep_puddle') {
        // 3. Etap: Kırmızı ayakkabıyı ıslatan derin yağmur suyu göllenmesi!
        if (
          this.player.onGround &&
          this.player.invincibleTimer <= 0 &&
          pCenter >= obj.x + 10 &&
          pCenter <= obj.x + (obj.w || 145) - 10 &&
          Math.abs(footY - obj.y) <= 8
        ) {
          sound.playSplash();
          this.spawnBurst(pCenter, footY - 4, '#38bdf8', 14);
          this.spawnBurst(pCenter, footY - 4, '#e0f2fe', 8);
          this._handleHurt({
            x: obj.x,
            w: obj.w || 145,
            hurtMessage: obj.hurtMessage || 'off kırmızı ayakkabılarım mahvoldu, göl oldu ayaklarım!',
            hurtDuration: 2.35,
          });
        }
      }
    }
  }

  _openBeciIntro(tableObj) {
    this.input.reset();
    if (this.player) {
      this.player.vx = 0;
      this.player.vy = 0;
      this.player.facing = 1;
      this.player.setExpression('mutlu', 0);
    }
    this.bubble = null;
    this.npcBubble = null;
    this.queuedBubble = null;
    this.zeldaDm = null;
    this.enesDm = null;
    if (this.actionBtnEl) this.actionBtnEl.classList.add('hidden');
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.add('hidden');

    this.canvas.parentElement.classList.add('october-focus');
    this.beciIntro = {
      active: true,
      tableObj,
      index: 0,
      cooldown: 0.28,
      lines: [
        {
          speaker: 'zelda',
          expression: 'mutlu',
          text: 'okey oynarken bi tur seninle bi tur duyguyla eş olcam, duygu öyle istedi 😝',
        },
        {
          speaker: 'enes',
          expression: 'normal',
          text: 'askımm ilk defa 101 oynuycam, karşımda sen varken nasıl odaklanıcam ya',
        },
        {
          speaker: 'salih',
          text: 'rahat ol kanka hallederiz... dimi?',
        },
      ],
    };
    sound.playUiTap();
  }

  _advanceBeciIntro() {
    if (!this.beciIntro || !this.beciIntro.active) return;
    if (this.beciIntro.cooldown > 0) return;
    sound.playUiTap();
    this.beciIntro.index += 1;
    this.beciIntro.cooldown = 0.22;

    if (this.beciIntro.index >= this.beciIntro.lines.length) {
      const tableObj = this.beciIntro.tableObj;
      this.beciIntro.active = false;
      this.beciIntro = null;

      this.canvas.parentElement.classList.remove('october-focus');
      this.okeyMinigame.open(
        () => {
          // 101 Okey başarıyla bitti -> 1. Özel Anı Objesi ("101 Okey Istakası") otomatik toplanır!
          if (tableObj) tableObj.completed = true;
          if (this.player && tableObj) {
            this.player.x = tableObj.x + 82;
            this.player.vx = 0;
            this.player.triggerHappy(1.9, true);
          }
          const touchEl = document.getElementById('touch-controls');
          if (touchEl) touchEl.classList.remove('hidden');
          const fx = this.player ? this.player.x + this.player.w / 2 : 2860;
          const fy = this.player ? this.player.y + 12 : 312;
          this.collectOkeyMemory(fx, fy);
          this.showBubble("101'i de öğrettik, yola devam! 🎲", 2.4);
        },
        () => {
          // Tur süresi bitti veya 2 yanlış taş -> 1 yıldız can gider!
          this.lives -= 1;
          this.triggerShake(5.5, 0.2);
          if (this.lives <= 0) {
            this.okeyMinigame.close();
            if (tableObj) tableObj.triggered = false;
            const touchEl = document.getElementById('touch-controls');
            if (touchEl) touchEl.classList.remove('hidden');
            this._respawnFromCheckpoint();
          } else {
            this._emitHud();
          }
        }
      );
    }
  }

  collectOkeyMemory(fx, fy) {
    const item = this.collectibles.find((c) => c.type === 'memory' && c.autoOnOkeyComplete && !c.collected);
    if (!item) return;
    item.collected = true;
    this.starsCollected = Math.min(3, this.starsCollected + 1);
    this.score += 100;
    sound.playStar();
    this.spawnBurst(fx, fy, '#ffd55a', 20);
    this.spawnBurst(fx, fy, '#86efac', 12);
    this.addFloatingText('101 Okey Istakası! ⭐', fx, fy - 42, '#fef08a', 17);
    if (this.callbacks.onMemoryCollected) {
      this.callbacks.onMemoryCollected({
        assetKey: item.assetKey || null,
        levelId: this.level ? this.level.id : null,
        icon: item.icon || '🎲',
        title: item.title || '101 Okey Istakası',
        note: item.note || '',
      });
    }
    this._emitHud();
  }

  collectFinalMemory(key, fx, fy) {
    const item = this.collectibles.find((c) => c.type === 'memory' && c.assetKey === key && !c.collected);
    if (!item) return;
    item.collected = true;
    this.starsCollected = Math.min(3, this.starsCollected + 1);
    this.score += 100;
    sound.playStar();
    this.spawnBurst(fx, fy, '#f9a8d4', 22);
    this.spawnBurst(fx, fy, '#ffd55a', 14);
    // Yakın planda nesnenin kendisi gösterilir.
    if (this.callbacks.onMemoryCollected) {
      this.callbacks.onMemoryCollected({
        assetKey: item.assetKey || null,
        levelId: this.level ? this.level.id : null,
        icon: item.icon || '💐',
        title: item.title || 'Pembe Kağıtlı Kasımpatı Buketi',
        note: item.note || '',
      });
    }
    this._emitHud();
  }

  _triggerZeldaLightning() {
    const pCenter = this.player.x + this.player.w / 2;
    this.kudurmaMeter = 28;
    sound.playLightningZap();
    this.lightningStrike = { x: pCenter, y: this.player.y + 24, timer: 0.45, duration: 0.45 };
    this.triggerShake(8, 0.26);
    this.spawnBurst(pCenter, this.player.y + 20, '#fef08a', 16);
    this.showZeldaDm({
      sender: 'Zelda • ŞİMŞEK ⚡',
      text: "bi daha DJ'lik yasak, çarşafla git!",
      expression: 'saskin',
      duration: 3.1,
    });
    this._handleHurt({ x: pCenter, w: 20, hurtMessage: 'tamam askımm sakin! ⚡' });
  }

  _handleHurt(hazard) {
    this.lives -= 1;
    sound.playHurt();
    this.triggerShake(5.5, 0.18);
    this.spawnBurst(this.player.x + this.player.w / 2, this.player.y + 34, '#ff6b6b', 12);

    if (this.lives <= 0) {
      this._respawnFromCheckpoint();
      return;
    }

    const knockDir = this.player.x + this.player.w / 2 < hazard.x + hazard.w / 2 ? -1 : 1;
    this.player.triggerHurt(knockDir);
    const lines = this.level?.hurtLines || DEFAULT_HURT_LINES;
    const line = hazard.hurtMessage || lines[Math.floor(Math.random() * lines.length)];
    this.showBubble(line, hazard.hurtDuration || 2.4);
    this._emitHud();
  }

  _respawnFromCheckpoint() {
    this.lives = this.maxLives;
    if (this.birthday) this.birthday.mudTime = 0;
    this.zeldaDm = null;
    this.enesDm = null;
    this.kudurmaMeter = 0;
    this.flyingTips = [];
    this.lastGroundPlatform = null;
    for (const p of this.platforms) {
      if (p.crumble) {
        p.crumbleState = 'solid';
        p.crumbleTimer = 0;
        p.respawnTimer = 0;
      }
    }
    if (this.heldBalloon) {
      this.heldBalloon.held = false;
      this.heldBalloon = null;
    }
    this.player.vehicle = null;
    this.player.kayakTilt = 0;
    this.player.accessory = this.level?.characterAccessory || null;
    if (this.level?.redShoeZone) {
      const rsz = this.level.redShoeZone;
      const inRed = this.spawnPoint.x >= rsz.startX && this.spawnPoint.x <= rsz.endX;
      this.player.shoeColorOverride = inRed ? rsz.color : (this.level.defaultShoeColor || null);
    } else {
      this.player.shoeColorOverride = this.level?.defaultShoeColor || null;
    }
    this.player.respawnAt(this.spawnPoint.x, this.spawnPoint.y);
    // 6. Bölüm: Biscuit 101 masasından önce doğulduysa masayı tekrar hazır tut
    for (const obj of this.interactives) {
      if (obj.type === 'beci_okey_table' && !obj.completed && this.spawnPoint.x < obj.x - 40) {
        obj.triggered = false;
      }
    }
    // 4. Bölüm: başa dönerse bisikleti tekrar alınabilir yap
    if (this.level.kayakZone) {
      this.player.boardingTime = 0;
      this.player.accessory = this.spawnPoint.x >= this.level.sunglassesEndX ? null : this.level.characterAccessory;
      const dock = this.interactives.find(obj => obj.type === 'kayak_dock');
      if (dock) dock.activated = this.spawnPoint.x > this.level.kayakZone.endX;
    }
    if (this.spawnPoint.x < 600) {
      for (const obj of this.interactives) {
        if (obj.type === 'bike_pickup') obj.activated = false;
      }
    }
    this.camera.y = 0;
    this.camera.snapTo(this.player.x, this.visibleViewW, this.level.width);

    // Eğer doğulan checkpoint sigortadan önceyse sigortayı tekrar hazır hale getir ve ışığı aç
    for (const obj of this.interactives) {
      if (obj.type === 'power_switch' && this.spawnPoint.x < obj.x - 20) obj.activated = false;
      if (obj.type === 'breaker' && this.spawnPoint.x < obj.x - 20) {
        obj.triggered = false;
        this.blackoutActive = false;
      }
    }
    // Eğer şalterden önce ama sigortadan sonra doğduysak karanlık modu aktif tut
    const breaker = this.interactives.find((o) => o.type === 'breaker');
    const powerSwitch = this.interactives.find((o) => o.type === 'power_switch');
    if (breaker && breaker.triggered && (!powerSwitch || !powerSwitch.activated)) {
      if (this.spawnPoint.x >= breaker.x - 20) {
        this.blackoutActive = true;
      }
    }

    sound.playRespawn();
    this.spawnBurst(this.player.x + this.player.w / 2, this.player.y + 34, '#7ec8f2', 12);
    const lines = this.level?.respawnLines || DEFAULT_RESPAWN_LINES;
    const msg = lines[Math.floor(Math.random() * lines.length)];
    this.showBubble(msg, 2.6);
    this._emitHud();
  }

  _emitHud() {
    if (this.callbacks.onHudUpdate) {
      this.callbacks.onHudUpdate({
        lives: this.lives,
        maxLives: this.maxLives,
        stars: this.starsCollected,
        score: this.score,
        levelName: this.level ? this.level.title : '',
        charId: this.player ? this.player.charId : 'zelda',
        allowCharacterSwitch: Boolean(this.level && this.level.allowCharacterSwitch),
      });
    }
  }

  render() {
    const ctx = this.ctx;
    const scaleX = this.canvas.width / this.viewW;
    const scaleY = this.canvas.height / this.viewH;
    if (this.chapter) {
      ctx.save();
      ctx.scale(scaleX,scaleY);
      this.chapter.render(ctx);
      ctx.restore();
      return;
    }

    const playerCenterX = this.player ? this.player.x + this.player.w / 2 : this.camera.x + this.viewW / 2;
    const atmo = sampleAtmosphere(this.level, playerCenterX);
    const effectiveDarkness = Math.max(atmo.darkness || 0, this.blackoutAmount * (this.birthday ? 0.76 : 0.94));

    // Hafif ekran titremesi ofseti
    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeTimer > 0 && this.shakeIntensity > 0) {
      const ratio = this.shakeTimer / Math.max(0.01, this.shakeDuration);
      const amp = this.shakeIntensity * ratio;
      shakeX = (Math.random() - 0.5) * 2 * amp;
      shakeY = (Math.random() - 0.5) * 2 * amp;
    }

    ctx.save();
    ctx.scale(scaleX, scaleY);
    ctx.translate(shakeX, shakeY);

    if (this.iremTime > 0 || this.beciIntro?.active || this.waffleFinale?.isActive) {
      if (this.iremTime > 0) drawIremMoment(ctx,this.viewW,5.1-this.iremTime);
      else if (this.beciIntro?.active) {
        drawBiscuit(ctx,this.viewW,this.elapsed,this.beciIntro.index);
        drawBeciIntroCard(ctx,this.viewW,this.viewH,this.beciIntro);
      } else this.waffleFinale.renderOverlay(ctx,this.viewW,this.viewH);
      ctx.restore();
      return;
    }

    // Aktif paralel otobüs yarışı sahnesi!
    if (this.busRace && this.busRace.isActive) {
      this.busRace.render(ctx, this.viewW, this.viewH, this.elapsed, this.player);
      ctx.save();
      ctx.translate(-Math.round(this.camera.x), 0);
      drawFloatingTexts(ctx, this.floatingTexts);
      ctx.restore();
      ctx.restore();
      return;
    }

    if(this.swingFinale?.isActive && this.swingFinale.phase!=='walk'){
      this.swingFinale.renderOverlay(ctx,this.viewW,this.viewH,this.elapsed);
      ctx.restore();
      return;
    }
    if (this.phoneFinale?.isActive && this.phoneFinale.phase !== 'walk_to_seat') {
      this.phoneFinale.drawCoast(ctx, this.viewW, this.viewH, this.elapsed);
      ctx.restore();
      return;
    }
    if (this.june?.active) {
      this.june.draw(ctx,this.viewW);
      ctx.restore();
      return;
    }
    if (this.birthday?.phase && this.birthday.phase !== 'messages') {
      this.birthday.draw(ctx, this.viewW, this.elapsed);
      ctx.restore();
      return;
    }
    const cafe = this.mackbearCutscene;
    if (cafe?.phase === 'return' && cafe.timer >= 0.35) {
      cafe.renderOverlay(ctx, this.viewW, this.viewH);
      ctx.restore();
      return;
    }
    ctx.save();
    let activeZoom = 1;
    let camLiftY = 0;
    const zoomPivotY = 420;
    if (cafe?.isActive) {
      const baseZ = this.worldZoom > 1 ? 1.24 : 1;
      const zoom = baseZ + 0.08 * Math.min(1, cafe.sceneTime / 0.85);
      const cafePivotY = this.worldZoom > 1 ? 355 : 274;
      ctx.translate(this.viewW * 0.5 * (1 - zoom), cafePivotY * (1 - zoom));
      ctx.scale(zoom, zoom);
    } else if (this.worldZoom > 1) {
      activeZoom = this.worldZoom;
      camLiftY = this.camera.y || 0;
      ctx.translate(0, zoomPivotY * (1 - activeZoom) + camLiftY * activeZoom);
      ctx.scale(activeZoom, activeZoom);
    }
    if (this.birthday) drawMayWorld(ctx, this, atmo);
    else drawBackground(ctx, this.viewW, this.viewH, this.camera.x, this.elapsed, atmo);
    if (this.level?.kayakZone) {
      coast(ctx, this, atmo);
      drawKayakTurquoiseSea(ctx, this.viewW, this.viewH, this.camera.x, this.elapsed, this.level.kayakZone, 1);
    }

    // 2. Dünya objeleri
    ctx.save();
    ctx.translate(-Math.round(this.camera.x), 0);

    const camX = this.camera.x;
    const viewW = this.viewW;
    const zeldaAtOkey = Boolean(
      (this.beciIntro && this.beciIntro.active) || (this.okeyMinigame && this.okeyMinigame.active)
    );
    drawWorldLandmarks(ctx, this.level?.landmarks, this.elapsed, playerCenterX, camX, viewW, {
      stealthState: this.stealthState,
      swingOccupied: Boolean(this.swingFinale && this.swingFinale.isActive && this.swingFinale.phase !== 'walk'),
      dormLightOff: this.dormLightOff,
      zeldaAtOkey,
    });
    if (this.level.kayakZone) waterLife(ctx, this);
    if (this.june) festivalWorld(ctx,this);
    if (this.level.id===5) augustWorld(ctx,this);
    drawWorldProps(ctx, this.level?.props, this.elapsed, this.blackoutActive, camX, viewW);

    const drawPlats = this.busRace && this.busRace.getWorldBusPlatform()
      ? [...this.platforms, this.busRace.getWorldBusPlatform()]
      : this.platforms;
    drawPlatforms(ctx, drawPlats, atmo, this.elapsed, camX, viewW);
    if (this.level.id===6) {
      const bridge=this.level.landmarks.find(l=>l.type==='park_bridge_arch');
      if(bridge && bridge.x<camX+viewW && bridge.x+bridge.w>camX)
        bridgeWater(ctx,bridge.x,bridge.y,bridge.w,this.elapsed);
    }

    if (this.busRace && this.busRace.isWaiting) {
      const bp = this.busRace.getWorldBusPlatform();
      const cx = bp.x + bp.w / 2;
      const bounce = Math.sin(this.elapsed * 5) * 4;
      const pillY = bp.y - 44 + bounce;
      ctx.save();
      ctx.font = '900 12px "Nunito", "Segoe UI", sans-serif';
      const label = 'TAVANA ATLA • YARIŞ BAŞLASIN!';
      const pw = ctx.measureText(label).width + 24;
      const ph = 24;

      // Şık okunaklı kapsül etiket (bozuk karakter olmadan)
      ctx.fillStyle = 'rgba(30, 41, 82, 0.92)';
      ctx.strokeStyle = '#ffd55a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cx - pw / 2, pillY, pw, ph, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fff5c0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, pillY + ph / 2 + 0.5);

      // Temiz Canvas çizimi altın aşağı yön oku
      const tipY = pillY + ph + 11;
      ctx.fillStyle = '#ffd55a';
      ctx.strokeStyle = '#1e2952';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 8, pillY + ph + 2);
      ctx.lineTo(cx + 8, pillY + ph + 2);
      ctx.lineTo(cx, tipY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    drawMudPuddles(ctx, this.mudPuddles, this.elapsed, camX, viewW);
    drawInteractives(ctx, this.interactives, this.elapsed, camX, viewW, {
      suppressDayiBubble: Boolean(this.bubble),
    });
    drawCheckpoints(ctx, this.checkpoints, this.elapsed, camX, viewW);
    if (this.level.kayakZone) {
      ctx.save();
      ctx.fillStyle='#9f553f';
      for (const step of this.sandSteps) {
        ctx.globalAlpha=Math.max(0,.54-.27*(this.elapsed-step.time));
        ctx.beginPath();
        ctx.ellipse(step.x,375,6,2,step.dir*.14,0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    }
    if (this.birthday) drawMayDetails(ctx, this);
    drawBirthdayFinale(ctx, this.level?.finale, this.elapsed, this.levelFinished, playerCenterX, this.player.displayScale);
    drawCollectibles(ctx, this.collectibles, this.elapsed, camX, viewW);
    drawHazards(ctx, this.hazards, this.elapsed, camX, viewW);
    const hideStandingPlayerForPhone =
      this.phoneFinale && this.phoneFinale.isActive && this.phoneFinale.phase !== 'walk_to_seat';
    const hideStandingPlayerForSwing =
      this.swingFinale && this.swingFinale.isActive && this.swingFinale.phase !== 'walk';
    if (
      this.player &&
      !hideStandingPlayerForPhone &&
      !hideStandingPlayerForSwing &&
      !zeldaAtOkey
    ) {
      const rim = this.player.vehicle === 'kayak' ? '#91fff2' :
        atmo.rainAlpha > .25 || atmo.rainyCityAlpha > .25 ? '#9adfff' :
        atmo.starsAlpha > .3 || atmo.moonYakamozAlpha > .35 ? '#b7caff' :
        atmo.warmGlow > .23 ? '#ffd19a' : '#ffffffa6';
      this.player.draw(ctx, this.elapsed, rim);
      if (this.bagSnag) {
        const { x, y, left } = this.bagSnag;
        const px = this.player.x + this.player.w / 2;
        const py = this.player.y + 40;
        const pull = Math.min(1, left * 3);
        const bx = px + (x - px) * pull;
        const by = py + (y - py) * pull + 9 * Math.sin(pull * Math.PI);
        ctx.save();
        ctx.strokeStyle = '#593729';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, py - 9);
        ctx.quadraticCurveTo(bx, by - 18, bx, by);
        ctx.stroke();
        ctx.fillStyle = '#ba7847';
        ctx.beginPath();
        ctx.roundRect(bx - 10, by - 4, 20, 16, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fff0b4';
        ctx.fillRect(bx - 2, by + 1, 4, 4);
        ctx.restore();
      }
    }
    if (this.mackbearCutscene && this.mackbearCutscene.isActive) {
      this.mackbearCutscene.renderWorld(ctx, this.elapsed);
    }
    if (this.phoneFinale && this.phoneFinale.isActive) {
      this.phoneFinale.renderWorld(ctx, this.elapsed);
    }


    if (this.repelWave) {
      drawRepelWaveEffect(ctx, this.repelWave);
    }
    if (this.flyingTips.length > 0) {
      drawFlyingTips(ctx, this.flyingTips, this.elapsed);
    }
    if (this.lightningStrike) {
      drawZeldaLightningStrike(ctx, this.lightningStrike);
    }
    drawParticles(ctx, this.particles);

    ctx.restore();

    // 3. Rüzgarsız sakin yağmur (ve 6. Bölüm 15 Ekim eğik sağanağı) + zemin/platform sıçramaları + uçuşan sonbahar yaprakları
    drawRain(
      ctx,
      this.viewW,
      this.viewH,
      this.elapsed,
      atmo.rainAlpha,
      this.camera.x,
      this.platforms,
      (atmo.rainyCityAlpha || 0) > 0.35
    );
    if ((atmo.autumnLeavesAlpha || 0) > 0.01) {
      drawFloatingAutumnLeaves(
        ctx,
        this.viewW,
        this.viewH,
        this.camera.x,
        this.elapsed,
        atmo.autumnLeavesAlpha,
        (atmo.rainyCityAlpha || 0) > 0.4
      );
    }

    // 4. Organik titreşen, adil genişlikte mum ışığı halesi
    if (this.player && effectiveDarkness > 0.02) {
      const lightScreenX = this.player.x + this.player.w / 2 - this.camera.x;
      const lightScreenY = this.player.y + this.player.h * 0.42;
      drawCandlelightOverlay(
        ctx,
        this.viewW,
        this.viewH,
        lightScreenX,
        lightScreenY,
        this.player.facing,
        this.elapsed,
        effectiveDarkness
      );
    }

    // 4B. 5. Bölüm gece gizlilik etabında sinematik karanlık vinyet (balon ve bannerların ALTINDA!)
    if (this.stealthState.active && !this.stealthState.completed) {
      drawStealthVignette(ctx, this.viewW / activeZoom, this.viewH, this.stealthState.phase, this.elapsed);
    }

    // 5. Floating efekt yazıları (CIZZT!, Splat! +25, Boing!, TIK!) karanlığın üstünde net okunur
    ctx.save();
    ctx.translate(-Math.round(this.camera.x), 0);
    drawFloatingTexts(ctx, this.floatingTexts);
    ctx.restore();

    // 6. Konuşma baloncukları (üstteki mesaj / Kudurma barı / gizlilik uyarısıyla ASLA çakışmaz!)
    const inKumaHud = Boolean(
      this.level?.kumaZone &&
        playerCenterX >= this.level.kumaZone.startX &&
        playerCenterX <= this.level.kumaZone.endX &&
        !this.levelFinished
    );
    const windBannerActive = Boolean(this.windState && this.windState.inZone && this.windState.phase !== 'calm');
    const augustTop = this.level.id===5 ? Math.max(80, Math.ceil(54*this.viewH/Math.max(1,this.canvas.clientHeight))) : 0;
    const minBubbleTopY = this.level.id===5 && (this.zeldaDm || inKumaHud || this.stealthState.active) ? augustTop+64 :
      this.zeldaDm || this.enesDm || inKumaHud || this.stealthState.active || windBannerActive ? 132 : 60;
    const bubbleViewW = activeZoom > 1 ? this.viewW / activeZoom : this.viewW;
    const bubbleMinTopY = activeZoom > 1
      ? Math.ceil((minBubbleTopY - zoomPivotY * (1 - activeZoom)) / activeZoom - camLiftY)
      : minBubbleTopY;
    if (this.npcBubble) {
      ctx.save();
      ctx.translate(-Math.round(this.camera.x), 0);
      drawSpeechBubble(ctx, this.npcBubble, this.npcBubble.x, this.npcBubble.y, this.camera.x, bubbleViewW, 'default', bubbleMinTopY);
      ctx.restore();
    }
    if (this.player && this.bubble && (!(this.birthday || this.june || this.phoneFinale) || this.player.y >= 125)) {
      ctx.save();
      ctx.translate(-Math.round(this.camera.x), 0);
      drawSpeechBubble(
        ctx,
        this.bubble,
        this.player.x + this.player.w / 2,
        this.player.y - 28 - 106*(this.player.displayScale-1),
        this.camera.x,
        bubbleViewW,
        'default',
        bubbleMinTopY
      );
      ctx.restore();
    }
    ctx.restore(); // Mackbear / mobil yakınlaştırması HUD'a uygulanmaz.
    // 7. 1. Bölüm özel ekran üstü efektleri (Kamera flaşı, Zelda DM/Story kartı, Ortak Yön / 80 Bin Adım sayacı)
    if (this.cameraFlashAlpha > 0.01) {
      drawCameraFlash(ctx, this.viewW, this.viewH, this.cameraFlashAlpha,
        this.level.id === 1 ? (playerCenterX - this.camera.x) * activeZoom : undefined);
    }
    if (this.mackbearCutscene && this.mackbearCutscene.isActive) {
      this.mackbearCutscene.renderOverlay(ctx, this.viewW, this.viewH);
    } else if (this.phoneFinale && this.phoneFinale.isActive) {
      this.phoneFinale.renderOverlay(ctx, this.viewW, this.viewH, this.elapsed);

    } else if (this.level && this.level.id === 1 && !this.levelFinished) {
      drawLevel1CornerPill(ctx, playerCenterX, this.commonTraitsFound, this.commonTraitsTotal,
        this.istanbulProgress, this.elapsed, this.stepsCelebration, this.viewW);
    }
    if (inKumaHud && !this.zeldaDm) {
      drawKudurmaBar(ctx, this.viewW, this.kudurmaMeter, this.elapsed, augustTop);
    }
    if (this.stealthState.active && !this.stealthState.completed) {
      drawStealthBanner(ctx, this.viewW, this.stealthState.phase, this.elapsed, augustTop);
    }
    if (this.windState && this.windState.inZone && this.windState.phase !== 'calm') {
      drawHeadwindOverlay(ctx, this.viewW, this.viewH, this.windState, this.elapsed, !!this.enesDm);
    }
    if (this.emirhanConfrontation && this.emirhanConfrontation.active) {
      drawEmirhanConfrontationCard(ctx, this.viewW, this.viewH, this.emirhanConfrontation);
    }
    if (this.zeldaDm && !this.stealthState.active) {
      drawZeldaDmNotification(ctx, this.zeldaDm, this.viewW, this.elapsed, this.level.id === 5 ? augustTop+9 : this.level.id === 1 ? 74 : 58);
    }
    if (this.enesDm) {
      drawEnesMessageNotification(ctx, this.enesDm, this.viewW, this.elapsed);
    }

    if(this.autumnDate>0 && !this.enesDm){
      ctx.save();
      ctx.globalAlpha=Math.min(1,this.autumnDate*2,(2.4-this.autumnDate)*3);
      ctx.fillStyle='#35213bd9';
      ctx.beginPath();ctx.roundRect(this.viewW/2-170,85,340,42,21);ctx.fill();
      ctx.fillStyle='#ffe6ac'; ctx.font='900 20px Nunito,sans-serif';ctx.textAlign='center';
      ctx.fillText('21 Ekim 2026   •   6. ayımız 💚',this.viewW/2,113);
      ctx.restore();
    }
    if (this.birthday?.phase === 'messages') this.birthday.draw(ctx, this.viewW, this.elapsed);
    ctx.restore();
  }
}
