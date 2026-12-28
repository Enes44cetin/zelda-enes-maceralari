import { seatedShirt, arm } from './wardrobe.js';
import { drawCharacterHead, getStoryObjectImage } from '../assets.js';
import { drawGoldStarfishNecklace } from './player.js';
import { drawSealFallback, drawShadedCloud, drawLayeredTree } from './renderer_level3.js';
import { drawStarShape, drawSpeechBubble } from './renderer.js';
import { aabbOverlap, circleRectOverlap } from './physics.js';
import { sound } from '../audio.js';

// 3. Bölüm Yıldız Etabı: "Sinop vs. Bolu" Paralel Otobüs Yarışı (Indie Görsel Yükseltmesi!)
// - İki otobüs net biçimde ayrık (Sinop otobüsü arka şeritte daha yukarıda & sağ çaprazda: %0 çakışma)
// - Detaylı aerodinamik otobüsler (eğimli ön cam, cam yansıması, far/stop lambaları, dönen jantlar, şoför)
// - Metal otokorkuluklar, hızla akan yol kenarı ağaçları & kilometre direkleri, çelik gantry köprü tabelaları
// - Zelda'ya özel pastel pembe-mavi konuşma balonu & çok katmanlı pembe-turkuaz-beyaz jet nitro alevi!

export class BusRaceController {
  constructor(config, engine) {
    this.cfg = config;
    this.engine = engine;
    this.sealCollectedEver = false;
    this.reset(false);
  }

  reset(keepSeal = true) {
    this.phase = 'waiting';
    this.timer = 0;
    this.raceTime = 0;
    this.duration = this.cfg.duration || 16.5;

    this.countdownStage = 0;
    this.scrollDist = 0;
    this.roadSpeed = 0;

    // Ön şerit: Enes'in BOLU • DÜZCE otobüsü (sola alınarak sağda Sinop'a ferah alan açılır)
    this.busScreenX = 95;
    this.busRoofY = 324;
    this.busW = this.cfg.busW || 245;

    // Arka şerit: Zelda'nın SİNOP • DÜZCE otobüsü (daha yukarıda & sağ çaprazda -> %0 çakışma!)
    this.sinopScreenX = -260;
    this.sinopRoofY = 204;
    this.sinopW = 212;
    this.nitroActive = false;

    this.enesProgress = 0;
    this.zeldaProgress = 0;

    this.eventsFired = {};
    this.zeldaBubble = null;
    this.brakeTimer = 0;

    this.obstacles = [];
    this.warnings = [];
    this.pickups = [];
    this.nitroFlames = [];

    this.hatchMuavin = {
      active: false,
      state: 'hidden',
      lift: 0,
      timer: 0,
      throwDone: false,
      hatOff: false,
      xOffset: this.busW - 68,
    };

    this.nextEventIndex = 0;
    this.schedule = this._buildSchedule(keepSeal && this.sealCollectedEver);
  }

  _buildSchedule(sealAlreadyGot) {
    return [
      { t: 1.4, type: 'warn_sign', laneY: this.busRoofY - 38 },
      { t: 2.45, type: 'spawn_sign', text: 'DÜZCE 25 KM' },
      { t: 3.1, type: 'spawn_stars', count: 3 },

      { t: 4.5, type: 'spawn_muavin' },

      { t: 6.9, type: 'warn_sign', laneY: this.busRoofY - 38 },
      { t: 7.95, type: 'spawn_sign', text: 'BOLU ÇIKIŞI' },

      { t: 9.1, type: 'spawn_seal_arc', skipSeal: sealAlreadyGot },

      { t: 10.6, type: 'spawn_muavin' },

      { t: 11.7, type: 'warn_sign', laneY: this.busRoofY - 38 },
      { t: 12.65, type: 'spawn_sign', text: 'OTOGAR 2 KM' },
    ];
  }

  get isActive() {
    return this.phase === 'countdown' || this.phase === 'racing' || this.phase === 'braking';
  }

  get isWaiting() {
    return this.phase === 'waiting';
  }

  get isDone() {
    return this.phase === 'done';
  }

  getWorldBusPlatform() {
    if (this.phase === 'waiting') {
      return {
        x: this.cfg.startX,
        y: this.cfg.roofY || 318,
        w: this.busW,
        h: 22,
        oneWay: true,
        style: 'verstappen_bus',
        label: 'BOLU • DÜZCE',
      };
    }
    if (this.phase === 'done') {
      return {
        x: this.cfg.endX,
        y: this.cfg.roofY || 318,
        w: this.busW,
        h: 22,
        oneWay: true,
        style: 'verstappen_bus',
        label: 'BOLU • DÜZCE',
      };
    }
    return null;
  }

  checkTrigger(player) {
    if (this.phase !== 'waiting') return false;
    const plat = this.getWorldBusPlatform();
    if (!plat) return false;
    const footY = player.y + player.h;
    const onRoof =
      player.onGround &&
      player.x + player.w > plat.x + 12 &&
      player.x < plat.x + plat.w - 12 &&
      Math.abs(footY - plat.y) <= 8;

    if (onRoof) {
      this._startCountdown(player);
      return true;
    }
    return false;
  }

  _startCountdown(player) {
    this.engine.spawnPoint = { x: this.cfg.startX - 110, y: 372 };
    this.startScore = this.engine.score;
    this.hadSeal = this.sealCollectedEver;
    this.phase = 'countdown';
    this.timer = 0;
    this.countdownStage = 0;
    this.roadSpeed = 180;

    player.x = this.busScreenX + 68;
    player.y = this.busRoofY - player.h;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.onGround = true;

    this.sinopScreenX = -220;
    this.engine.showBubble('SİNOP otobüsü de geldi! Yarış başlıyor! 🏁', 1.8);
  }

  update(dt, player, input) {
    if (this.zeldaBubble) {
      this.zeldaBubble.timer -= dt;
      if (this.zeldaBubble.timer <= 0) this.zeldaBubble = null;
    }

    for (let i = this.nitroFlames.length - 1; i >= 0; i--) {
      const f = this.nitroFlames[i];
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.life -= dt;
      if (f.life <= 0) this.nitroFlames.splice(i, 1);
    }

    if (this.phase === 'countdown') {
      this._updateCountdown(dt, player);
      return;
    }
    if (this.phase === 'racing') {
      this._updateRacing(dt, player, input);
      return;
    }
    if (this.phase === 'braking') {
      this._updateBraking(dt, player);
    }
  }

  _updateCountdown(dt, player) {
    this.timer += dt;
    this.scrollDist += this.roadSpeed * dt;

    // Sinop otobüsü arka şeritte sağ çaprazda konumlanır (Enes ile %0 çakışma!)
    const targetSinopX = this.busScreenX + 260;
    this.sinopScreenX += (targetSinopX - this.sinopScreenX) * Math.min(1, dt * 4.5);

    player.y = this.busRoofY - player.h;
    player.vx = 0;
    player.vy = 0;
    player.onGround = true;

    if (this.timer >= 0.2 && this.countdownStage < 1) {
      this.countdownStage = 1;
      sound.playF1Beep(false);
    } else if (this.timer >= 0.72 && this.countdownStage < 2) {
      this.countdownStage = 2;
      sound.playF1Beep(false);
    } else if (this.timer >= 1.24 && this.countdownStage < 3) {
      this.countdownStage = 3;
      sound.playF1Beep(false);
    } else if (this.timer >= 1.76 && this.countdownStage < 4) {
      this.countdownStage = 4;
      sound.playF1Beep(true);
      sound.setBgmMode('race');
      this.phase = 'racing';
      this.raceTime = 0;
      this.roadSpeed = 580;
    }
  }

  _updateRacing(dt, player, input) {
    this.raceTime += dt;
    this.scrollDist += this.roadSpeed * dt;

    const roofPlatform = [{ x: this.busScreenX, y: this.busRoofY, w: this.busW, h: 40, oneWay: false }];
    const prevY = player.y;
    player.inMud = false;
    player.update(dt, input, roofPlatform, this.busScreenX + this.busW + 10, {
      onJump: (x, y) => {
        sound.playJump();
        this.engine.spawnBurst(x + this.engine.camera.x, y, 'rgba(255,255,255,0.8)', 4);
      },
      onLand: () => {},
      onSkidDust: (x, y, dir) => {
        this.engine.spawnSkidDust(x + this.engine.camera.x, y, dir);
      },
      onSparkleTrail: (x, y, charId) => {
        this.engine.spawnSignatureSparkle(x + this.engine.camera.x, y, charId);
      },
    });
    // Otobüs hız rüzgarıyla Enes'in kapüşon bağcıkları arkaya hafifçe savrulur!
    player.clothFlow = Math.min(player.clothFlow, -0.78);

    const minX = this.busScreenX + 8;
    const maxX = this.busScreenX + this.busW - player.w - 8;
    if (player.x < minX) {
      player.x = minX;
      if (player.vx < 0) player.vx = 0;
    } else if (player.x > maxX) {
      player.x = maxX;
      if (player.vx > 0) player.vx = 0;
    }
    if (player.y + player.h > this.busRoofY) {
      player.y = this.busRoofY - player.h;
      player.vy = 0;
      player.onGround = true;
    }

    // İlerleme çubuğu & çapraz ayrık Paralel Sinop Otobüsü koreografisi
    const p = Math.min(1, this.raceTime / this.duration);
    this.enesProgress = p * 0.94;

    if (this.raceTime < 5.2) {
      this.zeldaProgress = this.enesProgress + Math.sin(this.raceTime * 2) * 0.014;
      const targetX = this.busScreenX + 275 + Math.sin(this.raceTime * 1.8) * 14;
      this.sinopScreenX += (targetX - this.sinopScreenX) * Math.min(1, dt * 3);
    } else if (this.raceTime < 13.7) {
      // Bolu otobüsü hafifçe öne geçse bile Sinop otobüsü hâlâ sağ çaprazda tertemiz görünür!
      this.zeldaProgress = Math.max(0, this.enesProgress - 0.065);
      const targetX = this.busScreenX + 215 + Math.sin(this.raceTime * 2.1) * 10;
      this.sinopScreenX += (targetX - this.sinopScreenX) * Math.min(1, dt * 2.4);
    } else {
      // Bitişe ~2.8 sn kala: Zelda'nın çok katmanlı PEMBE-TURKUAZ-BEYAZ JET NİTRO ZAFERİ!
      if (!this.nitroActive) {
        this.nitroActive = true;
        sound.playNitro();
        this.engine.triggerShake(6.5, 0.28);
        this._showZeldaBubble('otobandan gidiyoruz bizzz 🏁', 2.7);
      }
      const nitroT = Math.min(1, (this.raceTime - 13.7) / 2.2);
      this.zeldaProgress = Math.min(1, this.enesProgress - 0.06 + nitroT * 0.16);
      const targetX = this.busScreenX + 540;
      this.sinopScreenX += (targetX - this.sinopScreenX) * Math.min(1, dt * 2.7);

      // Yoğun pembe-turkuaz-beyaz jet kıvılcımları ve hız halkaları
      for (let i = 0; i < 6; i++) {
        const palette = ['#ffffff', '#ff5ca8', '#38bdf8', '#fde047', '#f472b6', '#22d3ee'];
        this.nitroFlames.push({
          x: this.sinopScreenX - 6 - Math.random() * 14,
          y: this.sinopRoofY + 44 + (Math.random() - 0.5) * 14,
          vx: -340 - Math.random() * 220,
          vy: (Math.random() - 0.5) * 55,
          size: i === 0 ? 7 + Math.random() * 4 : 3.5 + Math.random() * 4.5,
          spark: i >= 4,
          color: palette[i % palette.length],
          life: 0.25 + Math.random() * 0.18,
          maxLife: 0.43,
        });
      }
    }

    // Yarış içi atışmalar
    if (this.raceTime >= 5.6 && !this.eventsFired.enesBrag) {
      this.eventsFired.enesBrag = true;
      this.engine.showBubble('bizim şoför max verstappen çıktı ahahaha', 2.7);
    }
    if (this.raceTime >= 8.5 && !this.eventsFired.zeldaTease) {
      this.eventsFired.zeldaTease = true;
      this._showZeldaBubble('heee yetiş de görelimm', 2.6);
    }
    if (this.raceTime >= 15.0 && !this.eventsFired.enesShock) {
      this.eventsFired.enesShock = true;
      player.setExpression('saskin', 2.4, 'sweat');
      this.engine.showBubble("inş trafiğe takılırsınızz", 2.8);
    }

    while (this.nextEventIndex < this.schedule.length && this.raceTime >= this.schedule[this.nextEventIndex].t) {
      this._triggerScheduleItem(this.schedule[this.nextEventIndex]);
      this.nextEventIndex += 1;
    }

    this._updateWarnings(dt);
    this._updateHatchMuavin(dt, player, prevY);
    this._updateObstacles(dt, player);
    this._updatePickups(dt, player);

    if (this.raceTime >= this.duration) {
      this.phase = 'braking';
      this.brakeTimer = 0;
      this.obstacles = [];
      this.warnings = [];
      this.hatchMuavin.active = false;
      this.hatchMuavin.state = 'hidden';
      sound.playBusBrake();
      sound.setBgmMode('festival');
    }
  }

  _updateBraking(dt, player) {
    this.brakeTimer += dt;
    this.roadSpeed = Math.max(0, this.roadSpeed - 420 * dt);
    this.scrollDist += this.roadSpeed * dt;
    player.y = this.busRoofY - player.h;
    player.vx = 0;
    player.vy = 0;
    player.onGround = true;

    if (this.brakeTimer >= 1.35) {
      this.phase = 'done';
      this.engine.spawnPoint = { x: this.cfg.endX + this.busW - 15, y: 372 };
      const endPlat = this.getWorldBusPlatform();
      player.x = endPlat.x + endPlat.w - player.w - 18;
      player.y = endPlat.y - player.h;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      player.onGround = true;
      this.engine.camera.snapTo(player.x, this.engine.viewW, this.engine.level.width);
      this.engine.showBubble("heh orda bekliyomuşş", 2.8);
    }
  }

  _showZeldaBubble(text, duration = 2.6) {
    this.zeldaBubble = { text, timer: duration, duration };
  }

  _triggerScheduleItem(ev) {
    const viewW = this.engine.viewW;
    if (ev.type === 'warn_sign') {
      this.warnings.push({ y: ev.laneY, timer: 1.05, label: 'ÜST GEÇİT' });
    } else if (ev.type === 'spawn_sign') {
      this.obstacles.push({
        type: 'overhead_sign',
        x: viewW + 50,
        y: this.busRoofY - 40,
        w: 108,
        h: 34,
        vx: -420,
        text: ev.text || 'DÜZCE',
      });
    } else if (ev.type === 'spawn_muavin') {
      this.hatchMuavin.active = true;
      this.hatchMuavin.state = 'rising';
      this.hatchMuavin.lift = 0;
      this.hatchMuavin.timer = 0;
      this.hatchMuavin.throwDone = false;
      this.hatchMuavin.hatOff = false;
    } else if (ev.type === 'spawn_stars') {
      for (let i = 0; i < (ev.count || 3); i++) {
        this.pickups.push({
          type: 'star_coin',
          x: viewW + 40 + i * 52,
          y: this.busRoofY - 82 - (i === 1 ? 18 : 0),
          vx: -320,
          collected: false,
        });
      }
    } else if (ev.type === 'spawn_seal_arc') {
      const baseX = viewW + 60;
      this.pickups.push({ type: 'star_coin', x: baseX, y: this.busRoofY - 82, vx: -290, collected: false });
      this.pickups.push({ type: 'star_coin', x: baseX + 54, y: this.busRoofY - 106, vx: -290, collected: false });
      if (!ev.skipSeal) {
        this.pickups.push({
          type: 'memory_seal',
          assetKey: 'fok_baligi',
          icon: '🦭',
          title: 'Fok Balığı Figürü',
          note: "o gece attığın üç foku da unutmadım 🦭",
          x: baseX + 114,
          y: this.busRoofY - 116,
          vx: -290,
          collected: false,
        });
      }
      this.pickups.push({ type: 'star_coin', x: baseX + 174, y: this.busRoofY - 106, vx: -290, collected: false });
      this.pickups.push({ type: 'star_coin', x: baseX + 228, y: this.busRoofY - 82, vx: -290, collected: false });
    }
  }

  _updateWarnings(dt) {
    for (let i = this.warnings.length - 1; i >= 0; i--) {
      this.warnings[i].timer -= dt;
      if (this.warnings[i].timer <= 0) this.warnings.splice(i, 1);
    }
  }

  _updateHatchMuavin(dt, player, prevY) {
    const m = this.hatchMuavin;
    if (!m.active) return;

    const mx = this.busScreenX + m.xOffset;
    const my = this.busRoofY - m.lift * 46;

    if (m.state === 'rising') {
      m.lift = Math.min(1, m.lift + dt * 3.2);
      if (m.lift >= 1) {
        m.state = 'up';
        m.timer = 0;
      }
    } else if (m.state === 'up') {
      m.timer += dt;
      if (!m.throwDone && m.timer >= 0.45) {
        m.throwDone = true;
        this.obstacles.push({
          type: 'tea_tray',
          x: mx - 18,
          y: this.busRoofY - 34,
          w: 36,
          h: 16,
          vx: -245,
          rot: 0,
        });
      }
      if (m.timer >= 1.65) {
        m.state = 'retreating';
      }
    } else if (m.state === 'retreating') {
      m.lift = Math.max(0, m.lift - dt * 3.8);
      if (m.lift <= 0) {
        m.active = false;
        m.state = 'hidden';
      }
    }

    if (m.lift > 0.55 && m.state !== 'retreating') {
      const mBox = { x: mx - 18, y: my, w: 36, h: 46 * m.lift };
      const stompBox = { x: player.x + 5, y: player.y + player.h - 18, w: player.w - 10, h: 18 };
      const prevBottom = prevY + player.h;

      if (player.invincibleTimer <= 0 && player.vy > 30 && aabbOverlap(stompBox, mBox) && prevBottom <= mBox.y + 24) {
        m.state = 'retreating';
        m.hatOff = true;
        player.bounceUp(-420);
        player.triggerHighJumpBoost(0.7);
        this.engine.score += 25;
        sound.playHatPop();
        this.engine.triggerShake(4, 0.12);
        this.engine.addFloatingText('Pardon beyefendi! +25', mx + this.engine.camera.x, my - 12, '#fef08a', 16);
        this.engine._emitHud();
        return;
      }

      if (player.invincibleTimer <= 0) {
        const hurtBox = { x: player.x + 8, y: player.y + 12, w: player.w - 16, h: player.h - 16 };
        if (aabbOverlap(hurtBox, mBox)) {
          this._applyRaceDamage(player, 'Bu muavin ne gıcık çıktı ya!');
        }
      }
    }
  }

  _updateObstacles(dt, player) {
    const hurtBox = { x: player.x + 8, y: player.y + 12, w: player.w - 16, h: player.h - 16 };
    for (let i = this.obstacles.length - 1; i >= 0; i--) {
      const ob = this.obstacles[i];
      ob.x += ob.vx * dt;
      if (ob.type === 'tea_tray') ob.rot += dt * 7;

      if (player.invincibleTimer <= 0 && aabbOverlap(hurtBox, ob)) {
        const msg = ob.type === 'overhead_sign' ? 'Kafamı vuruyodum!' : 'Bu muavin ne gıcık çıktı ya!';
        this._applyRaceDamage(player, msg);
        if (ob.type === 'tea_tray') {
          this.obstacles.splice(i, 1);
          continue;
        }
      }

      if (ob.x + ob.w < -120) {
        this.obstacles.splice(i, 1);
      }
    }
  }

  _updatePickups(dt, player) {
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      pk.x += pk.vx * dt;

      if (!pk.collected && circleRectOverlap(pk.x, pk.y, pk.type === 'memory_seal' ? 26 : 18, player)) {
        pk.collected = true;
        if (pk.type === 'memory_seal') {
          this.sealCollectedEver = true;
          this.engine.starsCollected = Math.min(3, this.engine.starsCollected + 1);
          this.engine.score += 100;
          sound.playStar();
          player.triggerHappy(1.8, true);
          if (this.engine.callbacks.onMemoryCollected) {
            this.engine.callbacks.onMemoryCollected({
              assetKey: 'fok_baligi',
              levelId: this.engine.level ? this.engine.level.id : 3,
              icon: pk.icon,
              title: pk.title,
              note: pk.note,
              duringRace: true,
            });
          }
        } else {
          this.engine.score += 15;
          sound.playCoin();
        }
        this.engine._emitHud();
      }

      if (pk.x < -60 || pk.collected) {
        this.pickups.splice(i, 1);
      }
    }
  }

  _applyRaceDamage(player, message) {
    this.engine.lives -= 1;
    sound.playHurt();
    this.engine.triggerShake(5.5, 0.18);

    if (this.engine.lives <= 0) {
      sound.setBgmMode('festival');
      this.engine.score = this.startScore + (this.sealCollectedEver && !this.hadSeal ? 100 : 0);
      this.reset(true);
      this.engine._respawnFromCheckpoint();
      return;
    }

    player.invincibleTimer = 1.65;
    player.hurtShakeTimer = 0.34;
    player.setExpression('saskin', 1.35, 'exclaim');
    player.squashX = 1.15;
    player.squashY = 0.86;
    this.engine.showBubble(message, 2.3);
    this.engine._emitHud();
  }

  // =========================================================
  // YARIŞ SAHNESİ ÇİZİMİ (GERÇEK HIZ HİSSİ & DETAYLI OTOBÜSLER)
  // =========================================================
  render(ctx, viewW, viewH, time, player) {
    // 1. Parlak Haziran gündüz gökyüzü & sıcak güneş halesi
    const sky = ctx.createLinearGradient(0, 0, 0, viewH);
    sky.addColorStop(0, '#3292d6');
    sky.addColorStop(0.58, '#7ccdf5');
    sky.addColorStop(1, '#dcf6ff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, viewH);

    const sunGlow = ctx.createRadialGradient(viewW * 0.84, 72, 14, viewW * 0.84, 72, 92);
    sunGlow.addColorStop(0, 'rgba(255, 248, 200, 0.55)');
    sunGlow.addColorStop(0.5, 'rgba(255, 224, 148, 0.22)');
    sunGlow.addColorStop(1, 'rgba(255, 210, 120, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(viewW * 0.84, 72, 94, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff9d0';
    ctx.beginPath();
    ctx.arc(viewW * 0.84, 72, 24, 0, Math.PI * 2);
    ctx.fill();

    // Gölgeli hızla akan bulutlar
    for (let i = 0; i < 6; i++) {
      const cx = (((i * 235 - this.scrollDist * 0.12) % (viewW + 240)) + (viewW + 240)) % (viewW + 240) - 90;
      const cy = 44 + (i % 3) * 28;
      drawShadedCloud(ctx, cx, cy, 0.82 + (i % 2) * 0.15);
    }

    // Katmanlı yeşil Bolu–Düzce dağları (3 derinlik katmanı!)
    ctx.fillStyle = '#62a498';
    ctx.beginPath();
    ctx.moveTo(0, viewH);
    for (let x = 0; x <= viewW + 40; x += 40) {
      const wx = x + this.scrollDist * 0.16;
      const y = viewH - 210 - Math.abs(Math.sin(wx * 0.0028)) * 72;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#489072';
    ctx.beginPath();
    ctx.moveTo(0, viewH);
    for (let x = 0; x <= viewW + 36; x += 36) {
      const wx = x + this.scrollDist * 0.28;
      const y = viewH - 182 - Math.abs(Math.sin(wx * 0.0038 + 0.9)) * 46;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fill();

    const drift = this.scrollDist * .47;
    for (let j = Math.floor(drift / 37); j * 37 < drift + viewW + 37; j++) {
      const x = j * 37 - drift;
      const h = 45 + Math.sin(j * 47) * 22;
      ctx.fillStyle = j % 2 ? '#256451' : '#317962';
      ctx.beginPath();
      ctx.moveTo(x - 31, 265);
      ctx.lineTo(x, 256 - h);
      ctx.lineTo(x + 31, 265);
      ctx.fill();
    }
    // Hızla akan yol kenarı ağaçları (parallax 0.65 — hız hissini fırlatır!)
    const treeSpan = 165;
    const treeOff = (this.scrollDist * 0.65) % treeSpan;
    for (let tx = -treeOff; tx < viewW + treeSpan; tx += treeSpan) {
      drawLayeredTree(ctx, tx, 266, 0.62);
    }

    // 2. Otoyol Metal Otokorkuluğu (Bariyer) & Kilometre Direkleri!
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 258, viewW, 7);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 259, viewW, 2.5);
    const postSpan = 48;
    const postOff = (this.scrollDist * 0.85) % postSpan;
    for (let px = -postOff; px < viewW + postSpan; px += postSpan) {
      ctx.fillStyle = '#475569';
      ctx.fillRect(px, 264, 4, 14);
      // Beyaz-turuncu otoyol kilometre/reflektör direği
      if (Math.round((px + this.scrollDist * 0.85) / postSpan) % 4 === 0) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px - 2, 248, 5, 16);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(px - 2, 251, 5, 4);
      }
    }

    // 3. İki şeritli Bolu–Düzce otoyolu (üst şerit: Sinop, alt şerit: Bolu)
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, 272, viewW, viewH - 272);
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 272, viewW, 5);
    // Orta şerit ayrımı + alt yol çizgisi
    ctx.fillStyle = '#f8fafc';
    const dashSpan = 74;
    const offset = this.scrollDist % dashSpan;
    for (let sx = -offset; sx < viewW + dashSpan; sx += dashSpan) {
      ctx.fillRect(sx, 316, 38, 4.5);
      ctx.fillRect(sx, 412, 44, 6);
    }

    // Hız rüzgar çizgileri ("Max Verstappen hızı"!)
    if (this.roadSpeed > 240) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 10; i++) {
        const lx = (((i * 170 - this.scrollDist * 1.6) % (viewW + 140)) + (viewW + 140)) % (viewW + 140) - 60;
        const ly = 96 + (i % 5) * 52;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 54, ly);
        ctx.stroke();
      }
    }

    // 4. Arka Şerit: Zelda'nın Detaylı "SİNOP • DÜZCE" Otobüsü + Jet Nitro Alevi + El Sallayan Zelda!
    this._drawNitroFlames(ctx);
    this._drawSinopBus(ctx, time);

    // 5. Ön Şerit: Enes'in Detaylı "BOLU • DÜZCE" Otobüsü + Tavan Kapağı Muavini
    this._drawBoluRaceBus(ctx, time);
    this._drawHatchMuavin(ctx, time);

    // 6. Ödüller & Çelik Gantry Üst Geçit Tabelaları + Çay Tepsileri
    this._drawPickups(ctx, time);
    this._drawObstacles(ctx);
    this._drawWarnings(ctx, viewW, time);

    // 7. Enes (otobüsün tavanında)
    player.draw(ctx, time);

    // 8. Zelda'nın pastel pembe-mavi konuşma balonu (doğrudan Zelda'nın yüzüne okla bağlı!)
    if (this.zeldaBubble && this.zeldaBubble.timer > 0) {
      const zeldaFaceX = this.sinopScreenX + this.sinopW * 0.62;
      const anchorX = Math.min(viewW - 76, Math.max(90, zeldaFaceX));
      drawSpeechBubble(ctx, this.zeldaBubble, anchorX, this.sinopRoofY - 26, 0, viewW, 'zelda');
    }

    // 9. Enes'in sade beyaz konuşma balonu
    if (this.engine.bubble) {
      drawSpeechBubble(ctx, this.engine.bubble, player.x + player.w / 2, player.y - 24, 0, viewW, 'default');
    }

    // 10. F1 Start Işıkları
    if (this.phase === 'countdown' || (this.phase === 'racing' && this.raceTime < 0.75)) {
      this._drawF1StartLights(ctx, viewW);
    }

    // 11. Üst Orta Canlı Yarış İlerleme Çubuğu
    if (this.raceTime >= .75) this._drawRaceProgressBar(ctx, viewW);
  }

  _drawNitroFlames(ctx) {
    for (const f of this.nitroFlames) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.fillStyle = f.color;
      if (f.spark) {
        ctx.fillRect(f.x - f.size * 1.4, f.y - 1.5, f.size * 2.8, 3);
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  _drawSpinningWheel(ctx, cx, cy, r, rimColor) {
    const angle = this.scrollDist / Math.max(10, r);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = rimColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Dönen jant telleri
    ctx.rotate(angle);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawSinopBus(ctx, time) {
    const x = this.sinopScreenX;
    const y = this.sinopRoofY;
    const w = this.sinopW;
    const h = 60;
    const bounce = Math.sin(time * 22 + 1) * 1.1;

    ctx.save();
    ctx.translate(0, bounce);

    // Çok katmanlı parlayan pembe-turkuaz-beyaz jet nitro alevi!
    if (this.nitroActive) {
      const flameLen = 78 + Math.sin(time * 48) * 18;
      // Dış turkuaz jet halesi
      const outer = ctx.createLinearGradient(x, y + 44, x - flameLen, y + 44);
      outer.addColorStop(0, '#38bdf8');
      outer.addColorStop(0.55, 'rgba(56, 189, 248, 0.72)');
      outer.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 31);
      ctx.lineTo(x - flameLen, y + 44);
      ctx.lineTo(x + 2, y + 57);
      ctx.closePath();
      ctx.fill();

      // Orta parlak pembe jet çekirdeği
      const midLen = flameLen * 0.72;
      const mid = ctx.createLinearGradient(x, y + 44, x - midLen, y + 44);
      mid.addColorStop(0, '#ff5ca8');
      mid.addColorStop(0.7, 'rgba(255, 105, 180, 0.85)');
      mid.addColorStop(1, 'rgba(255, 105, 180, 0)');
      ctx.fillStyle = mid;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 35);
      ctx.lineTo(x - midLen, y + 44);
      ctx.lineTo(x + 2, y + 53);
      ctx.closePath();
      ctx.fill();

      // İç beyaz sıcak plazma çekirdeği
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 39);
      ctx.lineTo(x - midLen * 0.45, y + 44);
      ctx.lineTo(x + 2, y + 49);
      ctx.closePath();
      ctx.fill();
    }

    // Eğimli aerodinamik gövde (mavi-pembe Sinop otobüsü!)
    ctx.fillStyle = '#3375bd';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 8, y);
    ctx.lineTo(x + w - 18, y);
    ctx.quadraticCurveTo(x + w - 3, y + 2, x + w, y + 24);
    ctx.lineTo(x + w, y + h - 5);
    ctx.quadraticCurveTo(x + w, y + h, x + w - 7, y + h);
    ctx.lineTo(x + 7, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - 5);
    ctx.lineTo(x, y + 8);
    ctx.quadraticCurveTo(x, y, x + 8, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Pembe-turkuaz sportif yan şerit
    ctx.fillStyle = '#ff7aa8';
    ctx.fillRect(x + 2, y + 35, w - 5, 14);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(x + 2, y + 33, w - 5, 2.5);

    // Yolcu camları + cam yansıması
    for (let i = 0; i < 3; i++) {
      const wx = x + 12 + i * 52;
      ctx.fillStyle = '#dff4ff';
      ctx.beginPath();
      ctx.roundRect(wx, y + 8, 44, 20, 4);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.moveTo(wx + 4, y + 8);
      ctx.lineTo(wx + 15, y + 8);
      ctx.lineTo(wx + 6, y + 28);
      ctx.lineTo(wx, y + 28);
      ctx.closePath();
      ctx.fill();
    }

    // Eğimli ön cam & şoför silüeti
    ctx.fillStyle = '#c4ecff';
    ctx.beginPath();
    ctx.moveTo(x + w - 38, y + 8);
    ctx.lineTo(x + w - 13, y + 8);
    ctx.lineTo(x + w - 5, y + 28);
    ctx.lineTo(x + w - 38, y + 28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x + w - 20, y + 17, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Parlayan sarı far + kırmızı arka stop lambası
    ctx.fillStyle = 'rgba(255, 245, 157, 0.35)';
    ctx.beginPath();
    ctx.moveTo(x + w, y + 42);
    ctx.lineTo(x + w + 45, y + 30);
    ctx.lineTo(x + w + 45, y + 58);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff59d';
    ctx.fillRect(x + w - 6, y + 41, 6, 8);
    ctx.fillStyle = '#ff4d4f';
    ctx.fillRect(x + 1, y + 41, 5, 9);

    // Tavan camından keyifle el sallayan GERÇEK YÜZLÜ ZELDA (zelda_mutlu + imza altın deniz yıldızı kolyesi!)
    const zx = x + w * 0.62;
    const zy = y - 16;
    const wave = Math.sin(time * 12) * 5;

    ctx.save();
    ctx.beginPath();ctx.rect(zx-14,zy+9,28,15);ctx.clip();
    seatedShirt(ctx,zx,zy+11,'zelda',time,.76);
    ctx.restore();
    drawGoldStarfishNecklace(ctx, zx, zy + 11.2, time, 0.72, -1.15);

    arm(ctx,zx+10,zy+14,zx+24+wave*.5,zy-5,'#2564cc','#a9ddff','#ffe1cc');
    drawCharacterHead(ctx, 'zelda', 'mutlu', zx, zy - 3, 18.5, 1, { showDecor: false, headTilt: 0.05 });

    // "SİNOP • DÜZCE" yazısı (her zaman %100 görünür!)
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 11px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SİNOP • DÜZCE', x + w / 2 - 4, y + 42);

    // Dönen jantlı tekerlekler
    this._drawSpinningWheel(ctx, x + 38, y + h + 2, 11, '#f9a8d4');
    this._drawSpinningWheel(ctx, x + w - 40, y + h + 2, 11, '#f9a8d4');

    ctx.restore();
  }

  _drawBoluRaceBus(ctx, time) {
    const x = this.busScreenX;
    const y = this.busRoofY;
    const w = this.busW;
    const h = 68;
    const bounce = Math.sin(time * 24) * 1.1;

    ctx.save();
    ctx.translate(0, bounce);

    // Güvenli tavan yürüme şeridi
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.roundRect(x + 6, y, w - 20, 6, 3);
    ctx.fill();

    // Aerodinamik eğimli ön camlı Max Verstappen BOLU • DÜZCE gövdesi
    ctx.fillStyle = '#1e2952';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 4);
    ctx.lineTo(x + w - 22, y + 4);
    ctx.quadraticCurveTo(x + w - 4, y + 6, x + w, y + 30);
    ctx.lineTo(x + w, y + h - 4);
    ctx.quadraticCurveTo(x + w, y + h + 4, x + w - 8, y + h + 4);
    ctx.lineTo(x + 8, y + h + 4);
    ctx.quadraticCurveTo(x, y + h + 4, x, y + h - 4);
    ctx.lineTo(x, y + 12);
    ctx.quadraticCurveTo(x, y + 4, x + 10, y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Kırmızı sportif yan şerit + altın ince hat
    ctx.fillStyle = '#ef233c';
    ctx.fillRect(x + 2, y + 38, w - 5, 16);
    ctx.fillStyle = '#ffd55a';
    ctx.fillRect(x + 2, y + 36, w - 5, 2.5);

    // Damalı bayrak deseni
    const sq = 5.5;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 5; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#111827';
        ctx.fillRect(x + 8 + c * sq, y + 56 + r * sq, sq, sq);
        ctx.fillRect(x + w - 40 + c * sq, y + 56 + r * sq, sq, sq);
      }
    }

    // Geniş camlar + cam yansıması
    for (let i = 0; i < 3; i++) {
      const wx = x + 14 + i * 60;
      ctx.fillStyle = '#bae6fd';
      ctx.beginPath();
      ctx.roundRect(wx, y + 11, 52, 22, 5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath();
      ctx.moveTo(wx + 4, y + 11);
      ctx.lineTo(wx + 16, y + 11);
      ctx.lineTo(wx + 6, y + 33);
      ctx.lineTo(wx, y + 33);
      ctx.closePath();
      ctx.fill();
    }

    // Eğimli ön cam & Max Verstappen şoför silüeti!
    ctx.fillStyle = '#c4ecff';
    ctx.beginPath();
    ctx.moveTo(x + w - 48, y + 11);
    ctx.lineTo(x + w - 16, y + 11);
    ctx.lineTo(x + w - 6, y + 33);
    ctx.lineTo(x + w - 48, y + 33);
    ctx.closePath();
    ctx.fill();
    // Şoför kask/kafa silüeti
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(x + w - 24, y + 21, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x + w - 27, y + 19, 8, 2.5);

    // Parlayan sarı ön far & ışık huzmesi + kırmızı arka stop lambası
    ctx.fillStyle = 'rgba(255, 245, 157, 0.32)';
    ctx.beginPath();
    ctx.moveTo(x + w, y + 48);
    ctx.lineTo(x + w + 56, y + 34);
    ctx.lineTo(x + w + 56, y + 66);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff59d';
    ctx.fillRect(x + w - 7, y + 46, 7, 10);
    ctx.fillStyle = '#ff4d4f';
    ctx.fillRect(x + 1, y + 46, 5.5, 10);

    // "BOLU • DÜZCE" yazısı
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('BOLU • DÜZCE', x + w / 2 - 6, y + 46);

    // Dönen jant detaylı tekerlekler
    this._drawSpinningWheel(ctx, x + 46, y + h + 4, 13.5, '#facc15');
    this._drawSpinningWheel(ctx, x + w - 48, y + h + 4, 13.5, '#facc15');

    ctx.restore();
  }

  _drawHatchMuavin(ctx, time) {
    const m = this.hatchMuavin;
    if (!m.active || m.lift <= 0.02) return;

    const mx = this.busScreenX + m.xOffset;
    const baseY = this.busRoofY + 2;
    const visibleH = 46 * m.lift;

    ctx.save();
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(mx - 22, baseY - 3, 44, 5);

    ctx.beginPath();
    ctx.rect(mx - 28, baseY - 68, 56, 68);
    ctx.clip();

    const headY = baseY - visibleH + 14;
    ctx.fillStyle = '#1e3a5f';
    ctx.beginPath();
    ctx.roundRect(mx - 14, headY + 8, 28, 28, 6);
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(mx - 3, headY + 10, 6, 14);

    ctx.fillStyle = '#f8d5b8';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(mx, headY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(mx - 5, headY - 1, 1.9, 0, Math.PI * 2);
    ctx.arc(mx + 3, headY - 1, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(mx - 8, headY - 5);
    ctx.lineTo(mx - 2, headY - 3);
    ctx.moveTo(mx + 6, headY - 5);
    ctx.lineTo(mx, headY - 3);
    ctx.moveTo(mx - 5, headY + 4.5);
    ctx.quadraticCurveTo(mx - 1, headY + 2.5, mx + 4, headY + 4.5);
    ctx.stroke();

    if (!m.hatOff) {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.roundRect(mx - 13, headY - 16, 26, 8, [5, 5, 1, 1]);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(mx - 13, headY - 9, 26, 3);
    }
    ctx.restore();
  }

  _drawPickups(ctx, time) {
    for (const pk of this.pickups) {
      if (pk.collected) continue;
      const bob = Math.sin(time * 5 + pk.x * 0.04) * 3;
      const cx = pk.x;
      const cy = pk.y + bob;

      ctx.save();
      if (pk.type === 'memory_seal') {
        ctx.fillStyle = 'rgba(255, 222, 110, 0.4)';
        ctx.beginPath();
        ctx.arc(cx, cy, 27 + Math.sin(time * 5) * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff9d6';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.stroke();

        const img = getStoryObjectImage(pk.assetKey);
        if (img) {
          ctx.drawImage(img, cx - 22, cy - 22, 44, 44);
        } else {
          drawSealFallback(ctx, cx, cy);
        }
      } else {
        drawStarShape(ctx, cx, cy, 5, 11, 5.2, '#ffd55a', '#ffffff');
      }
      ctx.restore();
    }
  }

  /**
   * Gerçek çelik otoyol köprüsü / gantry ayaklı üst geçit tabelaları & uçan çay tepsileri!
   */
  _drawObstacles(ctx) {
    for (const ob of this.obstacles) {
      ctx.save();
      if (ob.type === 'overhead_sign') {
        const gantryTop = ob.y - 24;
        const leftCol = ob.x - 18;
        const rightCol = ob.x + ob.w + 10;

        // Sağ ve sol çelik köprü / gantry destek ayakları (yola kadar iner!)
        ctx.fillStyle = '#64748b';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.6;
        ctx.fillRect(leftCol, gantryTop, 9, 460 - gantryTop);
        ctx.strokeRect(leftCol, gantryTop, 9, 460 - gantryTop);
        ctx.fillRect(rightCol, gantryTop, 9, 460 - gantryTop);
        ctx.strokeRect(rightCol, gantryTop, 9, 460 - gantryTop);

        // Üst yatay çelik kafes kiriş (truss)
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(leftCol, gantryTop, rightCol - leftCol + 9, 14);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(leftCol, gantryTop, rightCol - leftCol + 9, 14);
        ctx.beginPath();
        for (let gx = leftCol + 4; gx < rightCol; gx += 16) {
          ctx.moveTo(gx, gantryTop + 13);
          ctx.lineTo(gx + 8, gantryTop + 1);
          ctx.lineTo(gx + 16, gantryTop + 13);
        }
        ctx.stroke();

        // Kirişten tabelaya kalın montaj braketleri
        ctx.fillStyle = '#475569';
        ctx.fillRect(ob.x + 16, gantryTop + 14, 6, ob.y - (gantryTop + 14));
        ctx.fillRect(ob.x + ob.w - 22, gantryTop + 14, 6, ob.y - (gantryTop + 14));

        // Yeşil otoyol tabelası
        ctx.fillStyle = '#15803d';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.roundRect(ob.x, ob.y, ob.w, ob.h, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 11.5px "Nunito", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ob.text, ob.x + ob.w / 2, ob.y + ob.h / 2);
      } else if (ob.type === 'tea_tray') {
        ctx.translate(ob.x + ob.w / 2, ob.y + ob.h / 2);
        ctx.rotate(Math.sin(ob.rot) * 0.22);
        ctx.fillStyle = '#e2e8f0';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-18, -3, 36, 7, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-10, -11, 8, 9);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(2, -9, 10, 7);
      }
      ctx.restore();
    }
  }

  _drawWarnings(ctx, viewW, time) {
    for (const w of this.warnings) {
      const flash = Math.floor(time * 12) % 2 === 0;
      ctx.save();
      ctx.fillStyle = flash ? 'rgba(239, 68, 68, 0.92)' : 'rgba(250, 204, 21, 0.92)';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(viewW - 118, w.y - 4, 104, 30, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 11.5px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`⚠️ ${w.label}`, viewW - 66, w.y + 11);
      ctx.restore();
    }
  }

  _drawF1StartLights(ctx, viewW) {
    ctx.save();
    const boxW = 152;
    const boxH = 54;
    const bx = viewW / 2 - boxW / 2;
    const by = 92;

    ctx.fillStyle = 'rgba(18, 22, 36, 0.92)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 14);
    ctx.fill();
    ctx.stroke();

    const isGo = this.countdownStage >= 4;
    for (let i = 0; i < 3; i++) {
      const lx = bx + 34 + i * 42;
      const ly = by + boxH / 2;
      const lit = isGo || this.countdownStage >= i + 1;
      ctx.fillStyle = !lit ? '#334155' : isGo ? '#22c55e' : '#ef4444';
      ctx.beginPath();
      ctx.arc(lx, ly, 13, 0, Math.PI * 2);
      ctx.fill();
      if (lit) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(lx - 4, ly - 4, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (isGo) {
      ctx.fillStyle = '#86efac';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 4;
      ctx.font = '900 22px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeText('BAŞLA! 🏁', viewW / 2, by + boxH + 24);
      ctx.fillText('BAŞLA! 🏁', viewW / 2, by + boxH + 24);
    }
    ctx.restore();
  }

  _drawRaceProgressBar(ctx, viewW) {
    ctx.save();
    const barW = Math.min(340, viewW * 0.46);
    const barH = 14;
    const bx = viewW / 2 - barW / 2;
    const by = 92;

    ctx.fillStyle = 'rgba(20, 26, 48, 0.8)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx - 16, by - 14, barW + 32, 42, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff5d6';
    ctx.font = '800 9.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🏁 DÜZCE OTOGARI', viewW / 2, by - 3);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.beginPath();
    ctx.roundRect(bx, by + 6, barW, barH, 7);
    ctx.fill();

    ctx.fillStyle = '#60a5fa';
    ctx.beginPath();
    ctx.roundRect(bx, by + 6, Math.max(8, barW * this.enesProgress), barH, 7);
    ctx.fill();

    ctx.font = '13px sans-serif';
    ctx.fillText('🏁', bx + barW + 6, by + 17);

    const zeldaIconX = bx + barW * Math.min(1, this.zeldaProgress);
    const enesIconX = bx + barW * Math.min(1, this.enesProgress);
    drawCharacterHead(ctx, 'zelda', 'mutlu', zeldaIconX, by + 11, 11, 1, { showDecor: false, framed: true });
    drawCharacterHead(ctx, 'enes', this.nitroActive ? 'saskin' : 'normal', enesIconX, by + 16, 11, 1, { showDecor: false, framed: true });

    ctx.restore();
  }
}
