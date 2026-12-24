import { drawCharacterHead } from '../assets.js';
import { sound } from '../audio.js';

// Bölüm sonlarında veya özel anlarda iki karakterin gerçek yüz fotoğraflarıyla
// kısa diyalog kurduğu hikaye kartı.

export class DialogueController {
  constructor() {
    this.overlay = document.getElementById('dialogue-overlay');
    this.speakerEl = document.getElementById('dialogue-speaker');
    this.textEl = document.getElementById('dialogue-text');
    this.progressEl = document.getElementById('dialogue-progress');
    this.nextBtn = document.getElementById('btn-dialogue-next');

    this.slotZelda = document.getElementById('portrait-zelda');
    this.slotEnes = document.getElementById('portrait-enes');
    this.canvasZelda = document.getElementById('portrait-zelda-canvas');
    this.canvasEnes = document.getElementById('portrait-enes-canvas');

    this.lines = [];
    this.index = 0;
    this.onFinish = null;
    this.active = false;

    this.nextBtn.addEventListener('click', () => this.advance());
    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        this.advance();
      }
    });
  }

  open(lines, onFinish) {
    if (!lines || lines.length === 0) {
      if (onFinish) onFinish();
      return;
    }
    this.lines = lines;
    this.index = 0;
    this.onFinish = onFinish;
    this.active = true;
    this.overlay.classList.remove('hidden');
    this._renderCurrent();
  }

  advance() {
    if (!this.active) return;
    sound.playClick();
    this.index += 1;
    if (this.index >= this.lines.length) {
      this.close();
      if (this.onFinish) this.onFinish();
      return;
    }
    this._renderCurrent();
  }

  close() {
    this.active = false;
    this.overlay.classList.add('hidden');
  }

  _renderCurrent() {
    const line = this.lines[this.index];
    const speaker = line.speaker === 'enes' ? 'enes' : 'zelda';
    const zeldaExpr = line.zeldaExpression || (speaker === 'zelda' ? (line.expression || 'mutlu') : (line.otherExpression || 'mutlu'));
    const enesExpr = line.enesExpression || (speaker === 'enes' ? (line.expression || 'mutlu') : (line.otherExpression || 'mutlu'));

    this.speakerEl.textContent = speaker === 'zelda' ? 'Zelda' : 'Enes';
    this.textEl.textContent = line.text;
    this.progressEl.textContent = `${this.index + 1} / ${this.lines.length}`;
    this.nextBtn.textContent = this.index === this.lines.length - 1 ? 'Harika! ✨' : 'Devam →';

    this.slotZelda.classList.toggle('speaking', speaker === 'zelda');
    this.slotEnes.classList.toggle('speaking', speaker === 'enes');

    this._drawPortrait(this.canvasZelda, 'zelda', zeldaExpr);
    this._drawPortrait(this.canvasEnes, 'enes', enesExpr);
  }

  _drawPortrait(canvas, charId, expression) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const r = canvas.width * 0.39;
    drawCharacterHead(ctx, charId, expression, canvas.width / 2, canvas.height / 2 + 6, r, 1, {
      showDecor: false,
      mirrorWithFacing: false,
      framed: false,
      noShadow: true,
    });
  }
}
