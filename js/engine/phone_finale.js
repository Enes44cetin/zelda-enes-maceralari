import { drawCharacterHead } from '../assets.js';
import { drawGoldStarfishNecklace } from './player.js';
import { sound } from '../audio.js';

// 4. Bölüm Finali — Zelda'nın Sahildeki Kendi Yeri & Normal Sesli Telefon Görüşmesi!
// - Zelda kalabalıktan uzak kayalık köşesine oturup ay ışıklı yakamoz denizini izler.
// - Telefonu çalar ("Enes arıyor... 📞"); açılınca görüntülü değil, sade ve şık bir sesli arama
//   arayüzü (Enes'in yüz ikonu, canlı arama sayacı 00:01 ve hareketli ses dalgaları) eşliğinde
//   6 samimi replik akar.
// - Konuşma bitince yıldız & yakamoz parıltılarıyla bölüm tamamlanır!

export class PhoneFinaleController {
  constructor(config, engine) {
    this.cfg = config;
    this.engine = engine;
    this.reset();
  }

  reset() {
    this.active = false;
    this.done = false;
    this.phase = 'idle'; // 'walk_to_seat' | 'ringing' | 'call' | 'outro'
    this.timer = 0;
    this.ringRepeatDone = false;
    this.callSeconds = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0;
    this.lines = this.cfg.dialogue || [];
    this.seatX = this.cfg.seatX || 6208;
    this.groundY = this.cfg.groundY || 372;
    this.sparkles = [];
  }

  get isActive() {
    return this.active;
  }

  checkTrigger(player) {
    if (this.active || this.done) return false;
    const triggerX = this.cfg.triggerX || 6135;
    if (player.x + player.w >= triggerX) {
      this.start(player);
      return true;
    }
    return false;
  }

  start(player) {
    this.active = true;
    this.phase = 'walk_to_seat';
    this.timer = 0;
    this.ringRepeatDone = false;
    this.callSeconds = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0.25;
    this.sparkles = [];

    this.engine.input.reset();
    this.engine.bubble = null;
    this.engine.npcBubble = null;
    this.engine.queuedBubble = null;
    this.engine.zeldaDm = null;
    this.engine.enesDm = null;

    player.vehicle = null;
    player.vx = 0;
    player.vy = 0;
    player.onGround = true;
    player.facing = 1;
    player.lean = 0;
    // Yıldızlı gece olduğu için gözlüğü kenara alır, sadece imza altın kolyesi parlar!
    player.accessory = null;
    player.setExpression('mutlu', 0);

    // Telefon görüşmesi başlarken etraftaki tüm yarasalar sakin atmosfer için uçup gider!
    for (const h of this.engine.hazards || []) {
      if (h.type === 'sunset_bat') {
        h.defeated = true;
        h.fadeTimer = 0;
      }
    }

    sound.setBgmMode('sinop_night');
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.add('hidden');
  }

  onUserTapOrNext() {
    if (!this.active || this.advanceCooldown > 0) return;

    if (this.phase === 'ringing') {
      this._answerCall();
      return;
    }

    if (this.phase === 'call') {
      this.advanceCooldown = 0.26;
      sound.playUiTap();
      this.lineIndex += 1;
      if (this.lineIndex >= this.lines.length) {
        this._finishCall();
      }
    }
  }

  _answerCall() {
    this.phase = 'call';
    this.timer = 0;
    this.callSeconds = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0.35;
    sound.playClick();
  }

  _finishCall() {
    this.phase = 'outro';
    this.timer = 0;
    sound.playWin();
    // Yıldız & yakamoz parıltıları
    for (let i = 0; i < 42; i++) {
      this.sparkles.push({
        x: this.seatX - 90 + Math.random() * 440,
        y: 80 + Math.random() * 270,
        vx: (Math.random() - 0.5) * 28,
        vy: -18 - Math.random() * 34,
        size: 4 + Math.random() * 4.5,
        color: i % 3 === 0 ? '#fff5c0' : i % 3 === 1 ? '#bae6fd' : '#ffd55a',
        phase: Math.random() * Math.PI * 2,
        life: 1.7 + Math.random() * 0.7,
        maxLife: 2.4,
      });
    }
  }

  update(dt, player, input) {
    if (!this.active) return;

    if (this.advanceCooldown > 0) {
      this.advanceCooldown = Math.max(0, this.advanceCooldown - dt);
    }

    if (input.consumeJumpPressed()) {
      this.onUserTapOrNext();
    }

    // Kamerayı Zelda'nın sol-ortada, ay ışıklı yakamozun sağda parlayacağı açıya yumuşakça çek
    const targetCamX = Math.max(
      0,
      Math.min(this.engine.level.width - this.engine.viewW, this.seatX - this.engine.viewW * 0.32)
    );
    this.engine.camera.x += (targetCamX - this.engine.camera.x) * Math.min(1, dt * 3.8);

    // Parıltıları güncelle
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const sp = this.sparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) this.sparkles.splice(i, 1);
    }

    if (this.phase === 'walk_to_seat') {
      const targetLeft = this.seatX - player.w / 2;
      const dx = targetLeft - player.x;
      if (Math.abs(dx) > 3) {
        const step = Math.min(Math.abs(dx), 140 * dt);
        player.x += Math.sign(dx) * step;
        player.y = this.groundY - player.h;
        player.facing = 1;
        player.walkCycle += dt * 8.5;
      } else {
        player.x = targetLeft;
        player.y = this.groundY - player.h;
        player.walkCycle = 0;
        this.timer += dt;
        if (this.timer >= 0.75) {
          this.phase = 'ringing';
          this.timer = 0;
          this.ringRepeatDone = false;
          this.advanceCooldown = 0.25;
          sound.playPhoneRing();
        }
      }
    } else if (this.phase === 'ringing') {
      this.timer += dt;
      if (this.timer >= 1.35 && !this.ringRepeatDone) {
        this.ringRepeatDone = true;
        sound.playPhoneRing();
      }
      // Oyuncu dokunmazsa ~2.5 sn sonra huzurla otomatik açılır
      if (this.timer >= 2.55) {
        this._answerCall();
      }
    } else if (this.phase === 'call') {
      this.callSeconds += dt;
    } else if (this.phase === 'outro') {
      this.timer += dt;
      if (this.timer >= 1.75) {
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
   * Zelda oturma kayasında denize karşı oturup telefonla konuşurken çizilir!
   */
  renderWorld(ctx, time) {
    if (!this.active) return;

    // Zelda oturma pozuna geçtiğinde (ringing / call / outro) özel huzurlu oturma çizimi
    if (this.phase !== 'walk_to_seat') {
      this._drawSeatedZelda(ctx, this.seatX, this.groundY - 22, time);
    }

    // Final yıldız & yakamoz parıltıları
    for (const sp of this.sparkles) {
      const a = Math.max(0, Math.min(1, sp.life / sp.maxLife));
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(sp.x, sp.y);
      ctx.rotate(time * 2.5 + sp.phase);
      const r = sp.size;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.28, -r * 0.28);
      ctx.lineTo(r, 0);
      ctx.lineTo(r * 0.28, r * 0.28);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.28, r * 0.28);
      ctx.lineTo(-r, 0);
      ctx.lineTo(-r * 0.28, -r * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  _drawSeatedZelda(ctx, x, seatTopY, time) {
    ctx.save();
    const breath = Math.sin(time * 2.5) * 1.1;
    ctx.translate(x, seatTopY);

    // Koyu pantolonlu öne uzanmış oturma bacakları + spor ayakkabılar
    ctx.strokeStyle = '#1d2d4f';
    ctx.lineWidth = 8.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(14, -2);
    ctx.lineTo(19, 16);
    ctx.moveTo(2, 0);
    ctx.lineTo(20, 0);
    ctx.lineTo(25, 17);
    ctx.stroke();

    // Ayakkabılar
    for (const [sx, sy] of [[21, 18], [27, 19]]) {
      ctx.fillStyle = '#f6f9ff';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 1, 7.2, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2c548a';
      ctx.beginPath();
      ctx.ellipse(sx, sy - 0.8, 6.8, 3.2, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    // Beyaz iç tişört + mavi açık ceket (otururken hafif arkaya dökülen)
    const torsoTopY = -28 - breath;
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath();
    ctx.roundRect(-10, torsoTopY + 1, 20, 23, 6);
    ctx.fill();

    ctx.fillStyle = '#3a84cc';
    ctx.strokeStyle = '#dff1ff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-14, torsoTopY + 1, 8, 25, 4);
    ctx.roundRect(6, torsoTopY + 1, 8, 25, 4);
    ctx.fill();
    ctx.stroke();

    // Zelda'nın hiç çıkarmadığı imza altın deniz yıldızı kolyesi (ay ışığında parlar!)
    drawGoldStarfishNecklace(ctx, 0, torsoTopY + 2.6, time, 1.0, Math.sin(time * 1.9) * 0.25);

    // Telefon tutan kol (kulağına yakın sesli arama pozu!)
    const holdingPhone = this.phase === 'call' || this.phase === 'ringing';
    ctx.strokeStyle = '#3a84cc';
    ctx.lineWidth = 6.2;
    ctx.beginPath();
    if (holdingPhone) {
      ctx.moveTo(10, torsoTopY + 6);
      ctx.lineTo(17, torsoTopY - 4);
      ctx.moveTo(-10, torsoTopY + 6);
      ctx.lineTo(-14, torsoTopY + 20);
    } else {
      ctx.moveTo(10, torsoTopY + 6);
      ctx.lineTo(15, torsoTopY + 20);
      ctx.moveTo(-10, torsoTopY + 6);
      ctx.lineTo(-14, torsoTopY + 20);
    }
    ctx.stroke();

    // Kulağında minik sesli telefon
    if (holdingPhone) {
      const vibrate = this.phase === 'ringing' ? Math.sin(time * 42) * 1.5 : 0;
      ctx.save();
      ctx.translate(18 + vibrate, torsoTopY - 9);
      ctx.rotate(-0.22);
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-3.4, -6, 6.8, 12, 1.8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = this.phase === 'ringing' ? '#86efac' : '#bae6fd';
      ctx.fillRect(-2.3, -4.6, 4.6, 8.8);
      ctx.restore();
    }

    // Boyun & Zelda'nın gerçek yüz sticker'ı (mutlu, huzurlu!)
    ctx.fillStyle = '#ffe1cc';
    ctx.beginPath();
    ctx.roundRect(-4.5, torsoTopY - 4, 9, 6.5, 3);
    ctx.fill();

    drawCharacterHead(ctx, 'zelda', 'mutlu', 0, torsoTopY - 24, 25.5, 1, {
      showDecor: false,
      mirrorWithFacing: false,
      headTilt: 0.04,
    });

    ctx.restore();
  }

  /**
   * Ekran üstü şık, sade Sesli Telefon Araması arayüzü (Görüntülü değil!).
   */
  renderOverlay(ctx, viewW, viewH, time) {
    if (!this.active) return;

    if (this.phase === 'ringing') {
      this._drawIncomingVoiceCall(ctx, viewW, viewH, time);
    } else if (this.phase === 'call') {
      this._drawActiveVoiceCall(ctx, viewW, viewH, time);
    }
  }

  _drawIncomingVoiceCall(ctx, viewW, viewH, time) {
    ctx.save();
    const cardW = Math.min(viewW - 36, 320);
    const cardH = 88;
    const cx = viewW * 0.6;
    const x = Math.max(18, Math.min(viewW - cardW - 18, cx - cardW / 2));
    const y = 62;

    // Yarı saydam koyu cam telefon kartı
    ctx.fillStyle = 'rgba(15, 23, 46, 0.88)';
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.82)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 22);
    ctx.fill();
    ctx.stroke();

    // Titreşen yeşil arama dalgası halkası + Enes'in gerçek yüz ikonu
    const avX = x + 44;
    const avY = y + cardH / 2;
    const ringPulse = (time * 1.4) % 1;
    ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - ringPulse) * 0.7})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(avX, avY, 24 + ringPulse * 14, 0, Math.PI * 2);
    ctx.stroke();

    drawCharacterHead(ctx, 'enes', 'mutlu', avX, avY + 1, 22, 1, {
      showDecor: false,
      framed: true,
      noShadow: true,
    });

    // "Enes arıyor... 📞"
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#86efac';
    ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('SESLİ ARAMA', x + 80, y + 24);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 16px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('Enes arıyor... 📞', x + 80, y + 45);

    ctx.fillStyle = 'rgba(226, 232, 240, 0.82)';
    ctx.font = '700 11px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('Açmak için dokun veya Boşluk’a bas', x + 80, y + 66);

    ctx.restore();
  }

  _drawActiveVoiceCall(ctx, viewW, viewH, time) {
    const line = this.lines[this.lineIndex];
    if (!line) return;
    const isEnes = line.speaker === 'enes';

    ctx.save();

    // 1. Üst sade Sesli Arama Durum Çubuğu (Enes yüz ikonu + canlı sayaç + hareketli ses dalgaları!)
    const topW = Math.min(viewW - 36, 340);
    const topH = 54;
    const topX = (viewW - topW) / 2;
    const topY = 52;

    ctx.fillStyle = 'rgba(13, 22, 46, 0.86)';
    ctx.strokeStyle = isEnes ? 'rgba(125, 211, 252, 0.78)' : 'rgba(249, 168, 212, 0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(topX, topY, topW, topH, 27);
    ctx.fill();
    ctx.stroke();

    // Enes yüz ikonu
    drawCharacterHead(ctx, 'enes', 'mutlu', topX + 29, topY + topH / 2 + 1, 18, 1, {
      showDecor: false,
      framed: true,
      noShadow: true,
    });

    // İsim + canlı arama süresi sayacı (00:01...)
    const sec = Math.max(1, Math.floor(this.callSeconds) + 1);
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 13.5px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('Enes', topX + 58, topY + 20);

    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(topX + 62, topY + 37, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(`Sesli Arama • ${mm}:${ss}`, topX + 71, topY + 37);

    // Konuşurken hareket eden 7'li minik ses dalgası çubukları!
    const waveRight = topX + topW - 20;
    const barColor = isEnes ? '#7dd3fc' : '#f9a8d4';
    for (let i = 0; i < 7; i++) {
      const bx = waveRight - i * 6.5;
      const amp = 4 + Math.abs(Math.sin(time * 9.5 + i * 1.15)) * 14;
      ctx.fillStyle = barColor;
      ctx.beginPath();
      ctx.roundRect(bx - 2, topY + topH / 2 - amp / 2, 3.6, amp, 2);
      ctx.fill();
    }

    // 2. Alt kompakt ve mobil-okunaklı sohbet kartı
    const cardW = Math.min(viewW - 28, 620);
    const cardH = 104;
    const cardX = (viewW - cardW) / 2;
    const cardY = viewH - cardH - 14;

    ctx.fillStyle = 'rgba(255, 251, 246, 0.96)';
    ctx.strokeStyle = isEnes ? '#5fb4f2' : '#ff8eb3';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 22);
    ctx.fill();
    ctx.stroke();

    // Konuşan karakterin küçük gerçek yüz sticker'ı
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

    // Konuşan adı rozeti
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isEnes ? '#0369a1' : '#be185d';
    ctx.font = '900 12.5px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(isEnes ? 'Enes  📞' : 'Zelda  🌙', cardX + 80, cardY + 22);

    // Replik metni (otomatik satır kırma — telefon yatay ekranda taşmaz!)
    ctx.fillStyle = '#25263d';
    ctx.font = '800 13.8px "Nunito", "Segoe UI", sans-serif';
    const maxTextW = cardW - 102;
    const wrapped = this._wrapText(ctx, line.text, maxTextW);
    wrapped.slice(0, 3).forEach((row, idx) => {
      ctx.fillText(row, cardX + 80, cardY + 44 + idx * 18);
    });

    // Sağ alt sıra bilgisi & Devam düğmesi görünümü
    const isLast = this.lineIndex === this.lines.length - 1;
    const btnLabel = isLast ? 'Harika ✨' : 'Devam →';
    ctx.font = '900 11.5px "Nunito", "Segoe UI", sans-serif';
    const btnW = ctx.measureText(btnLabel).width + 24;
    const btnH = 26;
    const btnX = cardX + cardW - btnW - 14;
    const btnY = cardY + cardH - btnH - 10;

    const btnGrad = ctx.createLinearGradient(btnX, btnY, btnX + btnW, btnY + btnH);
    btnGrad.addColorStop(0, '#ff8e7e');
    btnGrad.addColorStop(1, '#ffb36b');
    ctx.fillStyle = btnGrad;
    ctx.beginPath();
    ctx.roundRect(btnX, btnY, btnW, btnH, 13);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(btnLabel, btnX + btnW / 2, btnY + btnH / 2 + 0.5);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#64748b';
    ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(`${this.lineIndex + 1} / ${this.lines.length}`, btnX - 12, btnY + btnH / 2 + 0.5);

    ctx.restore();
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
