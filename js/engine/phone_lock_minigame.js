import { sound } from '../audio.js';

// 5. Bölüm 3. Etap — İnteraktif Emirhan'ın Telefon Kilidi Mini-Oyunu (v2 — Gerçek Riskli!):
// Adımlar:
//  1) Yüz Tanıma Dene -> "Yan yatmış, yüz algılanamadı!"
//  2) Parmak İzi Okut -> "Parmak izi kayıtlı değilmiş!" + Zelda ("salak mı solak mı bu çocuk?") & Enes cevabı
//  3) Şifre Dene (1905 / emir2012 / 1234):
//     - 2 yanlış şifreden sonra "Son 1 deneme hakkı kaldı! Telefon kilitlenecek!" + "B Planı" açılır.
//     - 3. şifre tıklanabilir kalır: oyuncu risk alıp basarsa "🚨 TELEFON KİLİTLENDİ!" -> Emirhan uyanır!
//  4) Emirhan'ın Uykusu Süre Barı (17 saniye): çok oyalanılırsa Emirhan uyanır!
//  5) B Planı -> Komodine "HAFTAYA SÜNNETTE PALYAÇOSUN 🤡" notunu bırakıp sessizce çıkış!

const SLEEP_LIMIT_SECONDS = 17;

export class PhoneLockMinigame {
  constructor() {
    this.overlay = document.getElementById('lockscreen-overlay');
    this.phoneEl = this.overlay ? this.overlay.querySelector('.lock-phone') : null;
    this.statusEl = document.getElementById('lock-status');
    this.sleepWrapEl = document.getElementById('lock-sleep-wrap');
    this.sleepLabelEl = document.getElementById('lock-sleep-label');
    this.sleepSecEl = document.getElementById('lock-sleep-sec');
    this.sleepBarEl = document.getElementById('lock-sleep-bar');
    this.btnFace = document.getElementById('btn-lock-face');
    this.btnFinger = document.getElementById('btn-lock-finger');
    this.pinGroup = document.getElementById('lock-pin-group');
    this.pinBtns = Array.from(document.querySelectorAll('.lock-pin-btn'));
    this.btnPlanB = document.getElementById('btn-lock-planb');
    this.chatEl = document.getElementById('lock-chat');
    this.stickyNoteEl = document.getElementById('lock-sticky-note');
    this.btnEscape = document.getElementById('btn-lock-escape');

    this.active = false;
    this.onFinish = null;
    this.onFail = null;
    this.triedFace = false;
    this.triedFinger = false;
    this.pinTries = 0;
    this.planBReady = false;
    this.planBCompleted = false;
    this.alarmActive = false;
    this.alarmTimer = 0;
    this.failReason = null;
    this.sleepElapsed = 0;

    this._bindEvents();
  }

  _bindEvents() {
    if (this.btnFace) {
      this.btnFace.addEventListener('click', () => this._onTryFace());
    }
    if (this.btnFinger) {
      this.btnFinger.addEventListener('click', () => this._onTryFinger());
    }
    for (const btn of this.pinBtns) {
      btn.addEventListener('click', () => this._onTryPin(btn));
    }
    if (this.btnPlanB) {
      this.btnPlanB.addEventListener('click', () => this._onActivatePlanB());
    }
    if (this.btnEscape) {
      this.btnEscape.addEventListener('click', () => this._complete());
    }
  }

  open(onFinish, onFail = null) {
    if (!this.overlay) {
      if (onFinish) onFinish();
      return;
    }
    this.active = true;
    this.onFinish = onFinish;
    this.onFail = onFail;
    this.triedFace = false;
    this.triedFinger = false;
    this.pinTries = 0;
    this.planBReady = false;
    this.planBCompleted = false;
    this.alarmActive = false;
    this.alarmTimer = 0;
    this.failReason = null;
    this.sleepElapsed = 0;

    if (this.phoneEl) this.phoneEl.classList.remove('alarm');
    this.statusEl.textContent = 'Telefon kilitli... Sessizce açmaya çalış!';
    this.statusEl.classList.remove('error');

    this.btnFace.classList.remove('tried');
    this.btnFace.disabled = false;
    this.btnFinger.classList.remove('tried');
    this.btnFinger.disabled = false;
    this.pinGroup.classList.remove('hidden');
    for (const btn of this.pinBtns) {
      btn.classList.remove('tried', 'danger-last');
      btn.disabled = false;
    }
    this.btnPlanB.classList.add('hidden');
    this.btnPlanB.disabled = false;
    this.stickyNoteEl.classList.add('hidden');

    this._syncSleepBar();

    this.chatEl.innerHTML = '';
    this._addChat('zelda', 'Zelda', 'sessiz ol askımm uyanmasın, kilidi açabilecek misin?');

    this.overlay.classList.remove('hidden');
    sound.playUiTap();
  }

  close() {
    this.active = false;
    this.alarmActive = false;
    if (this.phoneEl) this.phoneEl.classList.remove('alarm');
    if (this.overlay) this.overlay.classList.add('hidden');
  }

  update(dt) {
    if (!this.active) return;

    // Kırmızı alarm yakalanma gecikmesi -> ardından onFail ile Emirhan uyanır!
    if (this.alarmActive) {
      this.alarmTimer -= dt;
      if (this.alarmTimer <= 0) {
        const failCb = this.onFail;
        const reason = this.failReason;
        this.close();
        if (failCb) failCb(reason);
      }
      return;
    }

    // B Planı notu bırakıldıysa uyku sayacı durur (rahatça okuyup çıkabilsin)
    if (this.planBCompleted) return;

    this.sleepElapsed = Math.min(SLEEP_LIMIT_SECONDS, this.sleepElapsed + dt);
    this._syncSleepBar();

    if (this.sleepElapsed >= SLEEP_LIMIT_SECONDS) {
      this._triggerCaught('timeout', '🚨 SÜRE DOLDU! EMİRHAN UYANDI!');
    }
  }

  _syncSleepBar() {
    const pct = Math.max(0, Math.min(1, this.sleepElapsed / SLEEP_LIMIT_SECONDS));
    const rem = Math.max(0, Math.ceil(SLEEP_LIMIT_SECONDS - this.sleepElapsed));
    if (this.sleepBarEl) {
      this.sleepBarEl.style.width = `${(pct * 100).toFixed(1)}%`;
    }
    if (this.sleepSecEl) {
      this.sleepSecEl.textContent = `${rem}s`;
    }
    if (this.sleepLabelEl) {
      if (pct >= 0.72) {
        this.sleepLabelEl.textContent = '🚨 Emirhan Uyanıyor! Çabuk!';
      } else if (pct >= 0.42) {
        this.sleepLabelEl.textContent = '⚠️ Emirhan Kıpırdanıyor...';
      } else {
        this.sleepLabelEl.textContent = '💤 Emirhan Derin Uykuda...';
      }
    }
    if (this.sleepWrapEl) {
      this.sleepWrapEl.classList.toggle('danger', pct >= 0.72);
    }
  }

  _triggerCaught(reason, statusText) {
    if (this.alarmActive) return;
    this.alarmActive = true;
    this.alarmTimer = 1.3;
    this.failReason = reason;

    sound.playStealthAlert(true);
    sound.playPhoneError();
    if (this.phoneEl) this.phoneEl.classList.add('alarm');
    this._setErrorStatus(statusText);
    this._addChat('emirhan', 'Emirhan', 'LAN TELEFONUMU MU KARIŞTIRIYON?!');

    this.btnFace.disabled = true;
    this.btnFinger.disabled = true;
    this.btnPlanB.disabled = true;
    for (const b of this.pinBtns) b.disabled = true;
  }

  _setErrorStatus(text) {
    this.statusEl.textContent = text;
    this.statusEl.classList.remove('error');
    void this.statusEl.offsetWidth;
    this.statusEl.classList.add('error');
  }

  _addChat(who, sender, text) {
    if (!this.chatEl) return;
    const div = document.createElement('div');
    div.className = `lock-msg ${who}`;
    div.textContent = `${sender}: ${text}`;
    this.chatEl.appendChild(div);
    this.chatEl.scrollTop = this.chatEl.scrollHeight;
  }

  _onTryFace() {
    if (!this.active || this.alarmActive || this.planBCompleted) return;
    sound.playPhoneError();
    this._setErrorStatus('❌ Yan yatmış, yüz algılanamadı!');
    if (!this.triedFace) {
      this.triedFace = true;
      this.btnFace.classList.add('tried');
      this._addChat('enes', 'Enes', 'yan yatmış, yüz tanıma tutmuyo ya!');
    }
  }

  _onTryFinger() {
    if (!this.active || this.alarmActive || this.planBCompleted) return;
    sound.playPhoneError();
    this._setErrorStatus('❌ Parmak izi kayıtlı değilmiş!');
    if (!this.triedFinger) {
      this.triedFinger = true;
      this.btnFinger.classList.add('tried');
      this._addChat('zelda', 'Zelda', 'salak mı solak mı bu çocuk?');
      this._addChat('enes', 'Enes', 'salak askımm baya hem de... kendimi ajan gibi hissettim!');
    }
  }

  _onTryPin(btn) {
    if (!this.active || this.alarmActive || this.planBCompleted || btn.disabled) return;
    const pin = btn.dataset.pin || '****';
    btn.classList.add('tried');
    btn.disabled = true;
    this.pinTries += 1;

    if (this.pinTries === 1) {
      sound.playPhoneError();
      this._setErrorStatus(`❌ "${pin}" yanlış! Dikkat, 2 deneme hakkı kaldı...`);
    } else if (this.pinTries === 2) {
      sound.playPhoneError();
      this.planBReady = true;
      this._setErrorStatus('⚠️ Son 1 deneme hakkı kaldı! Telefon kilitlenecek!');
      this._addChat('enes', 'Enes', 'risk yok, B planı! 3. şifreyi denemeyelim kilitlenir!');
      // Kalan 3. şifre tıklanabilir kalır (gerçek risk / tuzak!)
      for (const b of this.pinBtns) {
        if (!b.disabled) b.classList.add('danger-last');
      }
      this.btnPlanB.classList.remove('hidden');
    } else {
      // 3. YANLIŞ ŞİFRE TUZAĞI -> TELEFON KİLİTLENDİ ALARM!
      this._triggerCaught('locked', '🚨 TELEFON KİLİTLENDİ! ALARM ÇALIYOR!');
    }
  }

  _onActivatePlanB() {
    if (!this.active || this.alarmActive || !this.planBReady || this.planBCompleted) return;
    this.planBCompleted = true;
    sound.playStar();
    this.statusEl.classList.remove('error');
    this.statusEl.textContent = '✅ B Planı devrede! Komodine not bırakıldı 🤡';
    if (this.sleepLabelEl) this.sleepLabelEl.textContent = '✅ Sessizce halledildi!';
    if (this.sleepWrapEl) this.sleepWrapEl.classList.remove('danger');
    this.btnPlanB.classList.add('hidden');
    this.pinGroup.classList.add('hidden');
    this.btnFace.disabled = true;
    this.btnFinger.disabled = true;
    const text=this.stickyNoteEl.querySelector('.sticky-text');
    const message=text.textContent;
    text.replaceChildren(...Array.from(message,(ch,i)=>{
      const span=document.createElement('span');
      span.textContent=ch;
      span.style.animationDelay=(.24+i*.032)+'s';
      return span;
    }));
    this.stickyNoteEl.classList.remove('hidden');
  }

  _complete() {
    if (!this.active || this.alarmActive) return;
    sound.playUiTap();
    const cb = this.onFinish;
    this.close();
    if (cb) cb();
  }
}
