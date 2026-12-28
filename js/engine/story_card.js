import { drawCharacterHead } from '../assets.js';

export function storyCard(ctx,viewW,viewH,line,index,count,lastLabel="Devam →",cardShown=false){
    const isZelda=line.speaker==="zelda";
    ctx.save();
    // Alt temiz konuşma kartı
    const cardW = Math.min(viewW - 28, 740);
    const cardH = 115;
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
    ctx.font = '900 16px "Nunito", sans-serif';
    ctx.fillText(isZelda ? 'Zelda  ⭐' : 'Enes  🦭', cardX + 80, cardY + 21);

    ctx.fillStyle = '#1e293b';
    ctx.font = '800 17px "Nunito", "Segoe UI", "Segoe UI Emoji", sans-serif';
    const rows = wrapText(ctx, line.text, cardW - 102);
    rows.slice(0, 3).forEach((row, idx) => {
      ctx.fillText(row, cardX + 80, cardY + 43 + idx * 21);
    });

    const isCardStep = Boolean(line.openGreenCard && !cardShown);
    const isLast = index === count - 1;
    const btnLabel = isCardStep
      ? 'Yeşil Kartı Aç 💚'
      : isLast
        ? lastLabel
        : 'Devam →';

    ctx.font = '900 14px "Nunito", sans-serif';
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
    ctx.fillText(`${index + 1} / ${count}`, btnX - 10, btnY + btnH / 2 + 0.5);

    ctx.restore();
}

export function wrapText(ctx, text, maxWidth) {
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
