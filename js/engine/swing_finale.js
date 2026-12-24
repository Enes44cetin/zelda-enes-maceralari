import { drawCharacterHead } from '../assets.js';
import { sound } from '../audio.js';

// 5. Bölüm Finali — Yıldızlı Gece: Ceviz Ağacı Salıncağı, Ağustos Meteor Yağmuru & 4. Ay WhatsApp Yazışması!
// - Enes kendi elleriyle yaptığı ceviz ağacı salıncağına oturup hafifçe sallanır.
// - Gökyüzünden Ağustos meteor yağmuru (kayan yıldızlar) geçerken 4 samimi 4. Ay mesajı akar.
// - Son mesajda gökyüzünden dev parlak bir yıldız kayar ve bölüm tamamlanır!

export class SwingFinaleController {
  constructor(config, engine) {
    this.cfg = config;
    this.engine = engine;
    this.reset();
  }

  reset() {
    this.active = false;
    this.done = false;
    this.phase = 'idle'; // 'walk' | 'chat' | 'giant_meteor'
    this.timer = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0;
    this.lines = this.cfg.dialogue || [];
    this.swingX = this.cfg.swingX || 6385;
    this.groundY = this.cfg.groundY || 372;
    this.meteors = [];
    this.meteorTimer = 0.6;
    this.giantMeteor = null;
    this.stardust = [];
  }

  get isActive() {
    return this.active;
  }

  checkTrigger(player) {
    if (this.active || this.done) return false;
    const triggerX = this.cfg.triggerX || 6290;
    if (player.x + player.w >= triggerX) {
      this.start(player);
      return true;
    }
    return false;
  }

  start(player) {
    this.active = true;
    this.phase = 'walk';
    this.timer = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0.28;
    this.meteors = [];
    this.giantMeteor = null;
    this.stardust = [];

    this.engine.input.reset();
    this.engine.bubble = null;
    this.engine.npcBubble = null;
    this.engine.queuedBubble = null;
    this.engine.zeldaDm = null;
    this.engine.enesDm = null;

    player.vx = 0;
    player.vy = 0;
    player.onGround = true;
    player.facing = 1;
    player.lean = 0;
    player.setExpression('normal', 0);

    sound.setBgmMode('goynuk_night');
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.add('hidden');
  }

  onUserTapOrNext() {
    if (!this.active || this.advanceCooldown > 0) return;
    if (this.phase !== 'chat') return;

    this.advanceCooldown = 0.28;
    sound.playUiTap();
    this.lineIndex += 1;
    if (this.lineIndex >= this.lines.length) {
      this._triggerGiantMeteor();
    }
  }

  _triggerGiantMeteor() {
    this.phase = 'giant_meteor';
    this.timer = 0;
    this.giantMeteor = { progress: 0 };
    sound.playMeteorWish();
  }

  update(dt, player, input) {
    if (!this.active) return;

    if (this.advanceCooldown > 0) {
      this.advanceCooldown = Math.max(0, this.advanceCooldown - dt);
    }
    if (input.consumeJumpPressed()) {
      this.onUserTapOrNext();
    }

    // Kamerayı ceviz ağacı & yıldızlı meteor gökyüzünü geniş gösterecek açıya çek
    const targetCam = Math.max(
      0,
      Math.min(this.engine.level.width - this.engine.viewW, this.swingX - this.engine.viewW * 0.42)
    );
    this.engine.camera.x += (targetCam - this.engine.camera.x) * Math.min(1, dt * 3.5);

    // Ağustos meteor yağmuru (kayan yıldızlar!)
    this.meteorTimer -= dt;
    if (this.meteorTimer <= 0) {
      this.meteorTimer = 1.25 + Math.random() * 1.1;
      this.meteors.push({
        x: 0.1 + Math.random() * 0.65,
        y: 0.06 + Math.random() * 0.28,
        progress: 0,
        speed: 0.95 + Math.random() * 0.45,
        len: 65 + Math.random() * 45,
      });
    }
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      this.meteors[i].progress += dt * this.meteors[i].speed;
      if (this.meteors[i].progress >= 1.1) this.meteors.splice(i, 1);
    }

    // Yıldız tozu parçacıkları
    for (let i = this.stardust.length - 1; i >= 0; i--) {
      const s = this.stardust[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) this.stardust.splice(i, 1);
    }

    if (this.phase === 'walk') {
      const targetLeft = this.swingX + 32 - player.w / 2;
      const dx = targetLeft - player.x;
      if (Math.abs(dx) > 4) {
        player.x += Math.sign(dx) * Math.min(Math.abs(dx), 145 * dt);
        player.y = this.groundY - player.h;
        player.facing = 1;
        player.walkCycle += dt * 8.5;
      } else {
        player.x = targetLeft;
        player.y = this.groundY - player.h;
        this.phase = 'chat';
        this.timer = 0;
        this.advanceCooldown = 0.35;
        // Enes salıncağa oturduğu an 3. Özel Anı Objesi ("Ahşap Salıncak") yıldız parıltısıyla otomatik toplanır!
        if (this.engine.collectSwingMemory) {
          this.engine.collectSwingMemory(this.swingX + 34, this.groundY - 62);
        }
      }
    } else if (this.phase === 'giant_meteor') {
      this.timer += dt;
      if (this.giantMeteor) {
        this.giantMeteor.progress = Math.min(1.2, this.giantMeteor.progress + dt * 0.72);
        if (this.giantMeteor.progress < 1.0 && Math.random() < 0.75) {
          const mx = this.giantMeteor.progress * this.engine.viewW;
          const my = 46 + this.giantMeteor.progress * 115;
          this.stardust.push({
            x: mx,
            y: my,
            vx: -30 - Math.random() * 45,
            vy: 14 + Math.random() * 28,
            size: 2.5 + Math.random() * 3.5,
            color: Math.random() > 0.4 ? '#fef08a' : '#bae6fd',
            life: 0.9,
            maxLife: 0.9,
          });
        }
      }
      if (this.timer >= 2.2) {
        this.active = false;
        this.done = true;
        this.engine.levelFinished = true;
        const touchEl = document.getElementById('touch-controls');
        if (touchEl) touchEl.classList.remove('hidden');
        if (this.engine.callbacks.onLevelComplete) {
          this.engine.paused = true;
          this.engine.callbacks.onLevelComplete({
            level: this.engine.level,
            stars: this.engine.starsCollected,
            score: this.engine.score,
          });
        }
      }
    }
  }

  /**
   * Ceviz ağacı salıncağında hafifçe sallanan Enes çizimi!
   */
  renderWorld(ctx, time) {
    if (!this.active || this.phase === 'walk') return;

    const pivotX = this.swingX + 34;
    const pivotY = this.groundY - 164;
    const angle = Math.sin(time * 1.95) * 0.2;
    const expr = this.lineIndex >= 2 || this.phase === 'giant_meteor' ? 'mutlu' : 'normal';

    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(angle);

    // Salıncak halatları (oturma tahtası chat kartının üstünde net görünür!)
    ctx.strokeStyle = '#d6b27c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-15, 0);
    ctx.lineTo(-15, 106);
    ctx.moveTo(15, 0);
    ctx.lineTo(15, 106);
    ctx.stroke();

    // Ahşap salıncak tahtası
    ctx.fillStyle = '#9a633c';
    ctx.strokeStyle = '#5c3720';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-24, 102, 48, 9, 4);
    ctx.fill();
    ctx.stroke();

    // Salıncakta doğal dizden bükülmüş & aşağı sarkan bacaklarla sallanan Enes!
    const kneeLag = Math.sin(time * 1.95 - 0.55) * 5.2;
    ctx.strokeStyle = '#171922';
    ctx.lineWidth = 7.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Sol bacak (oturak -> diz -> sarkan ayak)
    ctx.beginPath();
    ctx.moveTo(-7, 102);
    ctx.lineTo(-2, 108);
    ctx.lineTo(-4 + kneeLag, 124);
    // Sağ bacak
    ctx.moveTo(7, 102);
    ctx.lineTo(12, 108);
    ctx.lineTo(10 + kneeLag, 124);
    ctx.stroke();

    // Beyaz tabanlı şık spor ayakkabılar (doğal sallanır)
    for (const [sx, sy] of [[-2 + kneeLag, 126], [12 + kneeLag, 126]]) {
      ctx.fillStyle = '#f7f9fc';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 1, 6.8, 2.8, kneeLag * 0.03, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#252936';
      ctx.beginPath();
      ctx.ellipse(sx, sy - 0.8, 6.4, 3, kneeLag * 0.03, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    // Siyah kapüşonlu sweatshirt gövde + bağcıklar
    ctx.fillStyle = '#1f222b';
    ctx.strokeStyle = 'rgba(210, 225, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-14, 74, 28, 29, 8);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-3.5, 76);
    ctx.lineTo(-4.2, 85);
    ctx.moveTo(3.5, 76);
    ctx.lineTo(4.2, 85);
    ctx.stroke();

    // Halat tutan sol el & telefon tutan sağ el
    ctx.strokeStyle = '#1f222b';
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(-12, 82);
    ctx.lineTo(-15, 88);
    ctx.moveTo(12, 82);
    ctx.lineTo(18, 88);
    ctx.stroke();
    ctx.fillStyle = '#f9d8be';
    ctx.beginPath();
    ctx.arc(-15, 88, 3.2, 0, Math.PI * 2);
    ctx.arc(18, 88, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Elinde parlayan WhatsApp telefonu
    ctx.fillStyle = 'rgba(134, 239, 172, 0.35)';
    ctx.beginPath();
    ctx.arc(22, 85, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(19, 80, 6, 10);
    ctx.fillStyle = '#dcfce7';
    ctx.fillRect(20, 81, 4, 8);

    // Enes gerçek sticker kafası
    drawCharacterHead(ctx, 'enes', expr, 0, 53, 24.5, 1, {
      showDecor: false,
      headTilt: angle * 0.45,
    });

    ctx.restore();
  }

  /**
   * Ekran üstü Ağustos Meteor Yağmuru, Dev Kayan Yıldız & 4. Ay WhatsApp Yazışması!
   */
  renderOverlay(ctx, viewW, viewH, time) {
    if (!this.active) return;

    ctx.save();

    // 1. Ağustos meteor yağmuru (kayan yıldızlar)
    for (const m of this.meteors) {
      const alpha = Math.sin(Math.min(1, m.progress) * Math.PI);
      const x = m.x * viewW + m.progress * 170;
      const y = m.y * viewH + m.progress * 72;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha * 0.92);
      const grad = ctx.createLinearGradient(x - m.len, y - m.len * 0.42, x, y);
      grad.addColorStop(0, 'rgba(255, 250, 224, 0)');
      grad.addColorStop(1, 'rgba(255, 252, 236, 0.98)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - m.len, y - m.len * 0.42);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = '#fffdf0';
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Finaldeki DEV parlak kayan yıldız!
    if (this.giantMeteor && this.giantMeteor.progress < 1.15) {
      const p = this.giantMeteor.progress;
      const gx = p * (viewW + 60) - 30;
      const gy = 44 + p * 120;
      const grad = ctx.createLinearGradient(gx - 200, gy - 68, gx, gy);
      grad.addColorStop(0, 'rgba(254, 240, 138, 0)');
      grad.addColorStop(0.65, 'rgba(254, 240, 138, 0.65)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 1)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 5.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx - 200, gy - 68);
      ctx.lineTo(gx, gy);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(gx, gy, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const s of this.stardust) {
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. 4. Ay WhatsApp Yazışma Kartı (chat fazında)
    if (this.phase === 'chat') {
      this._drawWhatsappChatCard(ctx, viewW, viewH, time);
    }

    ctx.restore();
  }

  _drawWhatsappChatCard(ctx, viewW, viewH, time) {
    const line = this.lines[this.lineIndex];
    if (!line) return;
    const isEnes = line.speaker === 'enes';

    // Üst zarif "21 Ağustos • 4. Ayımız ❤️" rozeti
    const pillW = 216;
    ctx.fillStyle = 'rgba(13, 25, 48, 0.85)';
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.72)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect((viewW - pillW) / 2, 50, pillW, 28, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#dcfce7';
    ctx.font = '900 11.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💬 21 Ağustos • 4. Ayımız ❤️', viewW / 2, 64.5);

    // Alt kompakt WhatsApp mesaj kartı
    const cardW = Math.min(viewW - 28, 620);
    const cardH = 104;
    const cardX = (viewW - cardW) / 2;
    const cardY = viewH - cardH - 14;

    ctx.fillStyle = isEnes ? 'rgba(236, 253, 245, 0.97)' : 'rgba(255, 247, 251, 0.97)';
    ctx.strokeStyle = isEnes ? '#22c55e' : '#f472b6';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 22);
    ctx.fill();
    ctx.stroke();

    drawCharacterHead(
      ctx,
      isEnes ? 'enes' : 'zelda',
      line.expression || 'mutlu',
      cardX + 42,
      cardY + cardH / 2 + 1,
      24,
      1,
      { showDecor: false, framed: true, noShadow: true }
    );

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isEnes ? '#15803d' : '#be185d';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.fillText(isEnes ? 'Enes  •  WhatsApp ✓✓' : 'Zelda  •  WhatsApp ❤️', cardX + 80, cardY + 21);

    ctx.fillStyle = '#1e293b';
    ctx.font = '800 13.8px "Nunito", "Segoe UI", "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    const rows = this._wrapText(ctx, line.text, cardW - 102);
    rows.slice(0, 3).forEach((row, idx) => {
      ctx.fillText(row, cardX + 80, cardY + 43 + idx * 18);
    });

    const isLast = this.lineIndex === this.lines.length - 1;
    const btnLabel = isLast ? '4. Ayımız Kutlu Olsun ✨' : 'Devam →';
    ctx.font = '900 11.2px "Nunito", sans-serif';
    const btnW = ctx.measureText(btnLabel).width + 22;
    const btnH = 26;
    const btnX = cardX + cardW - btnW - 14;
    const btnY = cardY + cardH - btnH - 10;

    ctx.fillStyle = isEnes ? '#22c55e' : '#ec4899';
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH, 13);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(btnLabel, btnX + btnW / 2, btnY + btnH / 2 + 0.5);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.font = '800 11px "Nunito", sans-serif';
    ctx.fillText(`${this.lineIndex + 1} / ${this.lines.length}`, btnX - 10, btnY + btnH / 2 + 0.5);
  }

  _wrapText(ctx, text, maxWidth) {
    const words = String(text).split(' ');
    const rows = [];
    let current = '';
    for (const w of words) {
      const next = current ? `${current} ${w}` : w;
      if (ctx.measureText(next).width <= maxWidth) {
        current = next;
      } else {
        if (current) rows.push(current);
        current = w;
      }
    }
    if (current) rows.push(current);
    return rows;
  }
}
