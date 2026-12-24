import { drawCharacterSprite } from './player.js';
import { getStoryObjectImage } from '../assets.js';
import { drawMaviBileklikFallback, drawMaviCicekFallback } from './renderer_level1.js';
import { drawSpeechBubble } from './renderer.js';
import { sound } from '../audio.js';

// 1. Bölüm Ara Sahnesi — 28 Nisan: Mackbear İlk Buluşma!
// - 2. Checkpoint'e ulaşınca tek seferlik otomatik oynar (yeniden doğmada tekrar etmez).
// - Enes kafede oturup beklerken tepede saat 18:30 -> 19:00 -> 19:15 hızla döner ("Olsun beklerim nolcakk!").
// - Komik derecede ufak bir "DÜZCE BELEDİYESİ" otobüsü tıngır mıngır gelir ("bip bip!"),
//   içinden mavi kombini ve deniz yıldızı kolyesiyle Zelda iner:
//   "Kusura bakma ya buçuğu kaçırdım, otobüs iki saat gelmedi!"
// - Masada mavi bileklik ve mavi çiçek parlar, kalpler yükselir, gerçek yüz fotoğraflı diyalog kartında
//   samimi Mackbear sohbeti akar, ardından vedalaşılır ve kontrol tekrar Enes'e geçer.
// - Oyuncu isterse Boşluk/Zıpla veya ekrana dokunarak animasyonu hızlandırabilir.

export class MackbearCutsceneController {
  constructor(config, engine) {
    this.cfg = config;
    this.engine = engine;
    this.reset(false);
  }

  reset(keepPlayed = false) {
    if (!keepPlayed) {
      this.played = false;
    }
    this.active = false;
    this.phase = 'idle'; // 'wait_clock' | 'bus_arrive' | 'zelda_exit' | 'dialogue' | 'farewell'
    this.timer = 0;
    this.clockMinutes = 0; // 0 -> 45 (18:30 -> 19:15)
    this.lastTickStep = -1;

    this.tableX = this.cfg.tableX || 4100;
    this.groundY = this.cfg.groundY || 372;
    this.enesX = this.tableX - 38;
    this.zeldaX = this.tableX + 165;
    this.zeldaVisible = false;
    this.zeldaFacing = -1;
    this.zeldaExpression = 'normal';
    this.zeldaMoving = false;
    this.zeldaWalkCycle = 0;

    this.busX = this.tableX + 340;
    this.busTargetX = this.tableX + 128;
    this.busVisible = false;
    this.busHonked = false;
    this.busStoppedTimer = 0;

    this.showItemsSparkle = false;
    this.dialogueOpened = false;
    this.enesBubble = null;
    this.zeldaBubble = null;
    this.hearts = [];
    this.puffs = [];
    this.tapSpeedBoost = 0;
  }

  get isActive() {
    return this.active;
  }

  onPointerTap() {
    if (!this.active || this.phase === 'dialogue') return;
    this.tapSpeedBoost = 0.65;
  }

  checkTrigger(player) {
    if (this.played || this.active) return false;
    const triggerX = this.cfg.triggerX || (this.tableX - 70);
    if (player.x + player.w >= triggerX) {
      this.start(player);
      return true;
    }
    return false;
  }

  start(player) {
    this.played = true;
    this.active = true;
    this.phase = 'wait_clock';
    this.timer = 0;
    this.clockMinutes = 0;
    this.lastTickStep = -1;
    this.busVisible = false;
    this.busX = this.tableX + 360;
    this.busHonked = false;
    this.busStoppedTimer = 0;
    this.zeldaVisible = false;
    this.zeldaX = this.busTargetX + 24;
    this.zeldaFacing = -1;
    this.zeldaExpression = 'normal';
    this.zeldaMoving = false;
    this.showItemsSparkle = false;
    this.dialogueOpened = false;
    this.hearts = [];
    this.puffs = [];
    this.tapSpeedBoost = 0;

    // Enes'i masanın sol yanına temizce yerleştir ve diğer baloncukları sustur
    this.engine.input.reset();
    this.engine.bubble = null;
    this.engine.npcBubble = null;
    this.engine.queuedBubble = null;
    this.engine.zeldaDm = null;

    player.x = this.enesX - player.w / 2;
    player.y = this.groundY - player.h;
    player.vx = 0;
    player.vy = 0;
    player.onGround = true;
    player.facing = 1;
    player.lean = 0;
    player.setExpression('mutlu', 0);

    // 2. Checkpoint'i garanti aktive et (sonrasında ölürse ara sahne tekrar oynamasın)
    for (const cp of this.engine.checkpoints) {
      if (Math.abs(cp.x - this.tableX) < 220) {
        cp.activated = true;
      }
    }
    this.engine.spawnPoint = {
      x: (this.cfg.exitX || this.tableX + 95) - player.w / 2,
      y: this.groundY,
    };

    sound.setBgmMode('mackbear');

    this.enesBubble = {
      text: 'Olsun beklerim nolcakk!',
      timer: 2.35,
      duration: 2.35,
    };
  }

  update(dt, player, input) {
    if (!this.active) return;

    // Oyuncu Zıpla/Boşluk basılı tutarsa veya dokunursa ara sahne 2.6x hızlanır
    const jumpPress = input.consumeJumpPressed();
    if (jumpPress && this.phase !== 'dialogue') {
      this.tapSpeedBoost = 0.7;
    }
    if (this.tapSpeedBoost > 0) {
      this.tapSpeedBoost = Math.max(0, this.tapSpeedBoost - dt);
    }
    const speedMult =
      this.phase !== 'dialogue' && (input.jumpHeld || this.tapSpeedBoost > 0) ? 2.6 : 1;
    const stepDt = dt * speedMult;

    // Kamerayı Mackbear kafesi ve masaya pürüzsüz ortala
    const desiredCam = Math.max(
      0,
      Math.min(this.engine.level.width - this.engine.viewW, this.tableX + 55 - this.engine.viewW / 2)
    );
    this.engine.camera.x += (desiredCam - this.engine.camera.x) * Math.min(1, dt * 5.2);

    // Balon zamanlayıcıları
    if (this.enesBubble) {
      this.enesBubble.timer -= stepDt;
      if (this.enesBubble.timer <= 0) this.enesBubble = null;
    }
    if (this.zeldaBubble) {
      this.zeldaBubble.timer -= stepDt;
      if (this.zeldaBubble.timer <= 0) this.zeldaBubble = null;
    }

    // Yükselen minik kalpler & otobüs egzoz dumanları
    for (let i = this.hearts.length - 1; i >= 0; i--) {
      const h = this.hearts[i];
      h.y += h.vy * dt;
      h.x += Math.sin(this.engine.elapsed * 3.5 + i) * 14 * dt;
      h.life -= dt;
      if (h.life <= 0) this.hearts.splice(i, 1);
    }
    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 7 * dt;
      p.life -= dt;
      if (p.life <= 0) this.puffs.splice(i, 1);
    }

    if (this.phase === 'wait_clock') {
      this.timer += stepDt;
      const progress = Math.min(1, this.timer / 2.25);
      this.clockMinutes = progress * 45; // 18:30 -> 19:00 -> 19:15

      const tickStep = Math.floor(this.clockMinutes / 15);
      if (tickStep > this.lastTickStep && tickStep <= 3) {
        this.lastTickStep = tickStep;
        sound.playClockTick();
      }

      if (this.timer >= 2.45) {
        this.phase = 'bus_arrive';
        this.timer = 0;
        this.busVisible = true;
        this.busX = this.engine.camera.x + this.engine.viewW + 70;
      }
    } else if (this.phase === 'bus_arrive') {
      this.timer += stepDt;
      const dist = this.busX - this.busTargetX;
      if (dist > 3) {
        const move = Math.min(dist, Math.max(85, dist * 2.5) * stepDt);
        this.busX -= move;
        if (Math.random() < 0.35) {
          this.puffs.push({
            x: this.busX + 94,
            y: this.groundY - 12,
            vx: 24 + Math.random() * 18,
            vy: -16 - Math.random() * 12,
            r: 4,
            life: 0.55,
            maxLife: 0.55,
          });
        }
      } else {
        this.busX = this.busTargetX;
        if (!this.busHonked) {
          this.busHonked = true;
          this.busStoppedTimer = 0;
          sound.playMiniBusHorn();
        }
        this.busStoppedTimer += stepDt;
        if (this.busStoppedTimer >= 0.58) {
          this.phase = 'zelda_exit';
          this.timer = 0;
          this.zeldaVisible = true;
          this.zeldaX = this.busTargetX + 22;
          this.zeldaFacing = -1;
          this.zeldaExpression = 'saskin';
          this.zeldaMoving = true;
          this.enesBubble = null;
          this.zeldaBubble = {
            text: 'Kusura bakma ya buçuğu kaçırdım, otobüs iki saat gelmedi!',
            timer: 2.55,
            duration: 2.55,
          };
        }
      }
    } else if (this.phase === 'zelda_exit') {
      this.timer += stepDt;
      const seatX = this.tableX + 38;
      if (this.zeldaX > seatX) {
        this.zeldaX = Math.max(seatX, this.zeldaX - 95 * stepDt);
        this.zeldaMoving = true;
        this.zeldaWalkCycle += stepDt * 9;
      } else {
        this.zeldaMoving = false;
        this.zeldaWalkCycle = 0;
        this.zeldaExpression = 'mutlu';
        this.showItemsSparkle = true;
      }

      if (this.showItemsSparkle && Math.random() < 0.14) {
        this._spawnMiniHeart();
      }

      if (this.timer >= 2.65) {
        this.phase = 'dialogue';
        this.timer = 0;
        this.zeldaBubble = null;
        this.enesBubble = null;
        this.zeldaExpression = 'mutlu';
        player.setExpression('mutlu', 0);
        this.showItemsSparkle = true;
        this._spawnMiniHeart();
        this._spawnMiniHeart();

        if (!this.dialogueOpened) {
          this.dialogueOpened = true;
          const lines = this.cfg.dialogue || [
            {
              speaker: 'enes',
              expression: 'mutlu',
              zeldaExpression: 'mutlu',
              enesExpression: 'mutlu',
              text: 'Çok güzel eğlenceli bir akşamdı, uzun zamandır bu kadar güldüğümü hatırlamıyorum!',
            },
            {
              speaker: 'zelda',
              expression: 'mutlu',
              zeldaExpression: 'mutlu',
              enesExpression: 'mutlu',
              text: 'Benimm içindee!',
            },
          ];

          if (this.engine.callbacks.onOpenDialogue) {
            this.engine.callbacks.onOpenDialogue(lines, () => {
              this.phase = 'farewell';
              this.timer = 0;
              this.showItemsSparkle = false;
              this.zeldaFacing = -1;
              this.zeldaMoving = false;
              this._spawnMiniHeart();
            });
          } else {
            this.phase = 'farewell';
            this.timer = 0;
          }
        }
      }
    } else if (this.phase === 'dialogue') {
      // Diyalog kartı açıkken arka planda kalpler nazikçe yükselsin
      if (Math.random() < 0.08) {
        this._spawnMiniHeart();
      }
    } else if (this.phase === 'farewell') {
      this.timer += stepDt;
      // Minik belediye otobüsü tek başına tıngır mıngır uzaklaşır; Zelda Enes'le beraber yurtlara yürümeye hazır!
      this.busX += 195 * stepDt;
      const exitX = this.cfg.exitX || this.tableX + 95;
      const targetEnesLeft = exitX - player.w / 2;
      const targetZeldaX = exitX - 54;

      if (player.x < targetEnesLeft) {
        player.x = Math.min(targetEnesLeft, player.x + 155 * stepDt);
        player.facing = 1;
        player.walkCycle += stepDt * 9.5;
      }
      if (Math.abs(this.zeldaX - targetZeldaX) > 3) {
        this.zeldaFacing = targetZeldaX >= this.zeldaX ? 1 : -1;
        this.zeldaMoving = true;
        this.zeldaWalkCycle += stepDt * 9;
        this.zeldaX += Math.sign(targetZeldaX - this.zeldaX) * Math.min(Math.abs(targetZeldaX - this.zeldaX), 130 * stepDt);
      } else {
        this.zeldaMoving = false;
        this.zeldaFacing = 1;
      }

      if (this.timer >= 1.15) {
        this.active = false;
        this.phase = 'done';
        this.busVisible = false;
        this.zeldaVisible = false;
        this.engine.input.reset();
        player.setExpression('normal', 0);
        player.x = targetEnesLeft;
        player.facing = 1;
        sound.setBgmMode('april');
        if (this.engine.activateZeldaFollower) {
          this.engine.activateZeldaFollower(this.zeldaX, this.groundY, 1);
        }
      }
    }
  }

  _spawnMiniHeart() {
    this.hearts.push({
      x: this.tableX + (Math.random() - 0.5) * 76,
      y: this.groundY - 58 - Math.random() * 18,
      vy: -38 - Math.random() * 24,
      size: 11 + Math.random() * 4,
      color: Math.random() > 0.5 ? '#ff7aa8' : '#60a5fa',
      life: 1.5,
      maxLife: 1.5,
    });
  }

  renderWorld(ctx, time) {
    if (!this.active) return;

    // 1. Komik derecede ufak "DÜZCE BELEDİYESİ" belediye otobüsü!
    if (this.busVisible) {
      this._drawTinyDuzceBus(ctx, this.busX, this.groundY, time);
    }

    // Egzoz duman pufçukları
    for (const p of this.puffs) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, (p.life / p.maxLife) * 0.6);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Zelda karakteri (mavi kombini + deniz yıldızı kolyesi + gerçek yüz fotoğrafı!)
    if (this.zeldaVisible) {
      drawCharacterSprite(ctx, {
        charId: 'zelda',
        expression: this.zeldaExpression,
        footX: this.zeldaX,
        footY: this.groundY,
        facing: this.zeldaFacing,
        time,
        onGround: true,
        isMoving: this.zeldaMoving,
        walkCycle: this.zeldaWalkCycle,
        waving: this.phase === 'farewell' && this.timer <= 0.5,
        showHeart: this.phase === 'dialogue',
      });
    }

    // 3. Masanın üstünde hızla dönen bekleme saati (18:30 -> 19:00 -> 19:15)
    if (this.phase === 'wait_clock') {
      this._drawWaitingClock(ctx, this.tableX, this.groundY - 122, time);
    }

    // 4. Masada parlayan Mavi Bileklik & Mavi Çiçek!
    if (this.showItemsSparkle) {
      this._drawTableMemorySparkles(ctx, this.tableX, this.groundY - 56, time);
    }

    // 5. Yükselen minik mavi & pembe kalpler
    for (const h of this.hearts) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, h.life / h.maxLife);
      ctx.translate(h.x, h.y);
      ctx.fillStyle = h.color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      const s = h.size * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.4, 0, -s * 1.3, -s, -s * 0.55, -s);
      ctx.bezierCurveTo(-s * 0.15, -s, 0, -s * 0.65, 0, -s * 0.45);
      ctx.bezierCurveTo(0, -s * 0.65, s * 0.15, -s, s * 0.55, -s);
      ctx.bezierCurveTo(s * 1.3, -s, s * 1.4, 0, 0, s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 6. Konuşma baloncukları (Enes sade beyaz, Zelda pastel pembe!)
    if (this.enesBubble) {
      drawSpeechBubble(
        ctx,
        this.enesBubble,
        this.enesX,
        this.groundY - 98,
        this.engine.camera.x,
        this.engine.viewW,
        'default'
      );
    }
    if (this.zeldaBubble && this.zeldaVisible) {
      drawSpeechBubble(
        ctx,
        this.zeldaBubble,
        this.zeldaX,
        this.groundY - 102,
        this.engine.camera.x,
        this.engine.viewW,
        'zelda'
      );
    }
  }

  renderOverlay(ctx, viewW, viewH) {
    if (!this.active || this.phase === 'dialogue') return;
    ctx.save();
    const label = 'Boşluk / Dokun: Hızlandır ⏩';
    ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
    const pw = ctx.measureText(label).width + 20;
    const ph = 24;
    const px = viewW - pw - 14;
    const py = viewH - 36;

    ctx.fillStyle = 'rgba(30, 26, 48, 0.72)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff9f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px + pw / 2, py + ph / 2 + 0.5);
    ctx.restore();
  }

  _drawWaitingClock(ctx, cx, cy, time) {
    ctx.save();
    const bob = Math.sin(time * 4) * 2.5;
    ctx.translate(cx, cy + bob);

    // Sıcak saat arka halesi
    ctx.fillStyle = 'rgba(255, 232, 168, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, 27, 0, Math.PI * 2);
    ctx.fill();

    // Analog saat kadranı
    ctx.fillStyle = '#fffdf7';
    ctx.strokeStyle = '#7c4d38';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 18:30 -> 19:15 yelkovan & akrep dönüşü
    const totalMins = 30 + this.clockMinutes; // 30 -> 75
    const minAngle = (totalMins / 60) * Math.PI * 2 - Math.PI / 2;
    const hourAngle = ((6 + totalMins / 60) / 12) * Math.PI * 2 - Math.PI / 2;

    ctx.strokeStyle = '#3b241c';
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(hourAngle) * 9, Math.sin(hourAngle) * 9);
    ctx.stroke();

    ctx.strokeStyle = '#e76f51';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(minAngle) * 14, Math.sin(minAngle) * 14);
    ctx.stroke();

    ctx.fillStyle = '#3b241c';
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Dijital saat etiketi: 18:30 -> 19:00 -> 19:15
    const shownMins = Math.floor(totalMins);
    const hh = 18 + Math.floor(shownMins / 60);
    const mm = shownMins % 60;
    const timeStr = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;

    ctx.fillStyle = '#2d1c16';
    ctx.strokeStyle = '#ffd584';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-24, 24, 48, 19, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff5d6';
    ctx.font = '900 11px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(timeStr, 0, 34);

    ctx.restore();
  }

  _drawTinyDuzceBus(ctx, x, groundY, time) {
    ctx.save();
    // Komik derecede ufak, tıngır mıngır zıplayan sevimli belediye otobüsü!
    const chug = this.phase === 'bus_arrive' || this.phase === 'farewell' ? Math.abs(Math.sin(time * 24)) * 2.2 : 0;
    const w = 94;
    const h = 48;
    const y = groundY - h - 7 - chug;

    // Gövde (beyaz + Düzce Belediyesi mavi-turkuaz şerit)
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, [12, 10, 6, 6]);
    ctx.fill();
    ctx.stroke();

    // Alt mavi şerit
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(x + 2, y + 29, w - 4, 13);

    // Minik camlar
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath();
    ctx.roundRect(x + 6, y + 8, 22, 16, 4);
    ctx.roundRect(x + 33, y + 8, 24, 16, 4);
    ctx.roundRect(x + 62, y + 8, 24, 16, 4);
    ctx.fill();

    // Üst küçük tabela
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(x + 14, y - 9, 66, 11, 4);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.font = '900 7.2px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DÜZCE BELEDİYESİ', x + 47, y - 3.2);

    // Gövde şerit yazısı
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 7.5px "Nunito", sans-serif';
    ctx.fillText('MERKEZ • MACKBEAR', x + w / 2, y + 36);

    // Ön far
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(x + 2, y + 35, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Minik tekerlekler
    for (const wx of [x + 20, x + w - 20]) {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.arc(wx, groundY - 8, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(wx, groundY - 8, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawTableMemorySparkles(ctx, cx, cy, time) {
    ctx.save();
    const bob = Math.sin(time * 4) * 3;
    const glowR = 24 + Math.sin(time * 5) * 3;

    // İkisinin arasında parlayan Mavi Bileklik & Mavi Çiçek
    const items = [
      { key: 'mavi_bileklik', x: cx - 18, y: cy + bob, fallback: drawMaviBileklikFallback },
      { key: 'mavi_cicek', x: cx + 18, y: cy - bob, fallback: drawMaviCicekFallback },
    ];

    for (const it of items) {
      ctx.fillStyle = 'rgba(147, 197, 253, 0.36)';
      ctx.beginPath();
      ctx.arc(it.x, it.y, glowR * 0.72, 0, Math.PI * 2);
      ctx.fill();

      const customImg = getStoryObjectImage(it.key);
      if (customImg) {
        ctx.drawImage(customImg, it.x - 16, it.y - 16, 32, 32);
      } else {
        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.scale(0.82, 0.82);
        it.fallback(ctx, 0, 0, time);
        ctx.restore();
      }
    }
    ctx.restore();
  }
}
