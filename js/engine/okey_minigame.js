import { drawCharacterHead, getNpcPhoto } from '../assets.js';
import { sound } from '../audio.js';

// 6. Bölüm (v3) 2. Etap — Biscuit 4 Kişilik Eşli 101 Okey Masası Mini-Oyunu!
// Masadakiler: Zelda, Enes, Duygu (fotolar/duygu_kafa.png) ve Salih (fotolar/salih_kafa.png)
// 30–40 saniyelik, hafif gerilimli gerçek 3 turluk akış (süre dolarsa 1 yıldız can gider & tur tekrarlanır!):
//  - 1. Tur: Çift Boşluklu Gerçek 101 Eli (10-11-? kırmızı seri + 7 kırmızı - 7 mavi - ? farklı renk per)
//            Altta 6 taş; yanlış taş seçilirse ıstaka titrer ve -3 sn ceza keser ("yok askımm o taş uymuyor!")
//  - 2. Tur: Salih'i Terletme ("Salih Panik Barı"): Enes lavaboya gider ("bi lavaboya gidip geliyom"),
//            3 ardışık şakacı Zelda/Duygu takılmasıyla Salih Panik Barı %100 dolar ->
//            Salih: "ben senden korkuyorum bu arada..." -> Duygu: "neden korkuyosun ya çok tatlı bi kız, şakasına dedik!"
//  - 3. Tur: 101 Barajını Geç & Okey'i Bırak: Canlı puan sayacı (89 / 101 -> 102 / 101 ✅),
//            önce eksik yüksek puanlı taşla 101 geçilir, ardından parlayan ★ OKEY bırakılır -> "101 AÇTIK! SLAYYY!"

export function drawDuyguHeadPortrait(ctx, cx, cy, r = 22, framed = true) {
  const photo = getNpcPhoto('duygu');
  ctx.save();
  ctx.translate(cx, cy);

  if (framed) {
    ctx.fillStyle = 'rgba(254, 243, 199, 0.96)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  if (photo) {
    const size = framed ? r * 2.18 : r * 2.38;
    ctx.drawImage(photo, -size / 2, -size * 0.54, size, size);
  } else {
    ctx.fillStyle = '#5c3422';
    ctx.beginPath();
    ctx.arc(0, 1, r * 0.84, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe2cc';
    ctx.beginPath();
    ctx.arc(0, 1, r * 0.64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(-r * 0.23, 0, 2.1, 0, Math.PI * 2);
    ctx.arc(r * 0.23, 0, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawSalihHeadPortrait(ctx, cx, cy, r = 22, sweating = false, framed = true) {
  const photo = getNpcPhoto('salih');
  ctx.save();
  ctx.translate(cx, cy);

  if (framed) {
    ctx.fillStyle = 'rgba(224, 242, 254, 0.95)';
    ctx.strokeStyle = sweating ? '#fb7185' : '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  if (photo) {
    const size = framed ? r * 2.12 : r * 2.32;
    ctx.drawImage(photo, -size / 2, -size * 0.54, size, size);
  } else {
    ctx.fillStyle = '#f6cfb2';
    ctx.beginPath();
    ctx.arc(0, 1, r * 0.66, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.arc(0, -r * 0.22, r * 0.64, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  if (sweating) {
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(r * 0.78, -r * 0.62);
    ctx.quadraticCurveTo(r * 1.05, -r * 0.22, r * 0.78, -r * 0.12);
    ctx.quadraticCurveTo(r * 0.52, -r * 0.22, r * 0.78, -r * 0.62);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export class OkeyMinigame {
  constructor() {
    this.overlay = document.getElementById('okey-overlay');
    this.shellEl = this.overlay ? this.overlay.querySelector('.okey-shell') : null;
    this.roundBadgeEl = document.getElementById('okey-round-badge');
    this.timerWrapEl = document.getElementById('okey-timer-wrap');
    this.timerSecEl = document.getElementById('okey-timer-sec');
    this.timerBarEl = document.getElementById('okey-timer-bar');
    this.speakerCanvas = document.getElementById('okey-speaker-canvas');
    this.speakerNameEl = document.getElementById('okey-speaker-name');
    this.speechTextEl = document.getElementById('okey-speech-text');
    this.promptEl = document.getElementById('okey-prompt');
    this.rackEl = document.getElementById('okey-rack');
    this.choicesEl = document.getElementById('okey-choices');

    this.active = false;
    this.round = 1;
    this.roundTotal = 20;
    this.timerPaused = false;
    this.timeLeft = 20;
    this.r1Filled = { a: false, b: false };
    this.r2PanicStep = 0;
    this.r3ThresholdPassed = false;
    this.onComplete = null;
    this.onPenalty = null;
  }

  open(onComplete, onPenalty = null) {
    if (!this.overlay) {
      if (onComplete) onComplete();
      return;
    }
    this.active = true;
    this.onComplete = onComplete;
    this.onPenalty = onPenalty;
    this.overlay.classList.remove('hidden');
    this._startRound(1);
    sound.playOkeyTile(false);
  }

  close() {
    this.active = false;
    if (this.overlay) this.overlay.classList.add('hidden');
  }

  update(dt) {
    if (!this.active || this.timerPaused || this.round === 2) return;
    this.timeLeft = Math.max(0, this.timeLeft - dt);
    this._syncTimerUi();

    if (this.timeLeft <= 0) {
      this._handleRoundTimeout('⏳ Süre doldu! 1 can gitti, bu turu baştan dizelim!');
    }
  }

  _syncTimerUi() {
    const pct = Math.max(0, Math.min(1, this.timeLeft / Math.max(1, this.roundTotal)));
    if (this.timerBarEl) {
      this.timerBarEl.style.width = `${(pct * 100).toFixed(1)}%`;
    }
    if (this.timerSecEl) {
      this.timerSecEl.textContent = `${Math.ceil(this.timeLeft)}s`;
    }
    if (this.timerWrapEl) {
      this.timerWrapEl.classList.toggle('danger', pct <= 0.3);
    }
  }

  _shakeRack() {
    if (!this.rackEl) return;
    this.rackEl.classList.remove('rack-shake');
    void this.rackEl.offsetWidth;
    this.rackEl.classList.add('rack-shake');
  }

  _handleRoundTimeout(msg) {
    sound.playPhoneError();
    if (this.shellEl) {
      this.shellEl.classList.remove('alarm');
      void this.shellEl.offsetWidth;
      this.shellEl.classList.add('alarm');
    }
    if (this.onPenalty) {
      this.onPenalty();
    }
    // Eğer tüm canlar bitip oyun dışarıdan kapattıysa tekrar başlatma
    if (!this.active) return;
    this._startRound(this.round, msg);
  }

  _setSpeaker(who, name, text, opts = {}) {
    if (this.speakerNameEl) this.speakerNameEl.textContent = name;
    if (this.speechTextEl) this.speechTextEl.textContent = text;
    if (!this.speakerCanvas) return;

    const ctx = this.speakerCanvas.getContext('2d');
    const w = this.speakerCanvas.width;
    const h = this.speakerCanvas.height;
    ctx.clearRect(0, 0, w, h);

    if (who === 'zelda' || who === 'enes') {
      drawCharacterHead(ctx, who, opts.expr || 'mutlu', w / 2, h / 2 + 4, 34, 1, {
        showDecor: false,
        framed: true,
        noShadow: true,
      });
    } else if (who === 'salih') {
      drawSalihHeadPortrait(ctx, w / 2, h / 2 + 2, 34, Boolean(opts.sweating), true);
    } else if (who === 'duygu') {
      drawDuyguHeadPortrait(ctx, w / 2, h / 2 + 2, 34, true);
    }
  }

  _makeTileHtml(label, colorClass, extraClass = '') {
    return `
      <div class="okey-tile ${colorClass} ${extraClass}">
        <span>${label}</span>
        <span class="tile-dot"></span>
      </div>`;
  }

  _startRound(roundNum, overrideSpeech = null) {
    this.round = roundNum;
    this.timerPaused = false;
    this.roundTotal = 22;
    this.timerWrapEl.classList.toggle('hidden', roundNum === 2);
    this.shellEl.dataset.round = roundNum;
    this.shellEl.dataset.panic = 0;
    this.timeLeft = this.roundTotal;
    this._syncTimerUi();

    if (this.roundBadgeEl) {
      this.roundBadgeEl.textContent = `${roundNum}. Tur / 3`;
    }

    if (roundNum === 1) {
      // 1. TUR — Çift Boşluklu Gerçek 101 Eli!
      this.r1Filled = { a: false, b: false };
      this._setSpeaker(
        'enes',
        'Enes • İlk 101 Denemesi',
        overrideSpeech || 'askımm iki per de eksik kaldı, hangilerini koyuyoduk?',
        { expr: 'normal' }
      );
      this.promptEl.innerHTML = '1. Tur: <strong>2 boşluğu</strong> doğru taşlarla tamamla! (Yanlış taş <strong>-3s</strong>)';
      this._renderRound1Rack();
      this._renderRound1Choices();
    } else if (roundNum === 2) {
      // 2. TUR — Enes Lavaboya Gidince "Salih Panik Barı"!
      this.r2PanicStep = 0;
      this._setSpeaker(
        'enes',
        'Enes • Masadan Kalkar 🚶',
        overrideSpeech || 'bi lavaboya gidip geliyom',
        { expr: 'normal' }
      );
      this._renderRound2Stage();
    } else if (roundNum === 3) {
      // 3. TUR — 101 Barajını Geç (89 -> 102) & Parlayan OKEY'i Bırak!
      this.r3ThresholdPassed = false;
      this._setSpeaker(
        'zelda',
        'Zelda • Final Eli',
        overrideSpeech || 'Enes döndü! Önce 101 barajını geçelim, sonra Okeyi patlatırız!',
        { expr: 'mutlu' }
      );
      this._renderRound3Step1();
    }
  }

  // ---- 1. TUR: ÇİFT BOŞLUKLU 101 ELİ ----
  _renderRound1Rack() {
    const slotA = this.r1Filled.a
      ? this._makeTileHtml('12', 'red', 'tile-pop')
      : `<div class="okey-tile slot" data-slot="a">?</div>`;
    const slotB = this.r1Filled.b
      ? this._makeTileHtml('7', 'black', 'tile-pop')
      : `<div class="okey-tile slot" data-slot="b">?</div>`;

    this.rackEl.innerHTML = [
      this._makeTileHtml('10', 'red'),
      this._makeTileHtml('11', 'red'),
      slotA,
      `<div class="okey-rack-divider"></div>`,
      this._makeTileHtml('7', 'red'),
      this._makeTileHtml('7', 'blue'),
      slotB,
    ].join('');
  }

  _renderRound1Choices() {
    const options = [
      { label: '12', color: 'red', matchSlot: 'a' },
      { label: '4', color: 'amber', matchSlot: null },
      { label: '7', color: 'black', matchSlot: 'b' },
      { label: '12', color: 'blue', matchSlot: null },
      { label: '9', color: 'blue', matchSlot: null },
      { label: '7', color: 'red', matchSlot: null },
    ];
    this.choicesEl.innerHTML = '';
    for (const opt of options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `okey-tile okey-choice-tile ${opt.color}`;
      btn.innerHTML = `<span>${opt.label}</span><span class="tile-dot"></span>`;
      btn.addEventListener('click', () => {
        if (this.timerPaused || btn.disabled) return;
        if (opt.matchSlot && !this.r1Filled[opt.matchSlot]) {
          btn.disabled = true;
          btn.classList.add('used');
          this.r1Filled[opt.matchSlot] = true;
          sound.playOkeyTile(false);
          this._renderRound1Rack();

          if (this.r1Filled.a && this.r1Filled.b) {
            this.timerPaused = true;
            this._setSpeaker('zelda', 'Zelda', 'bak böyle diziyon askımm', { expr: 'mutlu' });
            this.promptEl.textContent = '✅ İki per de kusursuz dizildi!';
            this.choicesEl.innerHTML = '';
            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'okey-banter-btn';
            nextBtn.textContent = '2. Tura Geç →';
            nextBtn.addEventListener('click', () => {
              sound.playUiTap();
              this._startRound(2);
            });
            this.choicesEl.appendChild(nextBtn);
          } else {
            this._setSpeaker('enes', 'Enes', 'oha cuk oturdu! Diğer boşluğu da tamamlayalım askımm!', {
              expr: 'mutlu',
            });
          }
        } else {
          btn.disabled = true;
          btn.classList.add('wrong');
          this.timeLeft = Math.max(0.5, this.timeLeft - 3);
          this._syncTimerUi();
          this._shakeRack();
          sound.playPhoneError();
          this._setSpeaker('zelda', 'Zelda', 'yok askımm o taş uymuyor! (-3 sn)', { expr: 'saskin' });
        }
      });
      this.choicesEl.appendChild(btn);
    }
  }

  // ---- 2. TUR: SALİH PANİK BARI (3 ARDIŞIK TAKILMA!) ----
  _renderRound2Stage() {
    const pct = Math.min(100, Math.round((this.r2PanicStep / 3) * 100));
    this.promptEl.innerHTML = `
      <div class="okey-meter-row">
        <span>😰 Salih Panik Barı</span>
        <strong>%${pct}</strong>
      </div>
      <div class="okey-meter-track">
        <div class="okey-meter-fill panic" style="width:${pct}%"></div>
      </div>`;

    this.rackEl.innerHTML = [
      this._makeTileHtml('5', 'blue'),
      this._makeTileHtml('6', 'blue'),
      this._makeTileHtml('7', 'blue'),
      `<div class="okey-rack-divider"></div>`,
      this._makeTileHtml('13', 'red'),
      this._makeTileHtml('13', 'blue'),
      this._makeTileHtml('13', 'amber'),
    ].join('');

    const steps = [
      {
        btnText: '👀 Zelda: "Salih niye titriyon, taş mı saklıyon?"',
        salihReply: 'yok ya ne titremesi, elim üşüdü biraz...',
      },
      {
        btnText: '🤭 Duygu: "Yanlış taş atarsan Zelda karışmaz ona göre!"',
        salihReply: 'bi durun ya valla odaklanamıyom, ter bastı!',
      },
      {
        btnText: '😌 Zelda: "101 açtırmazsan çaylar senden Salih!"',
        salihReply: 'ben senden korkuyorum bu arada...',
      },
    ];

    const cur = steps[this.r2PanicStep];
    this.choicesEl.innerHTML = '';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'okey-banter-btn';
    btn.textContent = cur.btnText;
    btn.addEventListener('click', () => {
      if (this.timerPaused) return;
      sound.playUiTap();
      this.r2PanicStep += 1;
      this.shellEl.dataset.panic = this.r2PanicStep;
      const newPct = Math.min(100, Math.round((this.r2PanicStep / 3) * 100));
      this._setSpeaker('salih', `Salih ${this.r2PanicStep >= 2 ? '💧💧' : '💧'}`, cur.salihReply, {
        sweating: true,
      });

      if (this.r2PanicStep < 3) {
        this._renderRound2Stage();
      } else {
        this.timerPaused = true;
        this.promptEl.innerHTML = `
          <div class="okey-meter-row">
            <span>😰 Salih Panik Barı</span>
            <strong>%${newPct} — TAMAMLANDI!</strong>
          </div>
          <div class="okey-meter-track">
            <div class="okey-meter-fill panic" style="width:100%"></div>
          </div>`;
        this.choicesEl.innerHTML = '';
        const duyguBtn = document.createElement('button');
        duyguBtn.type = 'button';
        duyguBtn.className = 'okey-banter-btn';
        duyguBtn.textContent = "Duygu'nun Cevabı →";
        duyguBtn.addEventListener('click', () => {
          sound.playUiTap();
          this._setSpeaker('duygu', 'Duygu 😊', 'neden korkuyosun ya çok tatlı bi kız, şakasına dedik!');
          this.promptEl.textContent = 'Enes masaya geri dönüyor, final eli zamanı!';
          this.choicesEl.innerHTML = '';
          const r3Btn = document.createElement('button');
          r3Btn.type = 'button';
          r3Btn.className = 'okey-banter-btn';
          r3Btn.textContent = '3. Tura Geç (101 Aç!) →';
          r3Btn.addEventListener('click', () => {
            sound.playUiTap();
            this._startRound(3);
          });
          this.choicesEl.appendChild(r3Btn);
        });
        this.choicesEl.appendChild(duyguBtn);
      }
    });
    this.choicesEl.appendChild(btn);
  }

  // ---- 3. TUR: 101 BARAJINI GEÇ (89 -> 102) & OKEY'İ BIRAK! ----
  _renderRound3Rack(points, okeyPlaced = false) {
    const pct = Math.min(100, Math.round((points / 101) * 100));
    const ready = points >= 101;
    this.promptEl.innerHTML = `
      <div class="okey-meter-row">
        <span>🎯 El Puanı: <strong>${points} / 101</strong> ${ready ? '✅ Baraj Geçildi!' : '— Eksik taşı koy!'}</span>
        <strong>${okeyPlaced ? 'SLAYYY!' : ready ? 'OKEYİ BIRAK ★' : '1. Adım'}</strong>
      </div>
      <div class="okey-meter-track">
        <div class="okey-meter-fill score ${ready ? 'passed' : ''}" style="width:${pct}%"></div>
      </div>`;

    const slot13 = this.r3ThresholdPassed
      ? this._makeTileHtml('13', 'black', 'tile-pop')
      : `<div class="okey-tile slot">?</div>`;
    const slotOkey = okeyPlaced
      ? this._makeTileHtml('★', 'amber', 'joker tile-pop')
      : `<div class="okey-tile slot ${this.r3ThresholdPassed ? 'joker-ready' : 'locked'}">★</div>`;

    // 10+11+12 (33) + 10+10+10 (30) + 13+13 (26) = 89 -> +13 = 102 / 101!
    this.rackEl.innerHTML = [
      this._makeTileHtml('10', 'blue'),
      this._makeTileHtml('11', 'blue'),
      this._makeTileHtml('12', 'blue'),
      `<div class="okey-rack-divider"></div>`,
      this._makeTileHtml('10', 'red'),
      this._makeTileHtml('10', 'black'),
      this._makeTileHtml('10', 'amber'),
      `<div class="okey-rack-divider"></div>`,
      this._makeTileHtml('13', 'red'),
      this._makeTileHtml('13', 'blue'),
      slot13,
      `<div class="okey-rack-divider"></div>`,
      slotOkey,
    ].join('');
  }

  _renderRound3Step1() {
    this._renderRound3Rack(89, false);
    const options = [
      { label: '6', color: 'red', correct: false },
      { label: '13', color: 'black', correct: true },
      { label: '13', color: 'red', correct: false },
      { label: '5', color: 'blue', correct: false },
      { label: '3', color: 'amber', correct: false },
    ];
    this.choicesEl.innerHTML = '';
    for (const opt of options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `okey-tile okey-choice-tile ${opt.color}`;
      btn.innerHTML = `<span>${opt.label}</span><span class="tile-dot"></span>`;
      btn.addEventListener('click', () => {
        if (this.timerPaused || btn.disabled) return;
        if (opt.correct) {
          this.r3ThresholdPassed = true;
          sound.playOkeyTile(false);
          this._setSpeaker('enes', 'Enes • 102 Puan!', '101 barajını geçtikk! Şimdi parlayan Okeyi bırak askımm!', {
            expr: 'mutlu',
          });
          this._renderRound3Step2();
        } else {
          btn.disabled = true;
          btn.classList.add('wrong');
          this.timeLeft = Math.max(0.5, this.timeLeft - 3);
          this._syncTimerUi();
          this._shakeRack();
          sound.playPhoneError();
          this._setSpeaker('zelda', 'Zelda', 'yok askımm o taş 101 yapmıyor! (-3 sn)', { expr: 'saskin' });
        }
      });
      this.choicesEl.appendChild(btn);
    }
  }

  _renderRound3Step2() {
    this._renderRound3Rack(102, false);
    this.choicesEl.innerHTML = '';

    const options = [
      { label: '2', color: 'black', joker: false },
      { label: '★ OKEY', color: 'amber', joker: true },
      { label: '4', color: 'red', joker: false },
    ];
    for (const opt of options) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `okey-tile okey-choice-tile ${opt.color} ${opt.joker ? 'joker' : ''}`;
      btn.innerHTML = `<span>${opt.label}</span><span class="tile-dot"></span>`;
      btn.addEventListener('click', () => {
        if (this.timerPaused || btn.disabled) return;
        if (opt.joker) {
          this.timerPaused = true;
          sound.playOkeyTile(true);
          this._renderRound3Rack(102, true);
          this._setSpeaker('zelda', 'Zelda & Enes • 102 Puan!', '101 AÇTIK! SLAYYY! 🎉', { expr: 'mutlu' });
          this.choicesEl.innerHTML = '';
          const postBtn = document.createElement('button');
          postBtn.type = 'button';
          postBtn.className = 'okey-banter-btn slay';
          postBtn.textContent = 'Sohbete Geç →';
          postBtn.addEventListener('click', () => {
            sound.playUiTap();
            this._showPostGameStep1();
          });
          this.choicesEl.appendChild(postBtn);
        } else {
          btn.disabled = true;
          btn.classList.add('wrong');
          this.timeLeft = Math.max(0.5, this.timeLeft - 3);
          this._syncTimerUi();
          this._shakeRack();
          sound.playPhoneError();
          this._setSpeaker('zelda', 'Zelda', 'parlayan OKEY taşını bırak askımm! (-3 sn)', { expr: 'saskin' });
        }
      });
      this.choicesEl.appendChild(btn);
    }
  }

  _showPostGameStep1() {
    this.roundBadgeEl.textContent = 'Oyun Sonu ⭐';
    this._setSpeaker('enes', 'Enes', 'ilk 101 oynayışıma kaç puan diyorsun askımm?', { expr: 'mutlu' });
    this.promptEl.textContent = 'Biscuit 101 gecesi tamamlandı!';
    this.choicesEl.innerHTML = '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'okey-banter-btn';
    btn.textContent = "Zelda'nın Cevabı →";
    btn.addEventListener('click', () => {
      sound.playUiTap();
      this._setSpeaker('zelda', 'Zelda', 'iyiydin askımm iyiydin, baya iyi ilerledin ilke göre 😝', {
        expr: 'mutlu',
      });
      this.choicesEl.innerHTML = '';

      const finishBtn = document.createElement('button');
      finishBtn.type = 'button';
      finishBtn.className = 'okey-banter-btn slay';
      finishBtn.textContent = 'Istakayı Anı Defterine Al & Çık ✨';
      finishBtn.addEventListener('click', () => {
        sound.playUiTap();
        const cb = this.onComplete;
        this.close();
        if (cb) cb();
      });
      this.choicesEl.appendChild(finishBtn);
    });
    this.choicesEl.appendChild(btn);
  }
}
