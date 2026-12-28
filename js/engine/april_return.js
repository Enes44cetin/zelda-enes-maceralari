import { drawCharacterSprite } from './player.js';

function ease(t) {
  const p = Math.max(0, Math.min(1, t));
  return p * p * (3 - 2 * p);
}

// 28 Nisan dönüşü. Kapıdan inen Enes'ten doğrudan 30 Nisan'a kes.
export function drawAprilReturn(ctx, w, h, t) {
  ctx.save();
  const rect = (x, y, width, height, radius, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  };
  const dusk = ctx.createLinearGradient(0, 0, 0, h);
  dusk.addColorStop(0, '#161838');
  dusk.addColorStop(0.64, '#64507b');
  dusk.addColorStop(1, '#292748');
  ctx.globalAlpha = ease(t / 0.35);
  ctx.fillStyle = dusk;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, 0);
  for (let i = 0; i < 54; i++) {
    ctx.fillStyle = i % 3 ? '#fff2c88c' : '#fff7dd';
    ctx.fillRect(((i * 137) % w) - w / 2, 30 + (i * 79) % 194, 2, 2);
  }
  for (let x = -w / 2; x < w / 2; x += 86) {
    const top = 185 + Math.sin(x * 0.09) * 37;
    rect(x, top, 84, 190, 3, '#302d51');
    for (let i = 0; i < 12; i++) {
      rect(x + 9 + (i % 4) * 18, top + 12 + Math.floor(i / 4) * 23, 9, 12, 1,
        Math.sin(i + x) > 0 ? '#efb68b88' : '#50426a');
    }
  }
  rect(-w / 2, 319, w, 150, 0, '#262842');
  rect(-w / 2, 364, w, 96, 0, '#554663');
  rect(-w / 2, 364, w, 4, 0, '#a58790');
  for (let i = -12; i <= 12; i++) rect(i * 86, 368, 2, 92, 0, '#403851');
  rect(171, 162, 6, 202, 2, '#252639');
  rect(143, 147, 63, 41, 8, '#fae8c4');
  rect(146, 150, 57, 35, 6, '#324991');
  ctx.textAlign = 'center';
  ctx.font = 'bold 13px "Segoe UI", sans-serif';
  ctx.fillStyle = '#fff5dd';
  ctx.fillText('DURAK', 174, 173);

  const glow = ctx.createRadialGradient(65, 342, 4, 65, 342, 194);
  glow.addColorStop(0, '#ffcd7d99');
  glow.addColorStop(1, '#ffdb9000');
  ctx.fillStyle = glow;
  ctx.fillRect(-130, 146, 390, 314);
  const open = ease((t - 0.72) / 0.46);
  ctx.save();
  ctx.translate(-160 * (1 - ease(t / 0.88)), 0);
  rect(-319, 154, 418, 186, 20, '#e2efff');
  rect(-318, 169, 416, 106, 12, '#19243e');
  rect(-318, 271, 416, 58, 6, '#4378ba');
  rect(-318, 280, 416, 5, 1, '#a5dcff');
  for (let i = 0; i < 4; i++) {
    const x = -307 + 65 * i;
    rect(x, 180, 60, 76, 5, '#577494');
    rect(x + 3, 184, 54, 4, 2, '#ffedbf');
    rect(x + 5, 224, 49, 32, 6, '#324565');
    ctx.fillStyle = '#e9eaff25';
    ctx.beginPath();
    ctx.moveTo(x + 30, 180);
    ctx.lineTo(x + 48, 180);
    ctx.lineTo(x + 22, 256);
    ctx.lineTo(x + 4, 256);
    ctx.fill();
  }
  rect(46, 184, 44, 72, 6, '#627c9b');
  rect(78, 295, 17, 10, 5, '#ffedb9');
  for (const x of [-247, 59]) {
    for (const [r, color] of [[25, '#141628'], [15, '#8590a9'], [8, '#353851']]) {
      rect(x - r, 325 - r, r * 2, r * 2, r, color);
    }
  }
  ctx.font = '800 14px "Segoe UI", sans-serif';
  ctx.fillStyle = '#fff';
  ctx.fillText('DÜZCE BELEDİYESİ', -161, 310);
  rect(-43, 172, 86, 167, 4, '#503943');
  rect(-39, 176, 78, 139, 4, '#ffc889');
  rect(-37, 176, 74, 6, 3, '#fff5d3');
  rect(-33, 188, 4, 113, 2, '#d87a37');
  rect(29, 188, 4, 113, 2, '#d87a37');
  for (let i = 0; i < 3; i++) rect(-40, 305 + 11 * i, 80, 4, 1, '#ffefbf');
  for (const side of [-1, 1]) {
    const x = side < 0 ? -42 - open * 41 : open * 41;
    rect(x, 170, 42, 167, 3, '#1d2942');
    rect(x + 4, 180, 34, 104, 3, '#6588a4');
    rect(x + 5, 295, 32, 34, 2, '#406298');
  }
  ctx.restore();

  const step = ease((t - 1.1) / 1.32);
  const footX = step * 112;
  if (t > 1.06) {
    ctx.globalAlpha = ease((t - 1.06) / 0.24);
    ctx.fillStyle = '#17142966';
    ctx.beginPath();
    ctx.ellipse(footX, 383, 29 * step, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    drawCharacterSprite(ctx, {
      charId: 'enes', time: t, footX, footY: 304 + 79 * ease(step * 1.65),
      expression: 'mutlu', facing: 1, onGround: true,
      isMoving: step < 1, walkCycle: t * 10,
    });
  }
  ctx.restore();
  ctx.globalAlpha = ease((t - 2.8) / 0.55);
  ctx.fillStyle = '#191932';
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = ease((t - 3.28) / 0.42) * (1 - ease((t - 4.55) / 0.35));
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffcf99';
  ctx.font = '600 15px "Segoe UI", sans-serif';
  ctx.fillText('✦    D Ü Z C E    ✦', w / 2, h / 2 - 24);
  ctx.fillStyle = '#fff2dc';
  ctx.font = 'bold 36px Georgia, serif';
  ctx.fillText('30 Nisan 2026', w / 2, h / 2 + 24);
  ctx.restore();
}
