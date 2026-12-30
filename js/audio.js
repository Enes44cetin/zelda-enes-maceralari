// Web Audio API tabanlı pastel retro ses efektleri ve bölüme özel arka plan melodileri.
// - 'menu'     : Açılış, Harita & Anı Defteri için çok sıcak, romantik müzik kutusu melodisi
// - 'april'    : 1. Bölüm (İlk Buluşma — Düzce Nisan akşamı) için sıcak, meraklı müzik kutusu melodisi
// - 'istanbul' : 1. Bölüm (İstanbul 80 bin adım) için daha ritmik, neşeli gün batımı yürüyüş temposu
// - 'mackbear' : 1. Bölüm (Mackbear ilk buluşma) için yumuşak, samimi kafe melodisi
// - 'night'    : 2. Bölüm (Karasu gecesi) için sakin müzik kutusu melodisi
// - 'festival'    : 3. Bölüm (DÜFEST & Kampüs) için canlı, güneşli ve enerjik bahar/festival melodisi
// - 'race'        : Sinop vs. Bolu otobüs yarışı için hızlanan heyecanlı tempo
// - 'summer'      : 4. Bölüm (Sinop Temmuz) için ferah, neşeli, güneşli sahil/yaz melodisi
// - 'sinop_night' : 4. Bölüm finalinde Zelda'nın sahildeki kendi yeri için sakin gece + hafif dalga sesi
// - 'goynuk_morning' : 5. Bölüm 1. Etap (Sabah 08:30 Göynük tarlası) için canlı, ferah köy sabahı melodisi
// - 'wedding_beat'   : 5. Bölüm 2. Etap (Düğün meydanı & Kuma Savaşları) için ritmik oyun havası/enerjik tempo
// - 'goynuk_night'   : 5. Bölüm 3–4. Etap (Gece gizlilik & Ceviz ağacı salıncağı) için huzurlu yıldızlı gece melodisi

const BGM_TRACKS = {
  menu: {
    stepMs: 325,
    leadType: 'sine',
    leadVol: 0.032,
    leadDur: 0.44,
    bassType: 'triangle',
    bassVol: 0.019,
    bassDur: 0.62,
    // Sıcak, romantik, masalsı müzik kutusu (G majör / E minör pastel vals hissi)
    lead: [
      783.99, 0, 987.77, 0, 1174.66, 0, 987.77, 880.0,
      783.99, 0, 659.25, 0, 739.99, 0, 0, 0,
      659.25, 0, 783.99, 0, 1046.5, 0, 987.77, 880.0,
      783.99, 0, 880.0, 987.77, 783.99, 0, 0, 0,
    ],
    bass: [
      196.0, 0, 293.66, 0, 392.0, 0, 0, 0,
      246.94, 0, 329.63, 0, 293.66, 0, 0, 0,
      261.63, 0, 329.63, 0, 392.0, 0, 0, 0,
      293.66, 0, 369.99, 0, 196.0, 0, 0, 0,
    ],
  },

  april: {
    stepMs: 265,
    leadType: 'sine',
    leadVol: 0.034,
    leadDur: 0.3,
    bassType: 'triangle',
    bassVol: 0.022,
    bassDur: 0.44,
    // Sıcak, meraklı ve tatlı F majör Nisan akşamı melodisi
    lead: [
      523.25, 0, 587.33, 698.46, 880.0, 0, 783.99, 698.46,
      659.25, 0, 587.33, 523.25, 587.33, 0, 440.0, 0,
      466.16, 0, 587.33, 698.46, 783.99, 0, 698.46, 659.25,
      587.33, 659.25, 698.46, 0, 523.25, 0, 0, 0,
    ],
    bass: [
      174.61, 0, 0, 261.63, 174.61, 0, 0, 0,
      220.0, 0, 0, 261.63, 293.66, 0, 0, 0,
      233.08, 0, 0, 293.66, 261.63, 0, 0, 0,
      196.0, 0, 261.63, 0, 174.61, 0, 0, 0,
    ],
  },

  istanbul: {
    stepMs: 215,
    leadType: 'triangle',
    leadVol: 0.034,
    leadDur: 0.22,
    bassType: 'sine',
    bassVol: 0.025,
    bassDur: 0.28,
    // 80 bin adım! İstanbul gün batımında tempolu ve neşeli yürüyüş varyasyonu
    lead: [
      698.46, 0, 783.99, 880.0, 1046.5, 880.0, 783.99, 0,
      698.46, 659.25, 587.33, 659.25, 698.46, 0, 523.25, 0,
      587.33, 698.46, 783.99, 880.0, 932.33, 880.0, 783.99, 698.46,
      659.25, 783.99, 880.0, 0, 698.46, 0, 523.25, 0,
    ],
    bass: [
      174.61, 0, 261.63, 0, 220.0, 0, 261.63, 0,
      233.08, 0, 293.66, 0, 261.63, 0, 196.0, 0,
      233.08, 0, 293.66, 0, 261.63, 0, 329.63, 0,
      196.0, 0, 261.63, 0, 174.61, 0, 261.63, 0,
    ],
  },

  mackbear: {
    stepMs: 335,
    leadType: 'sine',
    leadVol: 0.03,
    leadDur: 0.42,
    bassType: 'triangle',
    bassVol: 0.02,
    bassDur: 0.56,
    // Sıcak, huzurlu Mackbear kahve sohbeti melodisi
    lead: [
      440.0, 0, 523.25, 0, 659.25, 0, 587.33, 0,
      523.25, 0, 440.0, 0, 392.0, 0, 0, 0,
      466.16, 0, 587.33, 0, 698.46, 0, 659.25, 0,
      587.33, 0, 523.25, 0, 440.0, 0, 0, 0,
    ],
    bass: [
      174.61, 0, 0, 0, 220.0, 0, 0, 0,
      261.63, 0, 0, 0, 196.0, 0, 0, 0,
      233.08, 0, 0, 0, 261.63, 0, 0, 0,
      220.0, 0, 0, 0, 174.61, 0, 0, 0,
    ],
  },

  night: {
    stepMs: 310,
    leadType: 'sine',
    leadVol: 0.032,
    leadDur: 0.34,
    bassType: 'triangle',
    bassVol: 0.022,
    bassDur: 0.55,
    lead: [
      523.25, 0, 659.25, 0, 783.99, 659.25, 587.33, 0,
      493.88, 0, 587.33, 0, 659.25, 523.25, 440.0, 0,
      349.23, 0, 440.0, 0, 523.25, 659.25, 587.33, 0,
      523.25, 0, 392.0, 0, 440.0, 493.88, 523.25, 0,
    ],
    bass: [
      261.63, 0, 0, 0, 261.63, 0, 0, 0,
      246.94, 0, 0, 0, 220.0, 0, 0, 0,
      174.61, 0, 0, 0, 196.0, 0, 0, 0,
      261.63, 0, 0, 0, 196.0, 0, 0, 0,
    ],
  },

  festival: {
    stepMs: 215,
    leadType: 'triangle',
    leadVol: 0.036,
    leadDur: 0.21,
    bassType: 'sine',
    bassVol: 0.028,
    bassDur: 0.26,
    // Canlı, güneşli G majör / bahar festival melodisi
    lead: [
      587.33, 659.25, 783.99, 0, 880.0, 783.99, 659.25, 587.33,
      659.25, 0, 783.99, 880.0, 987.77, 0, 783.99, 0,
      880.0, 987.77, 1046.5, 987.77, 880.0, 783.99, 659.25, 0,
      783.99, 659.25, 587.33, 659.25, 783.99, 0, 587.33, 0,
    ],
    bass: [
      196.0, 0, 293.66, 0, 196.0, 0, 293.66, 0,
      246.94, 0, 329.63, 0, 196.0, 0, 293.66, 0,
      261.63, 0, 329.63, 0, 220.0, 0, 293.66, 0,
      196.0, 0, 293.66, 0, 196.0, 246.94, 293.66, 0,
    ],
  },

  race: {
    stepMs: 145,
    leadType: 'triangle',
    leadVol: 0.04,
    leadDur: 0.14,
    bassType: 'triangle',
    bassVol: 0.032,
    bassDur: 0.16,
    // Hızlı, enerjik otobüs yarışı temposu
    lead: [
      587.33, 783.99, 880.0, 783.99, 987.77, 880.0, 783.99, 659.25,
      783.99, 880.0, 987.77, 1046.5, 1174.66, 0, 987.77, 880.0,
      1046.5, 987.77, 880.0, 783.99, 880.0, 783.99, 659.25, 587.33,
      659.25, 783.99, 880.0, 987.77, 1174.66, 987.77, 783.99, 0,
    ],
    bass: [
      196.0, 196.0, 293.66, 0, 196.0, 196.0, 293.66, 0,
      246.94, 246.94, 329.63, 0, 220.0, 220.0, 293.66, 0,
      261.63, 261.63, 329.63, 0, 220.0, 220.0, 293.66, 0,
      196.0, 246.94, 293.66, 329.63, 392.0, 0, 293.66, 0,
    ],
  },

  summer: {
    oceanWaves: true,
    stepMs: 225,
    leadType: 'triangle',
    leadVol: 0.034,
    leadDur: 0.23,
    bassType: 'sine',
    bassVol: 0.025,
    bassDur: 0.32,
    // Ferah, neşeli, güneşli D majör Sinop sahil/yaz melodisi
    lead: [
      587.33, 739.99, 880.0, 0, 1174.66, 0, 987.77, 880.0,
      739.99, 0, 659.25, 739.99, 880.0, 0, 587.33, 0,
      659.25, 783.99, 987.77, 0, 880.0, 783.99, 739.99, 659.25,
      587.33, 739.99, 880.0, 987.77, 880.0, 0, 739.99, 0,
    ],
    bass: [
      146.83, 0, 220.0, 0, 146.83, 0, 220.0, 0,
      196.0, 0, 293.66, 0, 220.0, 0, 146.83, 0,
      196.0, 0, 246.94, 0, 220.0, 0, 277.18, 0,
      146.83, 0, 220.0, 0, 196.0, 0, 146.83, 0,
    ],
  },

  sinop_night: {
    stepMs: 365,
    leadType: 'sine',
    leadVol: 0.021,
    leadDur: 0.5,
    bassType: 'triangle',
    bassVol: 0.017,
    bassDur: 0.68,
    oceanWaves: true,
    // Zelda'nın sahildeki kendi yeri: sakin yıldızlı gece + hafif dalga fısıltısı
    lead: [
      587.33, 0, 739.99, 0, 880.0, 0, 739.99, 0,
      659.25, 0, 587.33, 0, 493.88, 0, 0, 0,
      587.33, 0, 659.25, 0, 739.99, 0, 880.0, 0,
      739.99, 0, 659.25, 0, 587.33, 0, 0, 0,
    ],
    bass: [
      146.83, 0, 0, 0, 220.0, 0, 0, 0,
      196.0, 0, 0, 0, 246.94, 0, 0, 0,
      196.0, 0, 0, 0, 220.0, 0, 0, 0,
      146.83, 0, 0, 0, 146.83, 0, 0, 0,
    ],
  },

  goynuk_morning: {
    stepMs: 235,
    leadType: 'triangle',
    leadVol: 0.033,
    leadDur: 0.24,
    bassType: 'sine',
    bassVol: 0.023,
    bassDur: 0.34,
    // Parlak sabah 08:30 Göynük tarlası — neşeli, kıpır kıpır köy sabahı melodisi (C majör)
    lead: [
      523.25, 659.25, 783.99, 0, 880.0, 783.99, 659.25, 0,
      587.33, 659.25, 783.99, 659.25, 523.25, 0, 392.0, 0,
      440.0, 523.25, 659.25, 0, 783.99, 659.25, 587.33, 523.25,
      587.33, 659.25, 783.99, 880.0, 783.99, 0, 523.25, 0,
    ],
    bass: [
      130.81, 0, 196.0, 0, 164.81, 0, 196.0, 0,
      146.83, 0, 196.0, 0, 130.81, 0, 196.0, 0,
      174.61, 0, 220.0, 0, 196.0, 0, 246.94, 0,
      146.83, 0, 196.0, 0, 130.81, 0, 196.0, 0,
    ],
  },

  wedding_beat: {
    stepMs: 170,
    leadType: 'triangle',
    leadVol: 0.036,
    leadDur: 0.16,
    bassType: 'triangle',
    bassVol: 0.028,
    bassDur: 0.19,
    // Bolu / Göynük düğün meydanı enerjik oyun havası / Kuma Savaşları ritmi!
    lead: [
      587.33, 659.25, 739.99, 783.99, 880.0, 783.99, 739.99, 659.25,
      739.99, 659.25, 587.33, 0, 659.25, 739.99, 587.33, 0,
      880.0, 880.0, 987.77, 880.0, 783.99, 739.99, 659.25, 739.99,
      659.25, 587.33, 554.37, 587.33, 739.99, 659.25, 587.33, 0,
    ],
    bass: [
      146.83, 0, 220.0, 146.83, 146.83, 0, 220.0, 0,
      164.81, 0, 220.0, 164.81, 146.83, 0, 220.0, 0,
      196.0, 0, 293.66, 196.0, 164.81, 0, 220.0, 0,
      146.83, 220.0, 164.81, 220.0, 146.83, 0, 220.0, 0,
    ],
  },

  goynuk_night: {
    stepMs: 350,
    leadType: 'sine',
    leadVol: 0.028,
    leadDur: 0.48,
    bassType: 'triangle',
    bassVol: 0.018,
    bassDur: 0.65,
    // Ceviz ağacı salıncağı & Ağustos meteor yağmuru — çok sakin, sıcak yıldızlı gece melodisi
    lead: [
      659.25, 0, 783.99, 0, 987.77, 0, 880.0, 0,
      783.99, 0, 659.25, 0, 587.33, 0, 0, 0,
      523.25, 0, 659.25, 0, 783.99, 0, 659.25, 0,
      587.33, 0, 493.88, 0, 523.25, 0, 0, 0,
    ],
    bass: [
      164.81, 0, 0, 0, 246.94, 0, 0, 0,
      196.0, 0, 0, 0, 220.0, 0, 0, 0,
      130.81, 0, 0, 0, 196.0, 0, 0, 0,
      146.83, 0, 0, 0, 130.81, 0, 0, 0,
    ],
  },

  autumn_campus: {
    stepMs: 235,
    leadType: 'triangle',
    leadVol: 0.033,
    leadDur: 0.25,
    bassType: 'sine',
    bassVol: 0.023,
    bassDur: 0.36,
    // 6. Bölüm 1. Etap — Eylül sonu Düzce sonbahar kampüsü: tatlı, nostaljik ve kıpır kıpır A minör / F majör
    lead: [
      659.25, 0, 587.33, 523.25, 659.25, 783.99, 880.0, 0,
      783.99, 698.46, 659.25, 587.33, 523.25, 0, 440.0, 0,
      523.25, 587.33, 698.46, 0, 880.0, 783.99, 698.46, 659.25,
      587.33, 659.25, 523.25, 493.88, 440.0, 0, 0, 0,
    ],
    bass: [
      220.0, 0, 329.63, 0, 174.61, 0, 261.63, 0,
      130.81, 0, 196.0, 0, 146.83, 0, 220.0, 0,
      174.61, 0, 261.63, 0, 130.81, 0, 196.0, 0,
      146.83, 0, 164.81, 0, 220.0, 0, 0, 0,
    ],
  },

  duzce_rain: {
    stepMs: 185,
    leadType: 'triangle',
    leadVol: 0.034,
    leadDur: 0.19,
    bassType: 'triangle',
    bassVol: 0.025,
    bassDur: 0.24,
    // 6. Bölüm 3. Etap — 15 Ekim sağanak Düzce yağmuru ("Kırmızı Ayakkabıyı Islatma!" tempolu kaçış)
    lead: [
      587.33, 0, 698.46, 659.25, 587.33, 523.25, 587.33, 0,
      698.46, 783.99, 880.0, 783.99, 698.46, 659.25, 587.33, 0,
      523.25, 587.33, 698.46, 0, 783.99, 698.46, 659.25, 587.33,
      659.25, 587.33, 554.37, 587.33, 698.46, 0, 587.33, 0,
    ],
    bass: [
      146.83, 0, 220.0, 0, 146.83, 0, 220.0, 0,
      174.61, 0, 261.63, 0, 196.0, 0, 220.0, 0,
      233.08, 0, 293.66, 0, 174.61, 0, 261.63, 0,
      164.81, 0, 220.0, 0, 146.83, 0, 220.0, 0,
    ],
  },

  waffle_warm: {
    stepMs: 320,
    leadType: 'sine',
    leadVol: 0.031,
    leadDur: 0.44,
    bassType: 'triangle',
    bassVol: 0.02,
    bassDur: 0.58,
    // 6. Bölüm 2. Etap (Beçi Kafe) & 4. Etap Finali (21 Ekim Waffle Kitchen 6. Ay) sıcak akustik melodi
    lead: [
      523.25, 0, 659.25, 0, 783.99, 0, 880.0, 783.99,
      698.46, 0, 659.25, 0, 587.33, 0, 0, 0,
      587.33, 0, 698.46, 0, 880.0, 0, 783.99, 659.25,
      523.25, 0, 587.33, 659.25, 523.25, 0, 0, 0,
    ],
    bass: [
      130.81, 0, 196.0, 0, 220.0, 0, 0, 0,
      174.61, 0, 261.63, 0, 196.0, 0, 0, 0,
      146.83, 0, 220.0, 0, 196.0, 0, 0, 0,
      130.81, 0, 196.0, 0, 130.81, 0, 0, 0,
    ],
  },
};

class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmPlaying = false;
    this.bgmMode = 'night';
    this.suspendedForBg = false;
    this.waveTimer = null;
  }

  init(enabled = true) {
    this.enabled = Boolean(enabled);
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    if (this.suspendedForBg) return;
    const ctx = this.ensureContext();
    if (ctx && this.enabled && !this.bgmPlaying) {
      this.startBgm();
    }
  }

  suspendForBackground() {
    this.suspendedForBg = true;
    this.stopBgm();
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resumeFromBackground() {
    this.suspendedForBg = false;
    if (!this.enabled) return;
    if (this.ctx) {
      this.ctx
        .resume()
        .then(() => {
          if (this.enabled && !this.suspendedForBg && !this.bgmPlaying) {
            this.startBgm();
          }
        })
        .catch(() => {});
    }
  }

  setBgmMode(mode = 'night') {
    const valid = BGM_TRACKS[mode] ? mode : 'night';
    if (this.bgmMode === valid) return;
    this.bgmMode = valid;
    this.bgmStep = 0;
    if (this.bgmPlaying) {
      this.stopBgm();
      this.startBgm();
    }
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.stopBgm();
    } else {
      this.ensureContext();
      this.startBgm();
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) {
      this.playClick();
    }
    return this.enabled;
  }

  playTone(freq, {
    duration = 0.14,
    type = 'triangle',
    volume = 0.14,
    slideTo = null,
    delay = 0,
  } = {}) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.playTone(587.33, { duration: 0.07, type: 'sine', volume: 0.1, slideTo: 740 });
  }

  playJump() {
    this.playTone(340, { duration: 0.15, type: 'triangle', volume: 0.13, slideTo: 620 });
  }

  playCoin() {
    this.playTone(784, { duration: 0.09, type: 'sine', volume: 0.12 });
    this.playTone(1046.5, { duration: 0.14, type: 'sine', volume: 0.11, delay: 0.06 });
  }

  playStar() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.18, type: 'triangle', volume: 0.13, delay: i * 0.07 });
    });
  }

  playHurt() {
    this.playTone(300, { duration: 0.16, type: 'sawtooth', volume: 0.08, slideTo: 150 });
    this.playTone(210, { duration: 0.18, type: 'triangle', volume: 0.09, delay: 0.08, slideTo: 130 });
  }

  playRespawn() {
    this.playTone(392, { duration: 0.12, type: 'sine', volume: 0.1, slideTo: 523.25 });
    this.playTone(523.25, { duration: 0.16, type: 'sine', volume: 0.1, delay: 0.1, slideTo: 659.25 });
  }

  playCheckpoint() {
    this.playTone(523.25, { duration: 0.12, type: 'triangle', volume: 0.12 });
    this.playTone(659.25, { duration: 0.12, type: 'triangle', volume: 0.12, delay: 0.08 });
    this.playTone(783.99, { duration: 0.22, type: 'triangle', volume: 0.13, delay: 0.16 });
  }

  playWin() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
    const delays = [0, 0.09, 0.18, 0.27, 0.42, 0.54];
    melody.forEach((n, i) => {
      this.playTone(n, {
        duration: i === melody.length - 1 ? 0.45 : 0.16,
        type: 'triangle',
        volume: 0.14,
        delay: delays[i],
      });
    });
  }

  playSplat() {
    this.playTone(230, { duration: 0.09, type: 'triangle', volume: 0.14, slideTo: 95 });
    this.playTone(540, { duration: 0.12, type: 'sine', volume: 0.11, slideTo: 860, delay: 0.05 });
  }

  playBuzz() {
    this.playTone(150, { duration: 0.11, type: 'sawtooth', volume: 0.09, slideTo: 90 });
    this.playTone(440, { duration: 0.07, type: 'square', volume: 0.05, slideTo: 180, delay: 0.05 });
    this.playTone(115, { duration: 0.18, type: 'sawtooth', volume: 0.07, slideTo: 55, delay: 0.11 });
  }

  playSwitchOn() {
    this.playTone(420, { duration: 0.06, type: 'square', volume: 0.07, slideTo: 620 });
    this.playTone(659.25, { duration: 0.16, type: 'triangle', volume: 0.12, delay: 0.06 });
    this.playTone(880, { duration: 0.22, type: 'sine', volume: 0.12, delay: 0.14 });
  }

  playTrampoline() {
    this.playTone(260, { duration: 0.16, type: 'sine', volume: 0.14, slideTo: 690 });
    this.playTone(520, { duration: 0.15, type: 'triangle', volume: 0.1, slideTo: 880, delay: 0.07 });
  }

  playZorbBounce() {
    this.playTone(210, { duration: 0.14, type: 'sine', volume: 0.15, slideTo: 560 });
    this.playTone(460, { duration: 0.16, type: 'sine', volume: 0.11, slideTo: 820, delay: 0.06 });
  }

  playHatPop() {
    this.playTone(320, { duration: 0.08, type: 'triangle', volume: 0.13, slideTo: 660 });
    this.playTone(740, { duration: 0.12, type: 'sine', volume: 0.11, delay: 0.06, slideTo: 980 });
  }

  // --- 3. Bölüm Yeni Efekt Sesleri ---

  // F1 start ışıkları: kırmızı bip / yeşil biiip!
  playF1Beep(isGo = false) {
    if (isGo) {
      this.playTone(880, { duration: 0.34, type: 'triangle', volume: 0.16, slideTo: 940 });
      this.playTone(1318.5, { duration: 0.3, type: 'sine', volume: 0.11, delay: 0.03 });
    } else {
      this.playTone(440, { duration: 0.14, type: 'triangle', volume: 0.14 });
    }
  }

  // Kırmızı kalpli balona tutunup süzülme
  playBalloonGrab() {
    this.playTone(480, { duration: 0.14, type: 'sine', volume: 0.12, slideTo: 760 });
    this.playTone(760, { duration: 0.18, type: 'triangle', volume: 0.08, slideTo: 920, delay: 0.06 });
  }

  // Konser hoparlörü ritmik bas zıplatması
  playBassBounce() {
    this.playTone(115, { duration: 0.18, type: 'sine', volume: 0.2, slideTo: 58 });
    this.playTone(220, { duration: 0.14, type: 'triangle', volume: 0.12, slideTo: 520, delay: 0.03 });
  }

  // Uyuyan kedi "Miyav!"
  playMeow() {
    this.playTone(580, { duration: 0.12, type: 'sine', volume: 0.12, slideTo: 860 });
    this.playTone(840, { duration: 0.16, type: 'sine', volume: 0.11, slideTo: 540, delay: 0.1 });
  }

  // Kampüs fıskiyesi su sıçraması
  playSplash() {
    this.playTone(420, { duration: 0.1, type: 'sine', volume: 0.1, slideTo: 220 });
    this.playTone(620, { duration: 0.12, type: 'triangle', volume: 0.08, slideTo: 300, delay: 0.04 });
  }

  // Zelda'nın Sinop otobüsü pembe-mavi nitro turbo alevi!
  playNitro() {
    this.playTone(220, { duration: 0.28, type: 'sawtooth', volume: 0.08, slideTo: 880 });
    this.playTone(440, { duration: 0.36, type: 'triangle', volume: 0.12, slideTo: 1240, delay: 0.06 });
  }

  // Otobüs otogara yanaşırken tatlı fren sesi
  playBusBrake() {
    this.playTone(320, { duration: 0.34, type: 'sine', volume: 0.08, slideTo: 120 });
    this.playTone(190, { duration: 0.28, type: 'triangle', volume: 0.06, slideTo: 85, delay: 0.08 });
  }

  // --- 1. Bölüm ("İlk Buluşma") Özel Efekt Sesleri ---

  // DM balonuna zıplama / bildirim "tık" sesi
  playDmClick() {
    this.playTone(698.46, { duration: 0.075, type: 'sine', volume: 0.12, slideTo: 880 });
    this.playTone(1046.5, { duration: 0.09, type: 'triangle', volume: 0.08, delay: 0.045 });
  }

  // "Ortak yön!" keşfi neşeli mini tınısı
  playCommonTrait() {
    this.playTone(587.33, { duration: 0.1, type: 'triangle', volume: 0.12 });
    this.playTone(783.99, { duration: 0.11, type: 'triangle', volume: 0.12, delay: 0.065 });
    this.playTone(1046.5, { duration: 0.18, type: 'sine', volume: 0.13, delay: 0.13 });
  }

  // Marmaray kapısı kapanma uyarısı ("dıt-dıt")
  playDoorWarn() {
    this.playTone(920, { duration: 0.07, type: 'square', volume: 0.055 });
    this.playTone(920, { duration: 0.07, type: 'square', volume: 0.055, delay: 0.11 });
  }

  // Marmaray kapısı kapanma mekanik sesi
  playDoorClose() {
    this.playTone(210, { duration: 0.14, type: 'triangle', volume: 0.09, slideTo: 115 });
  }

  // Kumpirci üstünden sekme
  playKumpirBounce() {
    this.playTone(310, { duration: 0.09, type: 'triangle', volume: 0.13, slideTo: 640 });
    this.playTone(720, { duration: 0.13, type: 'sine', volume: 0.1, delay: 0.055, slideTo: 920 });
  }

  // Ufak Düzce Belediyesi otobüsü kornası ("bip bip!")
  playMiniBusHorn() {
    this.playTone(520, { duration: 0.09, type: 'triangle', volume: 0.13, slideTo: 540 });
    this.playTone(620, { duration: 0.12, type: 'triangle', volume: 0.13, delay: 0.14, slideTo: 650 });
  }

  // Mackbear bekleme saati tık-tık sesi
  playClockTick() {
    this.playTone(1120, { duration: 0.035, type: 'sine', volume: 0.055, slideTo: 880 });
  }

  // 30 Nisan WhatsApp Geçidi parıltılı açılış efekti
  playWhatsappPortal() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.2, type: 'sine', volume: 0.12, delay: i * 0.065 });
    });
  }

  // Psikopat Kaz "VAK!" vaklama sesi
  playGooseHonk() {
    this.playTone(390, { duration: 0.1, type: 'sawtooth', volume: 0.085, slideTo: 270 });
    this.playTone(430, { duration: 0.11, type: 'triangle', volume: 0.11, slideTo: 295, delay: 0.095 });
  }

  // DM balonu ✓✓ yaylanma & kayma başlangıç sesi
  playDmSpring() {
    this.playTone(340, { duration: 0.11, type: 'sine', volume: 0.11, slideTo: 620 });
    this.playTone(880, { duration: 0.09, type: 'triangle', volume: 0.09, delay: 0.055 });
    this.playTone(1174.66, { duration: 0.12, type: 'sine', volume: 0.08, delay: 0.1 });
  }

  // Boğaz Vapuru yumuşak düdük sesi
  playFerryWhistle() {
    this.playTone(233.08, { duration: 0.36, type: 'triangle', volume: 0.085, slideTo: 226 });
    this.playTone(293.66, { duration: 0.36, type: 'sine', volume: 0.075, slideTo: 288 });
  }

  // Vapur bacasından sıcak buhar yükselme sesi
  playSteamLift() {
    this.playTone(320, { duration: 0.2, type: 'sine', volume: 0.1, slideTo: 740 });
    this.playTone(540, { duration: 0.22, type: 'triangle', volume: 0.075, slideTo: 980, delay: 0.04 });
  }

  // Yıldız Sarayı kamera deklanşör (📸) sesi
  playCameraShutter() {
    this.playTone(1350, { duration: 0.045, type: 'square', volume: 0.06, slideTo: 320 });
    this.playTone(980, { duration: 0.055, type: 'triangle', volume: 0.085, slideTo: 420, delay: 0.055 });
    this.playTone(1046.5, { duration: 0.14, type: 'sine', volume: 0.08, delay: 0.11 });
  }

  // --- Menü, Harita, Anı Defteri & İris Geçişi Kristal UI Sesleri ---

  // Parmak dostu hafif kristal dokunma sesi
  playUiTap() {
    this.playTone(740, { duration: 0.065, type: 'sine', volume: 0.09, slideTo: 987.77 });
  }

  // Haritada durak seçme tınısı
  playNodeSelect() {
    this.playTone(659.25, { duration: 0.09, type: 'sine', volume: 0.1 });
    this.playTone(987.77, { duration: 0.13, type: 'triangle', volume: 0.09, delay: 0.05 });
  }

  // Avatarın harita patikasında pıtı pıtı sekmesi
  playAvatarStep() {
    this.playTone(520 + Math.random() * 110, { duration: 0.045, type: 'sine', volume: 0.055, slideTo: 720 });
  }

  // Anı Defteri sayfa/kart açma tınısı
  playAlbumFlip() {
    this.playTone(587.33, { duration: 0.08, type: 'sine', volume: 0.085, slideTo: 880 });
    this.playTone(1174.66, { duration: 0.12, type: 'sine', volume: 0.075, delay: 0.05 });
  }

  // Nintendo tarzı kalp iris kapanış / açılış geçiş sesi
  playIrisWipe(closing = true) {
    if (closing) {
      this.playTone(783.99, { duration: 0.18, type: 'sine', volume: 0.075, slideTo: 440 });
    } else {
      this.playTone(493.88, { duration: 0.2, type: 'sine', volume: 0.075, slideTo: 880 });
    }
  }

  // --- 4. Bölüm (Sinop Yazı) Özel Ses Efektleri ---

  // Sahil bisikleti klasik çift "çın-çın!" zil sesi
  playBikeBell() {
    this.playTone(1318.5, { duration: 0.14, type: 'sine', volume: 0.11 });
    this.playTone(2637.0, { duration: 0.1, type: 'sine', volume: 0.05 });
    this.playTone(1318.5, { duration: 0.18, type: 'sine', volume: 0.11, delay: 0.11 });
    this.playTone(2637.0, { duration: 0.13, type: 'sine', volume: 0.05, delay: 0.11 });
  }

  // Kano kürek & dalga sıçrama sesi
  playKayakSplash() {
    this.playTone(290, { duration: 0.14, type: 'sine', volume: 0.1, slideTo: 540 });
    this.playTone(580, { duration: 0.12, type: 'triangle', volume: 0.07, slideTo: 860, delay: 0.05 });
  }

  // Sinirli yaz arısı vızıltısı
  playBeeBuzz() {
    this.playTone(225, { duration: 0.12, type: 'sawtooth', volume: 0.055, slideTo: 265 });
    this.playTone(255, { duration: 0.11, type: 'sawtooth', volume: 0.05, slideTo: 210, delay: 0.09 });
  }

  // Gün batımı "Hoşt!" yarasası minik ciyaklama/kanat sesi
  playBatSqueak() {
    this.playTone(1480, { duration: 0.08, type: 'sine', volume: 0.08, slideTo: 980 });
    this.playTone(1640, { duration: 0.09, type: 'triangle', volume: 0.075, slideTo: 1120, delay: 0.075 });
  }

  // Sahildeki kendi yerinde gelen sıcak sesli telefon çalma sesi
  playPhoneRing() {
    const notes = [659.25, 783.99, 987.77, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.13, type: 'sine', volume: 0.095, delay: i * 0.075 });
    });
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.13, type: 'sine', volume: 0.085, delay: 0.42 + i * 0.075 });
    });
  }

  // --- 5. Bölüm (Göynük & Kuma Savaşları) Özel Ses Efektleri ---

  // Sabah 08:30 tatlı horoz / köy sabahı tınısı
  playRooster() {
    this.playTone(587.33, { duration: 0.12, type: 'triangle', volume: 0.09, slideTo: 880 });
    this.playTone(880, { duration: 0.14, type: 'triangle', volume: 0.095, slideTo: 1046.5, delay: 0.12 });
    this.playTone(987.77, { duration: 0.24, type: 'sine', volume: 0.085, slideTo: 659.25, delay: 0.26 });
  }

  // Dev sinek vızıltısı
  playFlyBuzz() {
    this.playTone(175, { duration: 0.14, type: 'sawtooth', volume: 0.055, slideTo: 215 });
    this.playTone(210, { duration: 0.12, type: 'sawtooth', volume: 0.05, slideTo: 165, delay: 0.1 });
  }

  // "SEVGİLİM VAR! 🚫" enerji dalgası / geri itme sesi
  playRepelWave() {
    this.playTone(523.25, { duration: 0.09, type: 'triangle', volume: 0.13, slideTo: 880 });
    this.playTone(1046.5, { duration: 0.14, type: 'sine', volume: 0.11, slideTo: 659.25, delay: 0.06 });
  }

  // DJ masası oyun havası / Bolulu dayı halay coşku sesi
  playHalayCheer() {
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.11, type: 'triangle', volume: 0.12, delay: i * 0.065 });
    });
  }

  // Zelda Kudurma Barı dolunca gökten şimşek çakma sesi!
  playLightningZap() {
    this.playTone(220, { duration: 0.18, type: 'sawtooth', volume: 0.12, slideTo: 72 });
    this.playTone(640, { duration: 0.1, type: 'square', volume: 0.075, slideTo: 120, delay: 0.04 });
    this.playTone(145, { duration: 0.26, type: 'sawtooth', volume: 0.1, slideTo: 55, delay: 0.12 });
  }

  // Gizlilik etabında Emirhan kıpırdanma uyarısı / yakalanma sesi
  playStealthAlert(caught = false) {
    if (caught) {
      this.playTone(460, { duration: 0.14, type: 'sawtooth', volume: 0.12, slideTo: 220 });
      this.playTone(320, { duration: 0.2, type: 'square', volume: 0.09, slideTo: 140, delay: 0.1 });
    } else {
      this.playTone(740, { duration: 0.09, type: 'sine', volume: 0.085, slideTo: 880 });
    }
  }

  // Emirhan telefon kilidi mini-oyunu tık / hata sesi
  playPhoneError() {
    this.playTone(260, { duration: 0.1, type: 'square', volume: 0.075, slideTo: 210 });
    this.playTone(210, { duration: 0.12, type: 'square', volume: 0.07, slideTo: 170, delay: 0.11 });
  }

  // Finalde gökyüzünden kayan büyük Ağustos yıldızı parıltısı
  playMeteorWish() {
    const notes = [659.25, 783.99, 987.77, 1318.5, 1567.98];
    notes.forEach((n, i) => {
      this.playTone(n, { duration: 0.26, type: 'sine', volume: 0.085, delay: i * 0.075 });
    });
  }

  // --- 5. Bölüm v3 Yeni Engel Sesleri ---

  // Çürük kiremit çatı çıtırtısı / çöküş sesi
  playTileCrack(crumbled = false) {
    if (crumbled) {
      this.playTone(230, { duration: 0.14, type: 'sawtooth', volume: 0.075, slideTo: 82 });
      this.playTone(145, { duration: 0.18, type: 'triangle', volume: 0.08, slideTo: 58, delay: 0.05 });
    } else {
      this.playTone(540, { duration: 0.055, type: 'triangle', volume: 0.07, slideTo: 320 });
      this.playTone(420, { duration: 0.06, type: 'square', volume: 0.045, slideTo: 240, delay: 0.04 });
    }
  }

  // Düğünde uçan bahşiş fırlatma / geri sektirme sesi
  playTipThrow(deflected = false) {
    if (deflected) {
      this.playTone(520, { duration: 0.09, type: 'triangle', volume: 0.11, slideTo: 980 });
      this.playTone(880, { duration: 0.12, type: 'sine', volume: 0.09, slideTo: 1240, delay: 0.045 });
    } else {
      this.playTone(390, { duration: 0.11, type: 'sine', volume: 0.075, slideTo: 560 });
    }
  }

  // Spor salonu ağırlık makinesi elektrik kıvılcımı / uyarı cızırtısı
  playElectricSpark(active = true) {
    if (active) {
      this.playTone(820, { duration: 0.08, type: 'sawtooth', volume: 0.065, slideTo: 290 });
      this.playTone(620, { duration: 0.1, type: 'square', volume: 0.05, slideTo: 190, delay: 0.06 });
    } else {
      this.playTone(960, { duration: 0.045, type: 'square', volume: 0.035, slideTo: 780 });
    }
  }

  // Gizlilik odasında gıcırdayan parke ("GICIRT!") veya şarj kablosu ("TAK!")
  playCreakOrTrip(isCable = false) {
    if (isCable) {
      this.playTone(210, { duration: 0.07, type: 'square', volume: 0.085, slideTo: 125 });
      this.playTone(340, { duration: 0.06, type: 'triangle', volume: 0.075, slideTo: 160, delay: 0.05 });
    } else {
      this.playTone(320, { duration: 0.14, type: 'sawtooth', volume: 0.07, slideTo: 480 });
      this.playTone(460, { duration: 0.16, type: 'triangle', volume: 0.065, slideTo: 240, delay: 0.09 });
    }
  }

  // --- 6. Bölüm ("Düzce'ye Dönüş & 6. Ay") Özel Ses Efektleri ---

  // Kız Yurdu oda ışığı "ÇAT!" diye kapatma sesi
  playLightSnap() {
    this.playTone(980, { duration: 0.035, type: 'square', volume: 0.075, slideTo: 240 });
    this.playTone(180, { duration: 0.06, type: 'triangle', volume: 0.08, delay: 0.025, slideTo: 110 });
  }

  // Yemekhane merdivenlerinde kaygan sonbahar yaprağı kayma sesi
  playLeafSlip() {
    this.playTone(460, { duration: 0.11, type: 'sine', volume: 0.09, slideTo: 780 });
    this.playTone(680, { duration: 0.12, type: 'triangle', volume: 0.075, slideTo: 360, delay: 0.05 });
  }

  // "YOL GÖSTER! 👉" 1. sınıf öğrencisine yön tarif etme neşeli sesi
  playGuideCheer() {
    this.playTone(587.33, { duration: 0.08, type: 'triangle', volume: 0.12, slideTo: 783.99 });
    this.playTone(880, { duration: 0.11, type: 'sine', volume: 0.11, delay: 0.055, slideTo: 1174.66 });
  }

  // 101 Okey taşı şıkırtısı / 101 açma zafer akoru
  playOkeyTile(isWin = false) {
    if (isWin) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.playTone(n, { duration: 0.2, type: 'triangle', volume: 0.12, delay: i * 0.055 });
      });
    } else {
      this.playTone(1180, { duration: 0.045, type: 'triangle', volume: 0.11, slideTo: 620 });
      this.playTone(840, { duration: 0.04, type: 'sine', volume: 0.08, delay: 0.03, slideTo: 480 });
    }
  }

  // Sonbahar rüzgarı & uçan ters şemsiye uğultusu
  playWindGust() {
    this.playTone(240, { duration: 0.22, type: 'sine', volume: 0.085, slideTo: 490 });
    this.playTone(360, { duration: 0.24, type: 'triangle', volume: 0.06, slideTo: 210, delay: 0.08 });
  }

  // El yapımı 2 sayfalık yeşil anı kartı açılış sesi
  playCardFlip() {
    this.playTone(520, { duration: 0.09, type: 'sine', volume: 0.09, slideTo: 840 });
    this.playTone(783.99, { duration: 0.16, type: 'triangle', volume: 0.095, delay: 0.06, slideTo: 1046.5 });
  }

  // Sakin gece sahili için sentezlenmiş yumuşak deniz dalgası fısıltısı
  _playGentleOceanWave() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const dur = 3.8;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * dur);
    if (!this._oceanWaveBuffer || this._oceanWaveBuffer.sampleRate !== sampleRate || this._oceanWaveBuffer.length !== length) {
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this._oceanWaveBuffer = buffer;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = this._oceanWaveBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(520, ctx.currentTime + dur * 0.45);
    filter.frequency.linearRampToValueAtTime(190, ctx.currentTime + dur);

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.032, now + dur * 0.42);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + dur + 0.05);
  }

  startBgm() {
    if (!this.enabled || this.bgmPlaying) return;
    if (!this.ctx || this.ctx.state !== 'running') return;

    const track = BGM_TRACKS[this.bgmMode] || BGM_TRACKS.night;
    this.bgmPlaying = true;

    this.bgmTimer = window.setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const idx = this.bgmStep % track.lead.length;
      const note = track.lead[idx];
      const bassNote = track.bass[idx];

      if (note > 0) {
        this.playTone(note, { duration: track.leadDur, type: track.leadType, volume: track.leadVol });
      }
      if (bassNote > 0) {
        this.playTone(bassNote, { duration: track.bassDur, type: track.bassType, volume: track.bassVol });
      }
      this.bgmStep += 1;
    }, track.stepMs);

    if (track.oceanWaves) {
      this._playGentleOceanWave();
      this.waveTimer = window.setInterval(() => {
        if (this.enabled && this.bgmPlaying && BGM_TRACKS[this.bgmMode]?.oceanWaves) {
          this._playGentleOceanWave();
        }
      }, 4600);
    }
  }

  stopBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.waveTimer) {
      window.clearInterval(this.waveTimer);
      this.waveTimer = null;
    }
  }
}

export const sound = new SoundManager();
