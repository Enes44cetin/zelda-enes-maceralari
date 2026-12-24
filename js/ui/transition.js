import { sound } from '../audio.js';

// Klasik Nintendo tarzı Kalp İris (Heart Wipe) ekran geçişi!
// Açılış <-> Harita <-> Bölüm geçişlerinde ekran ortasından yumuşak bir kalp
// kapanıp açılır; geçiş esnasında yanlışlıkla çift dokunmayı engeller.

export class HeartIrisTransition {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.active = false;
    this.rafId = null;
  }

  run(onMidpoint, onComplete = null) {
    if (this.active) {
      if (onMidpoint) onMidpoint();
      if (onComplete) onComplete();
      return;
    }

    this.active = true;
    this.canvas.classList.add('active');
    sound.playIrisWipe(true);

    const closeDur = 300;
    const holdDur = 65;
    const openDur = 330;
    const startTime = performance.now();
    let midpointFired = false;
    let openSoundFired = false;

    const tick = (now) => {
      const elapsed = now - startTime;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const tw = Math.round(w * dpr);
      const th = Math.round(h * dpr);
      if (this.canvas.width !== tw || this.canvas.height !== th) {
        this.canvas.width = tw;
        this.canvas.height = th;
      }

      const maxScale = Math.hypot(w, h) * 0.085;
      let scale = maxScale;

      if (elapsed < closeDur) {
        const t = elapsed / closeDur;
        const eased = 1 - Math.pow(t, 2.2);
        scale = maxScale * eased;
      } else if (elapsed < closeDur + holdDur) {
        scale = 0;
        if (!midpointFired) {
          midpointFired = true;
          if (onMidpoint) onMidpoint();
        }
      } else if (elapsed < closeDur + holdDur + openDur) {
        if (!midpointFired) {
          midpointFired = true;
          if (onMidpoint) onMidpoint();
        }
        if (!openSoundFired) {
          openSoundFired = true;
          sound.playIrisWipe(false);
        }
        const t = (elapsed - closeDur - holdDur) / openDur;
        const eased = 1 - Math.pow(1 - t, 2.4);
        scale = maxScale * eased;
      } else {
        this._clear();
        this.active = false;
        this.canvas.classList.remove('active');
        this.rafId = null;
        if (onComplete) onComplete();
        return;
      }

      this._drawHeartMask(dpr, w, h, scale);
      this.rafId = window.requestAnimationFrame(tick);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  _drawHeartMask(dpr, w, h, scale) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#201b3b';
    ctx.beginPath();
    ctx.rect(0, 0, w, h);

    if (scale > 0.15) {
      this._traceHeart(ctx, w / 2, h / 2, scale);
    }

    ctx.fill('evenodd');

    // Yumuşak pembe-altın kalp çerçeve parıltısı
    if (scale > 0.6) {
      ctx.beginPath();
      this._traceHeart(ctx, w / 2, h / 2, scale);
      ctx.strokeStyle = 'rgba(255, 194, 212, 0.72)';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    ctx.restore();
  }

  _traceHeart(ctx, cx, cy, s) {
    // Klasik yumuşak kalp eğrisi (merkezlenmiş)
    ctx.moveTo(cx, cy + 9.5 * s);
    ctx.bezierCurveTo(cx - 14.5 * s, cy + 1.5 * s, cx - 14 * s, cy - 10.5 * s, cx - 5.6 * s, cy - 10.5 * s);
    ctx.bezierCurveTo(cx - 1.8 * s, cy - 10.5 * s, cx, cy - 6.8 * s, cx, cy - 4.5 * s);
    ctx.bezierCurveTo(cx, cy - 6.8 * s, cx + 1.8 * s, cy - 10.5 * s, cx + 5.6 * s, cy - 10.5 * s);
    ctx.bezierCurveTo(cx + 14 * s, cy - 10.5 * s, cx + 14.5 * s, cy + 1.5 * s, cx, cy + 9.5 * s);
    ctx.closePath();
  }

  _clear() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}
