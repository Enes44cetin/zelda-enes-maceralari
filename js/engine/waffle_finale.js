import { drawCharacterHead, getStoryObjectImage } from '../assets.js';
import { drawGoldStarfishNecklace } from './player.js';
import { sound } from '../audio.js';

// 6. Bölüm 4. Etap Finali — 21 Ekim Berrak Sonbahar Akşamı & 6. Ay @ WAFFLE KITCHEN!
// - Hava KESİNLİKLE YAĞMURSUZ: berrak yıldızlı sonbahar gecesi, sıcak sokak lambaları.
// - Zelda cam kenarındaki masada elinde pembe kağıtlı kasımpatı buketiyle bekleyen Enes'e ulaşır.
// - Enes buketi uzatır -> 3. Özel Anı Objesi ("Pembe Kağıtlı Kasımpatı Buketi") otomatik toplanır!
// - 4. replikten sonra ekranın ortasında Açık Yeşil 2 Sayfalık El Yapımı Anı Kartı interaktif açılır!
// - Kart kapatılınca son 3 replik akar, masaya sıcak waffle gelir ve yıldızlı gecede bölüm biter!

export class WaffleFinaleController {
  constructor(config, engine) {
    this.cfg = config;
    this.engine = engine;

    this.cardOverlay = document.getElementById('green-card-overlay');
    this.collageCanvas = document.getElementById('green-card-collage');
    this.cardCloseBtn = document.getElementById('btn-green-card-close');
    if (this.cardCloseBtn) {
      this.cardCloseBtn.addEventListener('click', () => this._onCloseGreenCard());
    }

    this.reset();
  }

  reset() {
    this.active = false;
    this.done = false;
    this.phase = 'idle'; // 'walk' | 'chat' | 'green_card' | 'outro'
    this.timer = 0;
    this.lineIndex = 0;
    this.advanceCooldown = 0;
    this.cardShown = false;
    this.waffleServed = false;
    this.lines = this.cfg.dialogue || [];
    this.tableX = this.cfg.tableX || 6240;
    this.groundY = this.cfg.groundY || 372;
    this.hearts = [];
    if (this.cardOverlay) this.cardOverlay.classList.add('hidden');
  }

  get isActive() {
    return this.active;
  }

  checkTrigger(player) {
    if (this.active || this.done) return false;
    const triggerX = this.cfg.triggerX || 6090;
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
    this.advanceCooldown = 0.3;
    this.cardShown = false;
    this.waffleServed = false;
    this.hearts = [];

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
    player.shoeColorOverride = '#f8fafc';
    player.setExpression('mutlu', 0);

    sound.setBgmMode('waffle_warm');
    const touchEl = document.getElementById('touch-controls');
    if (touchEl) touchEl.classList.add('hidden');
    if (this.engine.actionBtnEl) this.engine.actionBtnEl.classList.add('hidden');
  }

  onUserTapOrNext() {
    if (!this.active || this.advanceCooldown > 0) return;
    if (this.phase !== 'chat') return;

    const currentLine = this.lines[this.lineIndex];
    // 4. replik ("bi dur açıp bakma hemen, al bakalım elimle yaptım bunu") sonrası Yeşil Kart açılır!
    if (currentLine && currentLine.openGreenCard && !this.cardShown) {
      this._openGreenCard();
      return;
    }

    this.advanceCooldown = 0.26;
    sound.playUiTap();
    this.lineIndex += 1;

    if (this.lineIndex >= 5 && !this.waffleServed) {
      this.waffleServed = true;
      sound.playCoin();
    }

    if (this.lineIndex >= this.lines.length) {
      this.phase = 'outro';
      this.timer = 0;
      sound.playWin();
      this.engine.spawnConfetti(this.tableX, this.groundY - 90, 52);
    }
  }

  _openGreenCard() {
    this.cardShown = true;
    this.phase = 'green_card';
    sound.playCardFlip();
    this._renderCollageCanvas();
    if (this.cardOverlay) {
      this.cardOverlay.classList.remove('hidden');
    }
  }

  _onCloseGreenCard() {
    if (!this.active || this.phase !== 'green_card') return;
    sound.playUiTap();
    if (this.cardOverlay) {
      this.cardOverlay.classList.add('hidden');
    }
    this.phase = 'chat';
    this.lineIndex += 1;
    this.waffleServed = true;
    this.advanceCooldown = 0.28;
  }

  _renderCollageCanvas() {
    if (!this.collageCanvas) return;
    const ctx = this.collageCanvas.getContext('2d');
    const w = this.collageCanvas.width;
    const h = this.collageCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // El yapımı nane yeşili kağıt dokulu kolaj zemini
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#d1fae5');
    bg.addColorStop(1, '#a7f3d0');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 16);
    ctx.fill();

    // İnce kağıt nokta deseni
    ctx.fillStyle = 'rgba(22, 163, 74, 0.1)';
    for (let gy = 18; gy < h - 12; gy += 22) {
      for (let gx = 18; gx < w - 12; gx += 22) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Sol büyük polaroid fotoğraf (Zelda)
    ctx.save();
    ctx.translate(w * 0.29, h * 0.52);
    ctx.rotate(-0.09);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(-56, -64, 118, 136);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 2;
    ctx.fillRect(-58, -68, 116, 134);
    ctx.strokeRect(-58, -68, 116, 134);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(-50, -60, 100, 94);
    drawCharacterHead(ctx, 'zelda', 'mutlu', 0, -6, 33, 1, { showDecor: false, noShadow: true });
    drawGoldStarfishNecklace(ctx, 0, 23, 1.2, 1.05, 0);
    // Üst sarı washi bant
    ctx.fillStyle = 'rgba(251, 191, 36, 0.78)';
    ctx.fillRect(-22, -74, 44, 12);
    ctx.fillStyle = '#15803d';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Zelda ⭐', 0, 52);
    ctx.restore();

    // Sağ büyük polaroid fotoğraf (Enes)
    ctx.save();
    ctx.translate(w * 0.71, h * 0.53);
    ctx.rotate(0.08);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(-56, -64, 118, 136);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 2;
    ctx.fillRect(-58, -68, 116, 134);
    ctx.strokeRect(-58, -68, 116, 134);
    ctx.fillStyle = '#fce7f3';
    ctx.fillRect(-50, -60, 100, 94);
    drawCharacterHead(ctx, 'enes', 'mutlu', 0, -6, 33, -1, { showDecor: false, noShadow: true });
    // Üst pembe washi bant
    ctx.fillStyle = 'rgba(244, 114, 182, 0.75)';
    ctx.fillRect(-22, -74, 44, 12);
    ctx.fillStyle = '#15803d';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Enes 🦭', 0, 52);
    ctx.restore();

    // Ortada kalp & alt ortada minik anı kartı süsü
    const cardImg = getStoryObjectImage('yesil_ani_karti');
    if (cardImg) {
      ctx.drawImage(cardImg, w / 2 - 20, h - 46, 40, 40);
    }
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❤️', w / 2, 36);
  }

  update(dt, player, input) {
    if (!this.active) return;

    if (this.advanceCooldown > 0) {
      this.advanceCooldown = Math.max(0, this.advanceCooldown - dt);
    }
    if (this.phase === 'chat' && input.consumeJumpPressed()) {
      this.onUserTapOrNext();
    }

    // Kamerayı Waffle Kitchen vitrinini ve berrak yıldızlı geceyi geniş gösterecek açıya odakla
    const targetCam = Math.max(
      0,
      Math.min(this.engine.level.width - this.engine.viewW, this.tableX - this.engine.viewW * 0.5)
    );
    this.engine.camera.x += (targetCam - this.engine.camera.x) * Math.min(1, dt * 3.4);

    // Uçuşan sıcak kalpler
    if (this.phase !== 'walk' && Math.random() < dt * 2.2) {
      this.hearts.push({
        x: this.tableX + (Math.random() - 0.5) * 76,
        y: this.groundY - 76,
        vy: -24 - Math.random() * 16,
        life: 1.7,
        maxLife: 1.7,
      });
    }
    for (let i = this.hearts.length - 1; i >= 0; i--) {
      this.hearts[i].y += this.hearts[i].vy * dt;
      this.hearts[i].life -= dt;
      if (this.hearts[i].life <= 0) this.hearts.splice(i, 1);
    }

    if (this.phase === 'walk') {
      const targetLeft = this.tableX - 48 - player.w / 2;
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
        // Enes pembe kağıtlı kasımpatı buketini uzatır -> 3. Özel Anı Objesi otomatik toplanır!
        if (this.engine.collectBouquetMemory) {
          this.engine.collectBouquetMemory(this.tableX, this.groundY - 68);
        }
      }
    } else if (this.phase === 'outro') {
      this.timer += dt;
      if (this.timer >= 2.0) {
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
   * Waffle Kitchen cam kenarı masasında karşılıklı oturan Zelda & Enes,
   * pembe kağıtlı kasımpatı buketi ve son bölümde gelen sıcak waffle tabakları!
   */
  renderWorld(ctx, time) {
    if (!this.active) return;

    const tx = this.tableX;
    const gy = this.groundY;

    ctx.save();

    // 0. İki Şirin Ahşap Kafe Sandalyesi (sol & sağ!)
    ctx.fillStyle = '#6e3f24';
    ctx.strokeStyle = '#3b2010';
    ctx.lineWidth = 1.6;
    // Sol sandalye (Zelda'nın sandalyesi)
    ctx.beginPath();
    ctx.roundRect(tx - 64, gy - 54, 8, 54, 3);
    ctx.roundRect(tx - 62, gy - 26, 26, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(tx - 41, gy - 20, 5, 20);
    // Sağ sandalye (Enes'in sandalyesi)
    ctx.beginPath();
    ctx.roundRect(tx + 56, gy - 54, 8, 54, 3);
    ctx.roundRect(tx + 36, gy - 26, 26, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(tx + 36, gy - 20, 5, 20);

    // 1. Masanın sağında oturan Enes (yürüyüş sırasında elinde gerçek kasımpatı buketiyle heyecanla bekler!)
    const enesX = tx + 46;
    const enesSeatY = gy - 26;
    // Bacaklar & beyaz tabanlı ayakkabı
    ctx.strokeStyle = '#171922';
    ctx.lineWidth = 7.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(enesX - 4, enesSeatY);
    ctx.lineTo(enesX - 16, gy - 14);
    ctx.lineTo(enesX - 16, gy - 3);
    ctx.stroke();
    ctx.fillStyle = '#f7f9fc';
    ctx.beginPath();
    ctx.ellipse(enesX - 17, gy - 1.5, 6.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Siyah kapüşonlu gövde
    ctx.fillStyle = '#1f222b';
    ctx.strokeStyle = 'rgba(210, 225, 248, 0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(enesX - 13, enesSeatY - 26, 26, 27, 8);
    ctx.fill();
    ctx.stroke();

    drawCharacterHead(ctx, 'enes', 'mutlu', enesX, enesSeatY - 47, 23.5, -1, {
      showDecor: false,
      headTilt: -0.04,
    });

    // 2. Zelda masaya ulaştığında sol sandalyede oturur (kraliyet mavisi ceket + altın deniz yıldızı kolyesi!)
    if (this.phase !== 'walk') {
      const zeldaX = tx - 46;
      const zeldaSeatY = gy - 26;

      ctx.strokeStyle = '#1d2d4f';
      ctx.lineWidth = 7.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(zeldaX + 4, zeldaSeatY);
      ctx.lineTo(zeldaX + 16, gy - 14);
      ctx.lineTo(zeldaX + 16, gy - 3);
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(zeldaX + 17, gy - 1.5, 6.5, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Beyaz tişört + kraliyet mavisi hırka/ceket + imza altın deniz yıldızı kolye!
      ctx.fillStyle = '#fffdf9';
      ctx.beginPath();
      ctx.roundRect(zeldaX - 11, zeldaSeatY - 25, 22, 25, 6);
      ctx.fill();
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(zeldaX - 13, zeldaSeatY - 25, 7, 25);
      ctx.fillRect(zeldaX + 6, zeldaSeatY - 25, 7, 25);

      drawGoldStarfishNecklace(ctx, zeldaX, zeldaSeatY - 24, time, 0.96, Math.sin(time * 2.2) * 0.2);

      drawCharacterHead(ctx, 'zelda', 'mutlu', zeldaX, zeldaSeatY - 47, 23.5, 1, {
        showDecor: false,
        headTilt: 0.04,
      });
    }

    // 3. Şirin Ahşap Waffle Kitchen Masası + Minik Masa Mumu + Gerçek Kasımpatı Buketi + Sıcak Waffle'lar!
    ctx.fillStyle = '#4a2815';
    ctx.fillRect(tx - 5, gy - 30, 10, 30);
    ctx.fillRect(tx - 20, gy - 5, 40, 5);

    ctx.fillStyle = '#8b512c';
    ctx.strokeStyle = '#432412';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx - 40, gy - 36, 80, 10, 4);
    ctx.fill();
    ctx.stroke();
    // Krem masa örtüsü şeridi
    ctx.fillStyle = 'rgba(255, 248, 232, 0.85)';
    ctx.fillRect(tx - 16, gy - 36, 32, 10);

    // Minik sıcak parlayan masa mumu / lambası (masanın sağ-ortasında)
    const candleX = tx + 27;
    const candleY = gy - 41;
    const cGlow = 0.85 + 0.15 * Math.sin(time * 10);
    ctx.fillStyle = `rgba(254, 240, 138, ${(0.32 * cGlow).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(candleX, candleY - 4, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(candleX - 3.5, candleY - 2, 7, 7);
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(candleX, candleY - 5, 2.2, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pembe kağıtlı kasımpatı buketi (objeler/kasimpati_buketi.png):
    // Yürüyüşte Enes'in elinde hazır bekler, Zelda oturunca masada önünde parlar!
    const bX = this.phase === 'walk' ? tx + 24 : tx - 1;
    const bY = this.phase === 'walk' ? gy - 52 : gy - 50;
    const bouquetImg = getStoryObjectImage('kasimpati_buketi');
    ctx.save();
    ctx.translate(bX, bY);
    ctx.rotate(this.phase === 'walk' ? -0.18 : -0.06);
    // Yumuşak altın-pembe buket parıltısı
    ctx.fillStyle = 'rgba(249, 168, 212, 0.34)';
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.fill();
    if (bouquetImg) {
      ctx.drawImage(bouquetImg, -19, -19, 38, 38);
    } else {
      ctx.fillStyle = '#f9a8d4';
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(-12, -5);
      ctx.lineTo(12, -5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const [fx, fy, col] of [[-6, -7, '#fff1f2'], [0, -10, '#fbcfe8'], [6, -7, '#fef08a']]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(fx, fy, 4.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Kart açıldıktan sonra masaya gelen dumanı tüten sıcak çikolatalı-çilekli waffle tabakları!
    if (this.waffleServed) {
      for (const wx of [tx - 24, tx + 14]) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(wx, gy - 37.5, 11, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.ellipse(wx, gy - 39.2, 8.2, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        // Çikolata sos & çilek
        ctx.fillStyle = '#451a03';
        ctx.fillRect(wx - 5, gy - 40.5, 10, 1.5);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(wx - 2, gy - 41, 1.8, 0, Math.PI * 2);
        ctx.arc(wx + 2.5, gy - 40.8, 1.6, 0, Math.PI * 2);
        ctx.fill();

        const sY = gy - 46 - ((time * 14 + wx) % 13);
        ctx.strokeStyle = 'rgba(255, 250, 240, 0.6)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(wx, sY + 5);
        ctx.quadraticCurveTo(wx + 3, sY + 2, wx - 1, sY);
        ctx.stroke();
      }
    }

    // Uçuşan kalpler
    for (const h of this.hearts) {
      ctx.globalAlpha = Math.max(0, h.life / h.maxLife);
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('❤️', h.x, h.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  renderOverlay(ctx, viewW, viewH) {
    if (!this.active || this.phase !== 'chat') return;
    const line = this.lines[this.lineIndex];
    if (!line) return;

    const isZelda = line.speaker === 'zelda';
    ctx.save();

    // Üst "21 Ekim • 6. Ayımız @ Waffle Kitchen" rozeti
    const pillW = 258;
    ctx.fillStyle = 'rgba(28, 19, 14, 0.88)';
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect((viewW - pillW) / 2, 50, pillW, 28, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.font = '900 11.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🧇 21 Ekim • 6. Ayımız Kutlu Olsun ❤️', viewW / 2, 64.5);

    // Alt temiz konuşma kartı
    const cardW = Math.min(viewW - 28, 630);
    const cardH = 104;
    const cardX = (viewW - cardW) / 2;
    const cardY = viewH - cardH - 14;

    ctx.fillStyle = isZelda ? 'rgba(240, 249, 255, 0.97)' : 'rgba(255, 248, 237, 0.97)';
    ctx.strokeStyle = isZelda ? '#3b82f6' : '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 22);
    ctx.fill();
    ctx.stroke();

    drawCharacterHead(
      ctx,
      isZelda ? 'zelda' : 'enes',
      line.expression || 'mutlu',
      cardX + 42,
      cardY + cardH / 2 + 1,
      24,
      1,
      { showDecor: false, framed: true, noShadow: true }
    );

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isZelda ? '#1d4ed8' : '#b45309';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.fillText(isZelda ? 'Zelda  ⭐' : 'Enes  🦭', cardX + 80, cardY + 21);

    ctx.fillStyle = '#1e293b';
    ctx.font = '800 13.6px "Nunito", "Segoe UI", "Segoe UI Emoji", sans-serif';
    const rows = this._wrapText(ctx, line.text, cardW - 102);
    rows.slice(0, 3).forEach((row, idx) => {
      ctx.fillText(row, cardX + 80, cardY + 43 + idx * 18);
    });

    const isCardStep = Boolean(line.openGreenCard && !this.cardShown);
    const isLast = this.lineIndex === this.lines.length - 1;
    const btnLabel = isCardStep
      ? 'Yeşil Kartı Aç 💚'
      : isLast
        ? 'Nice 6 Aylara ✨'
        : 'Devam →';

    ctx.font = '900 11.2px "Nunito", sans-serif';
    const btnW = ctx.measureText(btnLabel).width + 22;
    const btnH = 26;
    const btnX = cardX + cardW - btnW - 14;
    const btnY = cardY + cardH - btnH - 10;

    ctx.fillStyle = isCardStep ? '#16a34a' : isZelda ? '#2563eb' : '#ea580c';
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
