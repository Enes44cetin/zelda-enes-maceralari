import { drawCharacterHead, getNpcPhoto } from '../assets.js';

// 5. Bölüm ("Göynük & Kuma Savaşları" — Ağustos 2026) Sinematik Çizim Motoru (v2):
// - 1. Etap: Sabah güneş ışınları, çam ormanlı Göynük tepeleri, Zafer Kulesi (Saat Kulesi), cumbalı konaklar,
//            rüzgarda sallanan altın buğday başakları ve dokulu saman balyaları
// - 2. Etap: Kır düğünü bahçesi (çiçekli gelin-damat takı, kır masaları, taranan sahne spotları, çift sıra ampul),
//            baslı hoparlörlü DJ kabini, mendilli halay dayısı, 3 farklı abiye & saç stiline sahip kızlar
// - 2B Etap: Detaylı GÖYNÜK GYM neon tabelalı spor salonu (ayna yansımaları, dambıl rafı, koşu bandı, tavan spotları,
//            terleyerek ağırlık kaldırmaya çalışan bench press NPC'si)
// - 3. Etap: Ev içi koridor (kitaplık, halı, duvara yeşil WhatsApp ışığı vuran PC masası), detaylı kıyafetli Emirhan,
//            ay ışığı huzmeli + 1905 sarı-kırmızı posterli/atkılı + gece lambalı yatak odası ve gizlilik vinyeti
// - 4. Etap: Dallı yapraklı, yeşil cevizli & sıcak peri ışıklı görkemli ceviz ağacı, Samanyolu gökyüzü ve ateş böcekleri

// =========================================================
// 1. GÖKYÜZÜ & PARALLAX: SAMANYOLU, ZAFER KULESİ, KONAKLAR & KIR BAHÇESİ
// =========================================================

export function drawMilkyWaySky(ctx, viewW, viewH, camX, time, alpha = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Gökyüzünden çapraz süzülen yumuşak Samanyolu ışık bandı
  ctx.save();
  ctx.translate(viewW * 0.52 - ((camX * 0.03) % 140), viewH * 0.24);
  ctx.rotate(-0.32);
  const mwGrad = ctx.createLinearGradient(0, -58, 0, 58);
  mwGrad.addColorStop(0, 'rgba(139, 92, 246, 0)');
  mwGrad.addColorStop(0.35, 'rgba(165, 180, 252, 0.13)');
  mwGrad.addColorStop(0.5, 'rgba(224, 231, 255, 0.2)');
  mwGrad.addColorStop(0.68, 'rgba(196, 181, 253, 0.11)');
  mwGrad.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = mwGrad;
  ctx.fillRect(-viewW * 0.8, -58, viewW * 1.6, 116);

  // Samanyolu içinde ince titreşen yıldız tozu kümesi
  for (let i = 0; i < 48; i++) {
    const sx = ((i * 73) % (viewW * 1.2)) - viewW * 0.6;
    const sy = Math.sin(i * 1.7) * 34 + Math.cos(i * 3.1) * 10;
    const tw = 0.35 + 0.65 * Math.sin(time * 2.2 + i * 1.4);
    ctx.fillStyle = i % 3 === 0
      ? `rgba(254, 240, 138, ${(0.55 * tw).toFixed(2)})`
      : `rgba(224, 242, 254, ${(0.65 * tw).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, i % 5 === 0 ? 1.5 : 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Arada bir gökyüzünden ince kayan yıldız (final öncesi bahçede de yaşasın!)
  const cycle = (time * 0.22) % 1;
  if (cycle < 0.22) {
    const p = cycle / 0.22;
    const mx = viewW * 0.2 + p * 190;
    const my = 36 + p * 74;
    const a = Math.sin(p * Math.PI) * 0.85;
    const grad = ctx.createLinearGradient(mx - 64, my - 24, mx, my);
    grad.addColorStop(0, 'rgba(255, 252, 235, 0)');
    grad.addColorStop(1, `rgba(255, 252, 235, ${a.toFixed(2)})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - 64, my - 24);
    ctx.lineTo(mx, my);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawGoynukHillsAndKonaks(ctx, viewW, viewH, camX, time, hillsAlpha, nightAlpha = 0) {
  if (hillsAlpha <= 0.02) return;
  const isNight = nightAlpha > 0.45;
  ctx.save();
  ctx.globalAlpha = hillsAlpha;

  // 1. Sabah sıcak güneş ışınları (sadece gündüz tarla etabında!)
  if (!isNight) {
    const sunBeamAlpha = Math.max(0, 1 - nightAlpha * 2.2) * 0.14;
    if (sunBeamAlpha > 0.01) {
      ctx.save();
      const sunX = viewW * 0.78;
      const sunY = viewH * 0.18;
      for (let i = 0; i < 4; i++) {
        const angle = 2.05 + i * 0.23 + Math.sin(time * 0.45 + i) * 0.025;
        const spread = 0.085;
        const len = viewH * 1.15;
        const grad = ctx.createLinearGradient(sunX, sunY, sunX + Math.cos(angle) * len, sunY + Math.sin(angle) * len);
        grad.addColorStop(0, `rgba(255, 249, 200, ${(sunBeamAlpha * 1.4).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 249, 200, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(sunX, sunY);
        ctx.lineTo(sunX + Math.cos(angle - spread) * len, sunY + Math.sin(angle - spread) * len);
        ctx.lineTo(sunX + Math.cos(angle + spread) * len, sunY + Math.sin(angle + spread) * len);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // 2. Uzak çam ormanlı Göynük dağ silüeti (parallax 0.14)
  ctx.fillStyle = isNight ? '#111b3b' : '#589c74';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wx = x + camX * 0.14;
    const ridge = viewH - 166 - Math.sin(wx * 0.0036) * 34 - Math.cos(wx * 0.0085) * 14;
    ctx.lineTo(x, ridge);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Uzak sırtta çam ağacı kümesi (tekrarlayan kuleler kaldırıldı; tepede TEK ve belirgin Zafer Kulesi var!)
  const pineSpan = 260;
  const pineBase = Math.floor((camX * 0.14) / pineSpan);
  ctx.fillStyle = isNight ? '#0d1733' : '#3d7d59';
  for (let i = -1; i <= Math.ceil(viewW / pineSpan) + 1; i++) {
    const pxBase = (pineBase + i) * pineSpan - camX * 0.14;
    for (let p = 0; p < 3; p++) {
      const px = pxBase + p * 34 + ((p * 17) % 11);
      if (px < -30 || px > viewW + 30) continue;
      const wx = px + camX * 0.14;
      const hillTop = viewH - 164 - Math.sin(wx * 0.0036) * 32 - Math.cos(wx * 0.0085) * 12;
      const ph = 16 + ((Math.abs(pineBase + i + p) * 7) % 10);
      ctx.beginPath();
      ctx.moveTo(px, hillTop - ph);
      ctx.lineTo(px - 8, hillTop + 8);
      ctx.lineTo(px + 8, hillTop + 8);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Tepede YALNIZCA 1 ADET, daha büyük ve belirgin Göynük Zafer Kulesi (Saat Kulesi!)
  const singleTowerWorldX = 480;
  const tx = singleTowerWorldX - camX * 0.15;
  if (tx > -120 && tx < viewW + 120) {
    const wx = tx + camX * 0.14;
    const hillTop = viewH - 166 - Math.sin(wx * 0.0036) * 32 - Math.cos(wx * 0.0085) * 12;
    ctx.save();
    ctx.translate(tx, hillTop + 8);
    ctx.scale(1.24, 1.24);
    drawZaferKulesi(ctx, 0, 0, isNight);
    ctx.restore();
  }

  // 3. Orta katman yeşil çam tepesi (parallax 0.22)
  ctx.fillStyle = isNight ? '#16254a' : '#408b57';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 26; x += 26) {
    const wx = x + camX * 0.22;
    const y = viewH - 118 - Math.sin(wx * 0.0052 + 0.9) * 22 - Math.cos(wx * 0.011) * 9;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // 4. Geleneksel Cumbalı Göynük Konakları & Çam/Servi Kümesi (parallax 0.28)
  const span = 340;
  const baseSeed = Math.floor((camX * 0.28) / span);
  const baseY = viewH - 84;

  for (let i = -1; i <= Math.ceil(viewW / span) + 1; i++) {
    const seed = baseSeed + i;
    const kx = seed * span - camX * 0.28;
    if (kx < -160 || kx > viewW + 160) continue;

    // Konağın yanında servi & çam ağaçları
    drawParallaxPine(ctx, kx - 26, baseY + 6, 46, isNight);
    drawParallaxPine(ctx, kx + 86, baseY + 6, 38, isNight);

    // 3 farklı ton & oranda geleneksel Göynük konağı
    const styleIdx = Math.abs(seed) % 3;
    drawGoynukKonak(ctx, kx, baseY, styleIdx, isNight);
  }

  ctx.restore();
}

function drawZaferKulesi(ctx, tx, baseY, isNight) {
  ctx.save();
  // Taş kaide
  ctx.fillStyle = isNight ? '#1f2b4d' : '#b8a994';
  ctx.fillRect(tx - 15, baseY - 22, 30, 24);

  // 1. kademe ahşap gövde
  ctx.fillStyle = isNight ? '#28365e' : '#e8dcc8';
  ctx.strokeStyle = isNight ? '#475569' : '#7c5338';
  ctx.lineWidth = 1.2;
  ctx.fillRect(tx - 12, baseY - 46, 24, 24);
  ctx.strokeRect(tx - 12, baseY - 46, 24, 24);
  // 1. kademe çıkma saçak
  ctx.fillStyle = isNight ? '#40263a' : '#a94833';
  ctx.beginPath();
  ctx.moveTo(tx - 17, baseY - 45);
  ctx.lineTo(tx - 12, baseY - 51);
  ctx.lineTo(tx + 12, baseY - 51);
  ctx.lineTo(tx + 17, baseY - 45);
  ctx.closePath();
  ctx.fill();

  // 2. kademe (Saat katı!)
  ctx.fillStyle = isNight ? '#2d3d68' : '#f3eadb';
  ctx.fillRect(tx - 9.5, baseY - 68, 19, 19);
  ctx.strokeRect(tx - 9.5, baseY - 68, 19, 19);
  // Minik saat kadranı
  ctx.fillStyle = isNight ? '#fef08a' : '#ffffff';
  ctx.strokeStyle = '#5c3a21';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(tx, baseY - 59, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tx, baseY - 59);
  ctx.lineTo(tx, baseY - 62);
  ctx.moveTo(tx, baseY - 59);
  ctx.lineTo(tx + 2.4, baseY - 59);
  ctx.stroke();

  // 3. kademe balkon & sivri kubbeli çatı + alem
  ctx.fillStyle = isNight ? '#44283e' : '#9c3e2b';
  ctx.beginPath();
  ctx.moveTo(tx - 14, baseY - 67);
  ctx.lineTo(tx - 7, baseY - 76);
  ctx.lineTo(tx + 7, baseY - 76);
  ctx.lineTo(tx + 14, baseY - 67);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = isNight ? '#31426e' : '#e6d7be';
  ctx.fillRect(tx - 6, baseY - 86, 12, 11);
  if (isNight) {
    ctx.fillStyle = '#fde047';
    ctx.fillRect(tx - 3, baseY - 83, 6, 5);
  }
  ctx.fillStyle = isNight ? '#4a2c44' : '#8c3726';
  ctx.beginPath();
  ctx.moveTo(tx - 9, baseY - 85);
  ctx.lineTo(tx, baseY - 101);
  ctx.lineTo(tx + 9, baseY - 85);
  ctx.closePath();
  ctx.fill();
  // Tepe alemi
  ctx.strokeStyle = isNight ? '#fde047' : '#d97706';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(tx, baseY - 101);
  ctx.lineTo(tx, baseY - 107);
  ctx.stroke();
  ctx.restore();
}

function drawParallaxPine(ctx, x, baseY, h, isNight) {
  ctx.fillStyle = isNight ? '#0e1a36' : '#2f6d47';
  ctx.beginPath();
  ctx.moveTo(x, baseY - h);
  ctx.lineTo(x - h * 0.34, baseY - h * 0.42);
  ctx.lineTo(x - h * 0.2, baseY - h * 0.42);
  ctx.lineTo(x - h * 0.42, baseY);
  ctx.lineTo(x + h * 0.42, baseY);
  ctx.lineTo(x + h * 0.2, baseY - h * 0.42);
  ctx.lineTo(x + h * 0.34, baseY - h * 0.42);
  ctx.closePath();
  ctx.fill();
}

function drawGoynukKonak(ctx, kx, baseY, styleIdx, isNight) {
  const wallLower = isNight ? '#1b2645' : styleIdx === 0 ? '#ede3d2' : styleIdx === 1 ? '#e5d6be' : '#f2ece1';
  const wallUpper = isNight ? '#243259' : styleIdx === 0 ? '#fffaf0' : styleIdx === 1 ? '#f8efe0' : '#fdf7ec';
  const roofCol = isNight ? '#3c2336' : styleIdx === 1 ? '#a64430' : '#bd563c';
  const woodCol = isNight ? '#36466b' : '#734b30';
  const w = styleIdx === 2 ? 68 : 60;

  // Taş/ahşap zemin kat
  ctx.fillStyle = wallLower;
  ctx.strokeStyle = woodCol;
  ctx.lineWidth = 1.4;
  ctx.fillRect(kx, baseY - 42, w, 44);
  ctx.strokeRect(kx, baseY - 42, w, 44);

  // Ahşap kapı
  ctx.fillStyle = isNight ? '#161e36' : '#6e452b';
  ctx.beginPath();
  ctx.roundRect(kx + w / 2 - 7, baseY - 22, 14, 22, [6, 6, 0, 0]);
  ctx.fill();

  // Ahşap payandalar (cumbayı destekleyen çapraz kirişler!)
  ctx.strokeStyle = woodCol;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(kx, baseY - 34);
  ctx.lineTo(kx - 7, baseY - 44);
  ctx.moveTo(kx + w, baseY - 34);
  ctx.lineTo(kx + w + 7, baseY - 44);
  ctx.stroke();

  // Üst cumbalı çıkma kat + ahşap dikmeler
  ctx.fillStyle = wallUpper;
  ctx.fillRect(kx - 7, baseY - 72, w + 14, 30);
  ctx.strokeRect(kx - 7, baseY - 72, w + 14, 30);

  // Çift kanatlı geleneksel pencereler
  const winCols = 3;
  const step = (w + 4) / winCols;
  for (let i = 0; i < winCols; i++) {
    const wx = kx - 1 + i * step + 2;
    ctx.fillStyle = isNight ? (i === 1 ? '#fde08a' : 'rgba(253, 224, 138, 0.7)') : '#6c9ec4';
    ctx.fillRect(wx, baseY - 65, 11, 15);
    ctx.strokeStyle = woodCol;
    ctx.lineWidth = 1;
    ctx.strokeRect(wx, baseY - 65, 11, 15);
    ctx.beginPath();
    ctx.moveTo(wx + 5.5, baseY - 65);
    ctx.lineTo(wx + 5.5, baseY - 50);
    ctx.moveTo(wx, baseY - 57.5);
    ctx.lineTo(wx + 11, baseY - 57.5);
    ctx.stroke();
  }

  // Kiremit kırma çatı & baca
  ctx.fillStyle = isNight ? '#2c2238' : '#8c4e38';
  ctx.fillRect(kx + w - 12, baseY - 98, 9, 18);

  ctx.fillStyle = roofCol;
  ctx.beginPath();
  ctx.moveTo(kx - 14, baseY - 71);
  ctx.lineTo(kx + w / 2, baseY - 96);
  ctx.lineTo(kx + w + 14, baseY - 71);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = isNight ? '#241524' : '#7a3020';
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

export function drawWeddingGardenParallax(ctx, viewW, viewH, camX, time, alpha = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Kır düğünü bahçesi arka çam/selvi ağaç duvarı silüeti (parallax 0.22)
  ctx.fillStyle = '#14122b';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wx = x + camX * 0.22;
    const crown = viewH - 118 - Math.abs(Math.sin(wx * 0.015)) * 28 - Math.sin(wx * 0.042) * 8;
    ctx.lineTo(x, crown);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Bahçe çevresinde sıcak akşam bokeh parıltıları
  for (let i = 0; i < 18; i++) {
    const bx = ((i * 137 + 40) - camX * 0.18) % (viewW + 80);
    const sx = bx < 0 ? bx + viewW + 80 : bx;
    const by = viewH - 108 - ((i * 43) % 52);
    const pulse = 0.35 + 0.45 * Math.sin(time * 2.4 + i * 1.1);
    ctx.fillStyle = i % 3 === 0
      ? `rgba(255, 224, 130, ${(0.22 * pulse).toFixed(2)})`
      : i % 3 === 1
        ? `rgba(244, 114, 182, ${(0.18 * pulse).toFixed(2)})`
        : `rgba(125, 211, 252, ${(0.16 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, by, 7 + (i % 3) * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// =========================================================
// 2. ZEMİNLER & PLATFORMLAR (BUĞDAYLI TARLA, DOKULU SAMAN, DÜĞÜN, GYM, EV, BAHÇE)
// =========================================================

export function drawGoynukField(ctx, p, time = 0) {
  // Toprak gövde
  const soilGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  soilGrad.addColorStop(0, '#8a5d36');
  soilGrad.addColorStop(0.5, '#6e4728');
  soilGrad.addColorStop(1, '#52341c');
  ctx.fillStyle = soilGrad;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  // Toprak sürüm çizgileri & ufak çakıl taşları
  ctx.fillStyle = 'rgba(72, 44, 22, 0.65)';
  for (let tx = p.x + 14; tx < p.x + p.w - 22; tx += 46) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 24, 34, 10, 4);
    ctx.fill();
  }

  // Rüzgarda hafifçe sallanan ALTIN BUĞDAY BAŞAKLARI (tarla boyunca!)
  ctx.save();
  for (let wx = p.x + 14; wx < p.x + p.w - 14; wx += 15) {
    const h = 15 + ((wx * 13) % 10);
    const sway = Math.sin(time * 2.5 + wx * 0.05) * 3.6;
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(wx, p.y + 2);
    ctx.quadraticCurveTo(wx + sway * 0.5, p.y - h * 0.55, wx + sway, p.y - h);
    ctx.stroke();

    // Altın başak ucu
    ctx.fillStyle = wx % 30 === 14 ? '#fde047' : '#f59e0b';
    ctx.beginPath();
    ctx.ellipse(wx + sway, p.y - h - 2, 2.3, 5.2, sway * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Üst canlı Göynük sabah çimeni
  ctx.fillStyle = '#5eb64e';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [8, 8, 3, 3]);
  ctx.fill();
  ctx.fillStyle = '#9ae07e';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 4);

  // Minik kır papatyaları & gelincikler
  for (let fx = p.x + 26; fx < p.x + p.w - 24; fx += 64) {
    ctx.fillStyle = fx % 128 === 26 ? '#fffdf0' : '#fb7185';
    ctx.beginPath();
    ctx.arc(fx, p.y + 7.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(fx, p.y + 7.5, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawHayBalePlatform(ctx, p) {
  ctx.save();
  // Üstten sıcak gün ışığı alan 3D dokulu saman balyası
  const grad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
  grad.addColorStop(0, '#fde047');
  grad.addColorStop(0.24, '#f5b82e');
  grad.addColorStop(0.75, '#d48d1f');
  grad.addColorStop(1, '#a96a14');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#734710';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 9);
  ctx.fill();
  ctx.stroke();

  // Üst parlak saman şeridi
  ctx.fillStyle = 'rgba(255, 251, 214, 0.45)';
  ctx.beginPath();
  ctx.roundRect(p.x + 5, p.y + 3, p.w - 10, 8, 4);
  ctx.fill();

  // Çapraz dokulu saman sapları
  ctx.strokeStyle = 'rgba(255, 247, 194, 0.58)';
  ctx.lineWidth = 1.4;
  for (let sy = p.y + 13; sy < p.y + p.h - 7; sy += 9) {
    ctx.beginPath();
    ctx.moveTo(p.x + 7, sy);
    ctx.lineTo(p.x + p.w - 7, sy + (sy % 18 === 4 ? 2.5 : -2.2));
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(133, 77, 14, 0.34)';
  ctx.lineWidth = 1.1;
  for (let sy = p.y + 17; sy < p.y + p.h - 8; sy += 13) {
    ctx.beginPath();
    ctx.moveTo(p.x + 12, sy - 2);
    ctx.lineTo(p.x + p.w - 14, sy + 2);
    ctx.stroke();
  }

  // Kenarlardan taşan gerçekçi minik saman tutamları
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 1.6;
  for (let sy = p.y + 14; sy < p.y + p.h - 10; sy += 16) {
    ctx.beginPath();
    ctx.moveTo(p.x, sy);
    ctx.lineTo(p.x - 4, sy - 2);
    ctx.moveTo(p.x + p.w, sy + 4);
    ctx.lineTo(p.x + p.w + 4, sy + 2);
    ctx.stroke();
  }

  // Çift katmanlı jüt bağlama ipi & düğüm
  for (const ratio of [0.27, 0.73]) {
    const rx = p.x + p.w * ratio;
    ctx.strokeStyle = '#5c2d0c';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(rx, p.y + 1);
    ctx.lineTo(rx, p.y + p.h - 1);
    ctx.stroke();

    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(rx, p.y + 2);
    ctx.lineTo(rx, p.y + p.h - 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
}

/**
 * 1. Etap — Çürük Kiremit Çatı Platformu:
 * Basınca ~0.5 sn titreyip kiremit tozu dökerek aşağı çöker; birkaç saniye sonra tekrar belirir!
 */
export function drawRottenRoofPlatform(ctx, p, time = 0) {
  ctx.save();
  if (p.crumbleState === 'fallen') {
    // Geri gelmeden hemen önce hafif hayalet izi göster (oyuncu zamanlamayı okusun!)
    const showGhost = (p.respawnTimer ?? 0) < 0.75;
    if (showGhost) {
      const alpha = 0.25 + 0.2 * Math.sin(time * 16);
      ctx.strokeStyle = `rgba(254, 215, 170, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.w, p.h, 6);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
    return;
  }

  const shaking = p.crumbleState === 'shaking';
  const jx = shaking ? Math.sin(time * 62) * 3.4 : 0;
  const jy = shaking ? Math.abs(Math.cos(time * 44)) * 2.2 : 0;
  const x = p.x + jx;
  const y = p.y + jy;

  // Alt çürük ahşap çatı kirişi & çıkıntı tahtalar
  ctx.fillStyle = '#5c3a24';
  ctx.strokeStyle = '#361f12';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 10, p.w - 6, p.h - 8, 4);
  ctx.fill();
  ctx.stroke();

  // Ahşap destek çıtaları
  ctx.fillStyle = '#472a18';
  ctx.fillRect(x + 12, y + p.h - 2, 8, 5);
  ctx.fillRect(x + p.w - 20, y + p.h - 2, 8, 5);

  // Üst oluklu kırmızı-kahve kiremit dizisi (bazıları çatlak/eksik görünümlü!)
  const tileCount = Math.max(4, Math.floor(p.w / 18));
  const tw = p.w / tileCount;
  for (let i = 0; i < tileCount; i++) {
    const tx = x + i * tw;
    const isDark = i % 2 === 0;
    ctx.fillStyle = shaking
      ? (isDark ? '#dc5838' : '#b84228')
      : (isDark ? '#c4553a' : '#a8432c');
    ctx.strokeStyle = '#632417';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(tx, y - 1, tw - 0.5, 13, [5, 5, 2, 2]);
    ctx.fill();
    ctx.stroke();

    // Kiremit oluk parlaması
    ctx.fillStyle = 'rgba(255, 224, 194, 0.28)';
    ctx.fillRect(tx + 3, y + 1, Math.max(3, tw - 7), 2.5);
  }

  // Çürük/çatlak çizgileri (titrerken daha belirgin!)
  ctx.strokeStyle = shaking ? '#fef08a' : '#2a160c';
  ctx.lineWidth = shaking ? 2 : 1.3;
  ctx.beginPath();
  ctx.moveTo(x + p.w * 0.36, y + 1);
  ctx.lineTo(x + p.w * 0.42, y + 9);
  ctx.lineTo(x + p.w * 0.34, y + 18);
  ctx.moveTo(x + p.w * 0.68, y + 2);
  ctx.lineTo(x + p.w * 0.63, y + 11);
  ctx.lineTo(x + p.w * 0.71, y + 19);
  ctx.stroke();

  ctx.restore();
}

export function drawWeddingSquare(ctx, p) {
  ctx.fillStyle = '#332944';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  // Akşam ampul ışığı yansıyan kır düğünü taş döşemesi
  for (let tx = p.x + 10; tx < p.x + p.w - 22; tx += 36) {
    ctx.fillStyle = tx % 72 === 10 ? '#493c5e' : '#3e3352';
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 20, 27, 14, 3);
    ctx.fill();
  }

  ctx.fillStyle = '#8b739c';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [8, 8, 3, 3]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 234, 175, 0.42)';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 3);
}

export function drawWeddingStagePlatform(ctx, p) {
  ctx.fillStyle = '#1e1b36';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f472b6';
  ctx.fillRect(p.x + 8, p.y + 5, p.w - 16, 4);
}

export function drawGymFloor(ctx, p) {
  // Koyu kauçuk spor salonu zemini (ince benekli karo dokusu)
  ctx.fillStyle = '#181e2c';
  ctx.fillRect(p.x, p.y, p.w, p.h);

  ctx.fillStyle = '#232c40';
  for (let tx = p.x + 8; tx < p.x + p.w - 20; tx += 48) {
    ctx.fillRect(tx, p.y + 18, 38, 16);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(tx + 6, p.y + 23, 3, 3);
    ctx.fillRect(tx + 24, p.y + 28, 3, 3);
    ctx.fillStyle = '#232c40';
  }

  ctx.fillStyle = '#334155';
  ctx.fillRect(p.x, p.y, p.w, 13);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(p.x, p.y + 11, p.w, 3);
}

export function drawGymRackPlatform(ctx, p) {
  ctx.fillStyle = '#283447';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();

  // Üstte krom saplı siyah dambıllar
  for (let dx = p.x + 20; dx < p.x + p.w - 16; dx += 32) {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(dx - 8, p.y - 5, 16, 3.2);
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(dx - 9, p.y - 3.5, 4.2, 0, Math.PI * 2);
    ctx.arc(dx + 9, p.y - 3.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawHomeFloor(ctx, p) {
  ctx.fillStyle = '#432f24';
  ctx.fillRect(p.x, p.y, p.w, p.h);

  // Sıcak ahşap parke tahtaları
  const grad = ctx.createLinearGradient(0, p.y, 0, p.y + 16);
  grad.addColorStop(0, '#855f45');
  grad.addColorStop(1, '#614330');
  ctx.fillStyle = grad;
  ctx.fillRect(p.x, p.y, p.w, 16);
  ctx.strokeStyle = '#38251a';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 42; bx < p.x + p.w; bx += 42) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y);
    ctx.lineTo(bx, p.y + 16);
    ctx.stroke();
  }
}

export function drawGoynukGarden(ctx, p) {
  // Yıldızlı serin Göynük bahçesi çimeni + ay ışığı parıltısı
  const grad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  grad.addColorStop(0, '#2c6146');
  grad.addColorStop(0.22, '#1c4030');
  grad.addColorStop(1, '#0e221b');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  ctx.fillStyle = 'rgba(167, 243, 208, 0.24)';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 4);
}

// =========================================================
// 3. SÜSLER & DETAYLI MEKANLAR (KIR DÜĞÜNÜ, GYM, EV, ODA, CEVİZ AĞACI)
// =========================================================

export function drawGoynukSign(ctx, x, y, lines) {
  ctx.save();
  ctx.fillStyle = '#6c4932';
  ctx.fillRect(x - 3.5, y - 66, 7, 66);

  ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
  let maxW = 104;
  for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width + 20);
  const bh = lines.length * 15 + 14;
  const bx = x - maxW / 2;
  const by = y - 66 - bh + 12;

  ctx.fillStyle = '#fff9ec';
  ctx.strokeStyle = '#8b5a3c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, maxW, bh, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3b2416';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => ctx.fillText(line, x, by + 14 + i * 15));
  ctx.restore();
}

export function drawGoynukTree(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#6d4730';
  ctx.beginPath();
  ctx.moveTo(x - 7, y);
  ctx.lineTo(x - 5, y - 70);
  ctx.lineTo(x + 5, y - 70);
  ctx.lineTo(x + 8, y);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#256b41';
  ctx.beginPath();
  ctx.arc(x - 20, y - 66, 22, 0, Math.PI * 2);
  ctx.arc(x + 20, y - 64, 21, 0, Math.PI * 2);
  ctx.arc(x, y - 90, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#47a861';
  ctx.beginPath();
  ctx.arc(x - 10, y - 82, 18, 0, Math.PI * 2);
  ctx.arc(x + 12, y - 74, 16, 0, Math.PI * 2);
  ctx.arc(x, y - 96, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGardenLantern(ctx, x, y, time) {
  ctx.save();
  ctx.fillStyle = '#2d3748';
  ctx.fillRect(x - 2.5, y - 68, 5, 68);
  const ly = y - 70;
  const pulse = 0.85 + 0.15 * Math.sin(time * 3.4 + x * 0.04);

  const glow = ctx.createRadialGradient(x, ly, 2, x, ly, 50);
  glow.addColorStop(0, `rgba(255, 232, 158, ${(0.48 * pulse).toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, ly, 50, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef3c7';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - 6, ly - 8, 12, 16, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Kır Düğünü Bahçesi Arka Sahnesi:
 * - Gökyüzünde sağa sola dönen renkli yarı saydam sahne spot ışıkları
 * - Arkada çiçekli gelin-damat takı & şık beyaz örtülü kır düğünü masaları
 */
export function drawWeddingGardenBackdrop(ctx, x, y, w, time) {
  ctx.save();

  // 1. Sağa sola dönen renkli sahne spot ışıkları!
  const spots = [
    { sx: x + 280, col: 'rgba(254, 240, 138, 0.14)', phase: 0.2, speed: 1.15 },
    { sx: x + 460, col: 'rgba(244, 114, 182, 0.13)', phase: 1.7, speed: 1.35 },
    { sx: x + 840, col: 'rgba(125, 211, 252, 0.13)', phase: 2.9, speed: 1.05 },
    { sx: x + 1140, col: 'rgba(251, 191, 36, 0.13)', phase: 4.1, speed: 1.25 },
  ];
  for (const sp of spots) {
    const angle = -Math.PI / 2 + Math.sin(time * sp.speed + sp.phase) * 0.42;
    const len = 340;
    const spread = 0.11;
    ctx.fillStyle = sp.col;
    ctx.beginPath();
    ctx.moveTo(sp.sx, y - 6);
    ctx.lineTo(sp.sx + Math.cos(angle - spread) * len, y - 6 + Math.sin(angle - spread) * len);
    ctx.lineTo(sp.sx + Math.cos(angle + spread) * len, y - 6 + Math.sin(angle + spread) * len);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Çiçekli Gelin-Damat Takı (düğün meydanının ortasında şık fon!)
  const archX = x + 760;
  ctx.save();
  // Arka beyaz tül perde
  ctx.fillStyle = 'rgba(255, 248, 242, 0.16)';
  ctx.beginPath();
  ctx.arc(archX, y - 78, 62, Math.PI, Math.PI * 2);
  ctx.lineTo(archX + 62, y);
  ctx.lineTo(archX - 62, y);
  ctx.closePath();
  ctx.fill();

  // Altın tak kemeri
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(archX - 62, y);
  ctx.lineTo(archX - 62, y - 78);
  ctx.arc(archX, y - 78, 62, Math.PI, Math.PI * 2);
  ctx.lineTo(archX + 62, y);
  ctx.stroke();

  // Tak üstünde pastel güller & yeşil yapraklar
  const flowerPts = [
    [-58, -94], [-42, -122], [-18, -138], [0, -141], [18, -138], [42, -122], [58, -94],
  ];
  for (let i = 0; i < flowerPts.length; i++) {
    const [fx, fy] = flowerPts[i];
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(archX + fx - 5, y + fy + 4, 7, 0, Math.PI * 2);
    ctx.arc(archX + fx + 5, y + fy + 4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? '#fda4af' : '#fff1f2';
    ctx.beginPath();
    ctx.arc(archX + fx, y + fy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(archX + fx, y + fy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 3. Şık beyaz örtülü kır düğünü masaları (çiçek + mum parıltısıyla!)
  const tableXs = [x + 150, x + 595, x + 945, x + 1155];
  for (const tx of tableXs) {
    // Sandalye silüetleri
    ctx.fillStyle = 'rgba(42, 33, 66, 0.85)';
    ctx.fillRect(tx - 44, y - 34, 8, 34);
    ctx.fillRect(tx + 36, y - 34, 8, 34);

    // Beyaz örtülü masa
    ctx.fillStyle = 'rgba(248, 244, 255, 0.82)';
    ctx.strokeStyle = 'rgba(216, 180, 254, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(tx - 32, y - 34, 64, 34, [6, 6, 2, 2]);
    ctx.fill();
    ctx.stroke();

    // Masa ortasında pembe çiçek & sıcak mum ışığı
    const glowA = 0.32 + 0.14 * Math.sin(time * 5 + tx);
    ctx.fillStyle = `rgba(254, 240, 138, ${glowA.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(tx, y - 44, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(tx - 4, y - 38, 4.2, 0, Math.PI * 2);
    ctx.arc(tx + 4, y - 38, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(tx, y - 43, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawGoynukWeddingLights(ctx, x1, y1, x2, y2, time) {
  ctx.save();
  const spans = 5;
  const stepW = (x2 - x1) / spans;

  // Ahşap bahçe ışık direkleri
  ctx.fillStyle = '#47342b';
  for (let s = 0; s <= spans; s++) {
    const px = x1 + s * stepW;
    ctx.fillRect(px - 3, y1 - 8, 6, 372 - (y1 - 8));
  }

  // Çift sıra sıcak parlayan düğün ampul dizileri!
  const rows = [
    { offsetY: 0, sagBase: 32, colors: ['#fde047', '#fff4b8', '#fbbf24', '#fde68a'] },
    { offsetY: 22, sagBase: 42, colors: ['#ff7aa8', '#fde047', '#7dd3fc', '#fde68a', '#f9a8d4'] },
  ];

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let s = 0; s < spans; s++) {
      const sx1 = x1 + s * stepW;
      const sx2 = sx1 + stepW;
      const midX = (sx1 + sx2) / 2;
      const sy = y1 + row.offsetY;
      const sag = row.sagBase + Math.sin(time * 2 + s + r) * 2.5;

      ctx.strokeStyle = 'rgba(255, 245, 224, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx1, sy);
      ctx.quadraticCurveTo(midX, sy + sag, sx2, sy);
      ctx.stroke();

      for (let b = 1; b <= 7; b++) {
        const t = b / 8;
        const bx = (1 - t) * (1 - t) * sx1 + 2 * (1 - t) * t * midX + t * t * sx2;
        const by = (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * (sy + sag) + t * t * sy;
        const col = row.colors[(s * 7 + b) % row.colors.length];
        const glow = 0.65 + 0.35 * Math.sin(time * 4.8 + b + s * 1.4 + r);
        ctx.fillStyle = `rgba(255, 232, 160, ${(0.32 * glow).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(bx, by + 3.5, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(bx, by + 3.5, 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

export function drawWeddingDjBooth(ctx, x, y, time) {
  ctx.save();
  const w = 156;
  const h = 74;
  const bassPulse = Math.abs(Math.sin(time * 9.5));

  // İki yanda basla titreyen hoparlör kuleleri & yayılan ses dalgaları
  for (const [side, sx] of [[-1, x - 20], [1, x + w - 12]]) {
    const bump = bassPulse * 1.6;
    ctx.fillStyle = '#141829';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(sx - bump * 0.4, y - 116 - bump * 0.5, 32 + bump * 0.8, 116 + bump * 0.5, 6);
    ctx.fill();
    ctx.stroke();

    const cx = sx + 16;
    for (const cy of [y - 86, y - 48]) {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(cx, cy, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 8 + bassPulse * 2.3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + bassPulse * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dışa vuran ses dalgası yayı
    const waveA = (1 - bassPulse) * 0.5;
    ctx.strokeStyle = `rgba(254, 240, 138, ${waveA.toFixed(2)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(
      cx + side * 14,
      y - 68,
      14 + bassPulse * 10,
      side < 0 ? Math.PI * 0.72 : -Math.PI * 0.28,
      side < 0 ? Math.PI * 1.28 : Math.PI * 0.28
    );
    ctx.stroke();
  }

  // DJ Kabini gövdesi
  ctx.fillStyle = '#221a40';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x + 12, y - h, w - 24, h, [9, 9, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Canlı ekolayzer çubukları
  const eqColors = ['#ff6b8b', '#ffd55a', '#38bdf8', '#4ade80', '#c084fc'];
  for (let i = 0; i < 8; i++) {
    const bh = 9 + Math.abs(Math.sin(time * 9 + i * 0.85)) * 27;
    ctx.fillStyle = eqColors[i % eqColors.length];
    ctx.fillRect(x + 25 + i * 13.5, y - 12 - bh, 9.5, bh);
  }

  // Mikser tezgahı & çift pikap
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 18, y - h - 10, w - 36, 10);
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.ellipse(x + 48, y - h - 10, 14, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(x + w - 48, y - h - 10, 14, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  for(const deck of [x+48,x+w-48]){
    ctx.fillStyle='#312953';
    ctx.beginPath();ctx.ellipse(deck,y-h-10,12,3,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fbcb6e';
    ctx.fillRect(deck+8*Math.cos(time*6),y-h-10+Math.sin(time*6)*2,2,1.6);
  }
  for(let j=0;j<5;j++){
    ctx.fillStyle=eqColors[j];
    ctx.fillRect(x+68+j*5,y-h-7,3,3);
  }
  // Üst neon DJ ENES tabelası
  ctx.fillStyle = '#1b1645';
  ctx.strokeStyle = '#f472b6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + 14, y - h - 44, w - 28, 24, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎧 DJ ENES • GÖYNÜK', x + w / 2, y - h - 31.5);
  ctx.restore();
}

/**
 * Detaylı Göynük Fitness Salonu (GÖYNÜK GYM neon tabela, cam yansımalı aynalar,
 * tavan spotları, dambıl rafı, koşu bandı ve ağırlık makinesi silüetleri!)
 */
export function drawGymInterior(ctx, x, y, w, time) {
  ctx.save();
  const h = 216;
  const topY = y - h;

  // Salon duvar gradyanı
  const wallGrad = ctx.createLinearGradient(0, topY, 0, y);
  wallGrad.addColorStop(0, '#12192b');
  wallGrad.addColorStop(1, '#1e2942');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [14, 14, 0, 0]);
  ctx.fill();

  // Üst çatı kirişi & çerçeve
  ctx.fillStyle = '#0c1222';
  ctx.fillRect(x, topY, w, 16);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x + 2, topY + 2, w - 4, h - 2);

  // Tavan spot ışıkları & aşağı inen yumuşak ışık konileri
  for (let lx = x + 115; lx < x + w - 80; lx += 210) {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(lx - 8, topY + 14, 16, 5);
    const coneGrad = ctx.createLinearGradient(lx, topY + 18, lx, y);
    coneGrad.addColorStop(0, 'rgba(186, 230, 253, 0.14)');
    coneGrad.addColorStop(1, 'rgba(186, 230, 253, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(lx - 8, topY + 19);
    ctx.lineTo(lx + 8, topY + 19);
    ctx.lineTo(lx + 64, y);
    ctx.lineTo(lx - 64, y);
    ctx.closePath();
    ctx.fill();
  }

  // Diyagonal cam parlamalı büyük duvar aynaları
  for (let mx = x + 36; mx < x + w - 130; mx += 172) {
    const mw = 132;
    const mh = 122;
    const my = y - 166;
    const mGrad = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
    mGrad.addColorStop(0, 'rgba(148, 197, 255, 0.2)');
    mGrad.addColorStop(0.5, 'rgba(224, 242, 254, 0.08)');
    mGrad.addColorStop(1, 'rgba(56, 189, 248, 0.16)');
    ctx.fillStyle = mGrad;
    ctx.fillRect(mx, my, mw, mh);

    // Diyagonal cam yansıma şeritleri
    ctx.save();
    ctx.beginPath();
    ctx.rect(mx, my, mw, mh);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.moveTo(mx + 22, my);
    ctx.lineTo(mx + 44, my);
    ctx.lineTo(mx - 6, my + mh);
    ctx.lineTo(mx - 28, my + mh);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(mx + 62, my);
    ctx.lineTo(mx + 72, my);
    ctx.lineTo(mx + 22, my + mh);
    ctx.lineTo(mx + 12, my + mh);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(mx, my, mw, mh);
  }

  // Arka planda spor aletleri silüetleri: Dambıl rafı, Koşu bandı, Ağırlık makinesi
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  // 1) Sol dambıl rafı
  const rX = x + 64;
  ctx.fillRect(rX, y - 56, 110, 8);
  ctx.fillRect(rX + 8, y - 56, 6, 56);
  ctx.fillRect(rX + 96, y - 56, 6, 56);
  for (let d = 0; d < 5; d++) {
    ctx.beginPath();
    ctx.arc(rX + 18 + d * 19, y - 61, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // 2) Orta-sağ koşu bandı silüeti (etkileşimli makinelerden ayrı durur!)
  const tmX = x + Math.round(w * 0.6);
  ctx.fillRect(tmX, y - 14, 86, 14);
  ctx.fillRect(tmX + 68, y - 76, 8, 64);
  ctx.beginPath();
  ctx.moveTo(tmX + 54, y - 82);
  ctx.lineTo(tmX + 82, y - 72);
  ctx.lineTo(tmX + 78, y - 64);
  ctx.lineTo(tmX + 50, y - 74);
  ctx.closePath();
  ctx.fill();
  // 3) Sağ ağırlık istasyonu / lat pulldown makinesi
  const wmX = x + w - 160;
  ctx.fillRect(wmX, y - 122, 10, 122);
  ctx.fillRect(wmX + 62, y - 122, 10, 122);
  ctx.fillRect(wmX, y - 122, 72, 9);
  for (let pl = 0; pl < 6; pl++) {
    ctx.fillRect(wmX + 18, y - 18 - pl * 11, 36, 8);
  }

  // Parlayan "GÖYNÜK GYM" neon tabelası!
  const glow = 0.8 + 0.2 * Math.sin(time * 5.2);
  const nx = x + w / 2;
  const ny = y - 190;
  ctx.fillStyle = `rgba(56, 189, 248, ${(0.22 * glow).toFixed(2)})`;
  ctx.beginPath();
  ctx.roundRect(nx - 104, ny - 18, 208, 36, 16);
  ctx.fill();

  ctx.fillStyle = '#091021';
  ctx.strokeStyle = `rgba(56, 189, 248, ${glow.toFixed(2)})`;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(nx - 96, ny - 14, 192, 28, 12);
  ctx.fill();
  ctx.stroke();

  ctx.font = '900 13px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('⚡ GÖYNÜK GYM ⚡', nx, ny + 0.5);
  ctx.fillStyle = '#e0f2fe';
  ctx.fillText('⚡ GÖYNÜK GYM ⚡', nx, ny - 0.3);
  ctx.restore();
}

/**
 * Ev İçi Giriş Koridoru (duvar kağıdı, süpürgelik, ahşap kitaplık, tablo, yerde dokulu halı)
 */
export function drawHomeCorridor(ctx, x, y, w, time) {
  ctx.save();
  const h = 220;
  const topY = y - h;

  // Gece loş ev duvarı
  const wallGrad = ctx.createLinearGradient(0, topY, 0, y);
  wallGrad.addColorStop(0, '#18213e');
  wallGrad.addColorStop(1, '#232e50');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(x, topY, w + 4, h, [14, 0, 0, 0]);
  ctx.fill();

  // Çatı/tavan kenarı & süpürgelik
  ctx.fillStyle = '#3a2b24';
  ctx.fillRect(x, y - 11, w, 11);
  ctx.strokeStyle = '#3b4a6e';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x + 1, topY + 1, w, h - 1);

  // Ahşap kitaplık (koridorun sol tarafında, tabelanın sağında)
  const bkX = x + 36;
  ctx.fillStyle = '#5c3c27';
  ctx.strokeStyle = '#3a2316';
  ctx.lineWidth = 1.6;
  ctx.fillRect(bkX, y - 148, 62, 138);
  ctx.strokeRect(bkX, y - 148, 62, 138);
  const bookCols = ['#ef4444', '#38bdf8', '#facc15', '#4ade80', '#c084fc', '#fb923c'];
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = y - 118 + shelf * 32;
    ctx.fillStyle = '#472c1c';
    ctx.fillRect(bkX + 4, sy, 54, 4);
    for (let b = 0; b < 5; b++) {
      const bh = 18 + ((shelf * 5 + b * 3) % 7);
      ctx.fillStyle = bookCols[(shelf * 3 + b) % bookCols.length];
      ctx.fillRect(bkX + 8 + b * 9.5, sy - bh, 7.5, bh);
    }
  }

  // Duvar çerçevesi (Göynük tablosu)
  ctx.fillStyle = '#785035';
  ctx.fillRect(x + 160, y - 172, 54, 38);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 164, y - 168, 46, 30);
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(x + 164, y - 150, 46, 12);

  // Yerde sıcak desenli dokuma halı!
  ctx.fillStyle = '#7f1d3a';
  ctx.beginPath();
  ctx.roundRect(x + 155, y - 5, 255, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(x + 168, y - 3.5, 228, 2);

  // Yatak odasına açılan kapı kasası (x + w - 18)
  ctx.fillStyle = '#4c3222';
  ctx.fillRect(x + w - 14, y - 134, 14, 134);

  // PC monitörünün koridor duvarına vurduğu hafif yeşilimsi ortam yansıması
  const wpGlow = 0.14 + 0.05 * Math.sin(time * 4.2);
  const g = ctx.createRadialGradient(x + 284, y - 78, 8, x + 284, y - 78, 92);
  g.addColorStop(0, `rgba(74, 222, 128, ${wpGlow.toFixed(2)})`);
  g.addColorStop(1, 'rgba(34, 197, 94, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x + 284, y - 78, 92, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawPcDesk(ctx, x, y, time) {
  ctx.save();
  // Masa arkası sandalye silüeti
  ctx.fillStyle = '#273147';
  ctx.beginPath();
  ctx.roundRect(x + 26, y - 62, 32, 34, 6);
  ctx.fill();

  // Çalışma masası
  ctx.fillStyle = '#6c4932';
  ctx.fillRect(x, y - 48, 92, 8);
  ctx.fillRect(x + 6, y - 40, 7, 40);
  ctx.fillRect(x + 79, y - 40, 7, 40);
  // Klavye & mouse
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 20, y - 51, 32, 3);
  ctx.fillRect(x + 58, y - 51, 8, 3);

  // Monitör gövdesi
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.roundRect(x + 18, y - 96, 56, 38, 5);
  ctx.fill();
  ctx.fillRect(x + 42, y - 58, 8, 10);

  // Duvardan yayılan yeşil WhatsApp ekran ışığı
  const pulse = 0.8 + 0.2 * Math.sin(time * 5);
  const screenGlow = ctx.createRadialGradient(x + 46, y - 78, 6, x + 46, y - 78, 56);
  screenGlow.addColorStop(0, `rgba(74, 222, 128, ${(0.34 * pulse).toFixed(2)})`);
  screenGlow.addColorStop(1, 'rgba(34, 197, 94, 0)');
  ctx.fillStyle = screenGlow;
  ctx.beginPath();
  ctx.arc(x + 46, y - 78, 56, 0, Math.PI * 2);
  ctx.fill();

  // WhatsApp Web arayüzü
  ctx.fillStyle = '#dcfce7';
  ctx.fillRect(x + 22, y - 92, 48, 30);
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(x + 22, y - 92, 48, 7);
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(x + 26, y - 81, 24, 5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 38, y - 72, 28, 5);

  ctx.fillStyle = '#86efac';
  ctx.font = '900 8.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WP AÇIK!', x + 46, y - 102);
  ctx.restore();
}

/**
 * Emirhan'ın Odası — Perdeli pencereden eğik ay ışığı huzmesi (moonbeam),
 * duvarda sarı-kırmızı 1905 posteri & atkısı (şifre ipucu!), gece lambalı komodin & kıvrımlı yorgan!
 */
export function drawEmirhanBedroom(ctx, x, y, w, time, stealthState = {}) {
  ctx.save();
  const h = 220;
  const topY = y - h;

  // Gece yatak odası duvarı
  const wallGrad = ctx.createLinearGradient(0, topY, 0, y);
  wallGrad.addColorStop(0, '#0f1733');
  wallGrad.addColorStop(1, '#19254c');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [0, 14, 0, 0]);
  ctx.fill();

  // Ahşap süpürgelik & oda çerçevesi
  ctx.fillStyle = '#38271f';
  ctx.fillRect(x, y - 10, w, 10);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 1, topY + 1, w - 2, h - 2);

  // Yerde yumuşak koyu mavi yatak odası halısı
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.roundRect(x + 150, y - 5, 360, 6, 3);
  ctx.fill();

  // 1. Perdeli Pencere & İçeri Süzülen Eğik Ay Işığı Huzmesi (Moonbeam!)
  const winX = x + 150;
  const winY = y - 186;
  const winW = 104;
  const winH = 82;

  // Pencere dışındaki yıldızlı gece gökyüzü
  ctx.fillStyle = '#091128';
  ctx.fillRect(winX, winY, winW, winH);
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(winX + 78, winY + 20, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e0f2fe';
  for (const [sx, sy] of [[20, 18], [46, 28], [32, 54], [74, 52]]) {
    ctx.beginPath();
    ctx.arc(winX + sx, winY + sy, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Pencere doğraması
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.beginPath();
  ctx.moveTo(winX + winW / 2, winY);
  ctx.lineTo(winX + winW / 2, winY + winH);
  ctx.moveTo(winX, winY + winH * 0.52);
  ctx.lineTo(winX + winW, winY + winH * 0.52);
  ctx.stroke();

  // Yan perdeler & korniş
  ctx.fillStyle = '#334155';
  ctx.fillRect(winX - 16, winY - 8, winW + 32, 4);
  ctx.fillStyle = '#312e59';
  ctx.beginPath();
  ctx.moveTo(winX - 12, winY - 4);
  ctx.lineTo(winX + 18, winY - 4);
  ctx.quadraticCurveTo(winX + 8, winY + 48, winX + 14, winY + winH + 14);
  ctx.lineTo(winX - 14, winY + winH + 14);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(winX + winW + 12, winY - 4);
  ctx.lineTo(winX + winW - 18, winY - 4);
  ctx.quadraticCurveTo(winX + winW - 8, winY + 48, winX + winW - 14, winY + winH + 14);
  ctx.lineTo(winX + winW + 14, winY + winH + 14);
  ctx.closePath();
  ctx.fill();

  // Pencereden odanın içine vuran eğik ay ışığı huzmesi + toz zerreleri!
  const beamGrad = ctx.createLinearGradient(winX + 20, winY + 20, winX + 150, y);
  beamGrad.addColorStop(0, 'rgba(186, 230, 253, 0.2)');
  beamGrad.addColorStop(0.6, 'rgba(186, 230, 253, 0.09)');
  beamGrad.addColorStop(1, 'rgba(186, 230, 253, 0.02)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(winX + 12, winY + winH);
  ctx.lineTo(winX + winW - 12, winY + winH);
  ctx.lineTo(winX + winW + 96, y);
  ctx.lineTo(winX + 14, y);
  ctx.closePath();
  ctx.fill();

  // Ay ışığı huzmesinde süzülen minik toz zerreleri
  for (let d = 0; d < 7; d++) {
    const dx = winX + 34 + d * 20 + Math.sin(time * 0.9 + d) * 6;
    const dy = winY + 95 + ((d * 21 + time * 7) % 86);
    ctx.fillStyle = 'rgba(224, 242, 254, 0.42)';
    ctx.beginPath();
    ctx.arc(dx, dy, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Duvarda SARI-KIRMIZI "1905" POSTERİ & ATKISI (şifreye şirin görsel ipucu!)
  const pX = x + 392;
  const pY = y - 182;
  ctx.fillStyle = '#991b1b';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(pX, pY, 74, 54, 5);
  ctx.fill();
  ctx.stroke();

  // Sarı-kırmızı çapraz poster şeridi
  ctx.fillStyle = '#facc15';
  ctx.fillRect(pX + 3, pY + 3, 68, 12);
  ctx.fillStyle = '#991b1b';
  ctx.font = '900 8.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★ ★ ★ ★', pX + 37, pY + 9.5);

  ctx.fillStyle = '#fef08a';
  ctx.font = '900 18px "Nunito", sans-serif';
  ctx.fillText('1905', pX + 37, pY + 34);

  // Posterin altında duvara asılı sarı-kırmızı taraftar atkısı
  const scarfX = pX - 8;
  const scarfY = pY + 62;
  for (let s = 0; s < 10; s++) {
    ctx.fillStyle = s % 2 === 0 ? '#dc2626' : '#facc15';
    ctx.fillRect(scarfX + s * 9, scarfY, 9, 11);
  }
  // Atkı püskülleri
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.4;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(scarfX - 4, scarfY + 2 + k * 3.5);
    ctx.lineTo(scarfX, scarfY + 2 + k * 3.5);
    ctx.moveTo(scarfX + 90, scarfY + 2 + k * 3.5);
    ctx.lineTo(scarfX + 94, scarfY + 2 + k * 3.5);
    ctx.stroke();
  }

  // 3. Komodin + Loş Sıcak Gece Lambası + Emirhan'ın Kilitli Telefonu
  const standX = x + w - 204;
  ctx.fillStyle = '#5c3c28';
  ctx.strokeStyle = '#3a2417';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(standX, y - 44, 54, 44, 4);
  ctx.fill();
  ctx.stroke();
  // Komodin çekmece detayı
  ctx.strokeStyle = '#472c1c';
  ctx.strokeRect(standX + 6, y - 36, 42, 13);
  ctx.strokeRect(standX + 6, y - 19, 42, 13);
  ctx.fillStyle = '#d6b27c';
  ctx.beginPath();
  ctx.arc(standX + 27, y - 29.5, 2, 0, Math.PI * 2);
  ctx.arc(standX + 27, y - 12.5, 2, 0, Math.PI * 2);
  ctx.fill();

  // Komodin solunda loş sıcak gece lambası!
  const lampX = standX + 13;
  const lampY = y - 62;
  const lampPulse = 0.82 + 0.18 * Math.sin(time * 2.8);
  const lampGlow = ctx.createRadialGradient(lampX, lampY, 4, lampX, lampY, 64);
  lampGlow.addColorStop(0, `rgba(254, 215, 130, ${(0.34 * lampPulse).toFixed(2)})`);
  lampGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = lampGlow;
  ctx.beginPath();
  ctx.arc(lampX, lampY, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(lampX - 2, y - 55, 4, 11);
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(lampX - 9, y - 54);
  ctx.lineTo(lampX - 6, y - 68);
  ctx.lineTo(lampX + 6, y - 68);
  ctx.lineTo(lampX + 9, y - 54);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Komodin sağında parlayan kilitli telefon
  const phonePulse = 0.65 + 0.35 * Math.sin(time * 4.5);
  ctx.fillStyle = `rgba(125, 211, 252, ${(0.34 * phonePulse).toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(standX + 38, y - 49, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(standX + 29, y - 51, 18, 8, 2);
  ctx.fill();
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(standX + 31, y - 50, 14, 5);

  // B Planı tamamlandıysa komodinde sarı "🤡" yapışkan notu!
  if (stealthState.noteLeft) {
    ctx.save();
    ctx.translate(standX + 36, y - 26);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 1.2;
    ctx.fillRect(-11, -10, 22, 20);
    ctx.strokeRect(-11, -10, 22, 20);
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🤡', 0, 1);
    ctx.restore();
  }

  // 4. Yorgan Kıvrımlı Detaylı Yatak & Uyuyan Emirhan
  const bedX = x + w - 144;
  ctx.fillStyle = '#6c4932';
  ctx.fillRect(bedX, y - 24, 126, 24);
  ctx.beginPath();
  ctx.roundRect(bedX + 114, y - 64, 13, 64, [5, 5, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#4a2f1e';
  ctx.fillRect(bedX + 4, y - 12, 110, 5);

  // Kabarık yastık
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(bedX + 74, y - 42, 39, 17, 8);
  ctx.fill();
  ctx.stroke();

  // Kıvrımlı & dikiş detaylı mavi yorgan (nefes alır gibi hafifçe iner kalkar!)
  const breathe = Math.sin(time * 2.1) * 1.4;
  const quiltGrad = ctx.createLinearGradient(bedX, y - 42, bedX, y - 14);
  quiltGrad.addColorStop(0, '#60a5fa');
  quiltGrad.addColorStop(0.55, '#3b82f6');
  quiltGrad.addColorStop(1, '#1d4ed8');
  ctx.fillStyle = quiltGrad;
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(bedX + 4, y - 16);
  ctx.lineTo(bedX + 4, y - 34);
  ctx.quadraticCurveTo(bedX + 26, y - 45 - breathe, bedX + 52, y - 40 - breathe * 0.6);
  ctx.quadraticCurveTo(bedX + 72, y - 36, bedX + 86, y - 38);
  ctx.lineTo(bedX + 86, y - 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Yorgan katlama kıvrımı (beyaz üst kenar)
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.roundRect(bedX + 74, y - 40, 14, 24, 5);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(bedX + 18, y - 36);
  ctx.quadraticCurveTo(bedX + 28, y - 26, bedX + 16, y - 18);
  ctx.moveTo(bedX + 44, y - 38);
  ctx.quadraticCurveTo(bedX + 52, y - 27, bedX + 42, y - 18);
  ctx.stroke();

  // Uyuyan Emirhan'ın gerçek sticker kafası!
  const emirhanHeadX = bedX + 88;
  const emirhanHeadY = y - 48;
  const phase = stealthState.phase || 'sleeping';
  const shift = phase === 'warning' ? Math.sin(time * 24) * 2.4 : phase === 'peeking' ? -5 : 0;

  drawEmirhanHeadSprite(ctx, emirhanHeadX, emirhanHeadY + shift, 21, phase === 'peeking' ? -0.08 : 0.24);

  // Uyku / Kıpırdanma / Bakma durumu ikonları
  if (!stealthState.completed) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (phase === 'sleeping') {
      const zBob = Math.sin(time * 2.6) * 4;
      ctx.fillStyle = '#bae6fd';
      ctx.font = '900 14px "Nunito", sans-serif';
      ctx.fillText('Zzz...', emirhanHeadX - 6, emirhanHeadY - 34 + zBob);
    } else if (phase === 'warning') {
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 3;
      ctx.font = '900 15px "Nunito", sans-serif';
      ctx.strokeText('hıı..? ⚠️', emirhanHeadX - 8, emirhanHeadY - 38);
      ctx.fillText('hıı..? ⚠️', emirhanHeadX - 8, emirhanHeadY - 38);
    } else if (phase === 'peeking') {
      ctx.fillStyle = '#fb7185';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.font = '900 16px "Nunito", sans-serif';
      ctx.strokeText('👀 DUR!', emirhanHeadX - 8, emirhanHeadY - 40);
      ctx.fillText('👀 DUR!', emirhanHeadX - 8, emirhanHeadY - 40);
    }
  }

  ctx.restore();
}

/**
 * Gizlilik etabında ekran kenarlarına hafif karanlık sinematik vinyet!
 */
export function drawStealthVignette(ctx, viewW, viewH, phase, time) {
  ctx.save();
  const cx = viewW * 0.5;
  const cy = viewH * 0.5;
  const rInner = Math.min(viewW, viewH) * 0.38;
  const rOuter = Math.max(viewW, viewH) * 0.72;
  const grad = ctx.createRadialGradient(cx, cy, rInner, cx, cy, rOuter);
  grad.addColorStop(0, 'rgba(6, 10, 24, 0)');
  if (phase === 'peeking') {
    const p = 0.42 + 0.14 * Math.sin(time * 16);
    grad.addColorStop(1, `rgba(120, 18, 42, ${p.toFixed(2)})`);
  } else if (phase === 'warning') {
    const p = 0.36 + 0.1 * Math.sin(time * 10);
    grad.addColorStop(1, `rgba(72, 46, 12, ${p.toFixed(2)})`);
  } else {
    grad.addColorStop(1, 'rgba(4, 8, 22, 0.46)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, viewW, viewH);
  ctx.restore();
}

/**
 * Görkemli Göynük Ceviz Ağacı:
 * - Budaklı geniş gövde ve yayılan dallar
 * - Katmanlı gece yaprak kümeleri + dallarda minik yeşil cevizler
 * - Dallara sarılı parlayan sıcak peri ışıkları (fairy lights) + salıncak etrafında altın ateş böcekleri!
 */
export function drawWalnutSwingSpot(ctx, x, y, time, occupiedByEnes = false) {
  ctx.save();

  // 1. Gövde kökleri ve dokulu ağaç kabuğu
  const trunkGrad = ctx.createLinearGradient(x - 24, y, x + 24, y);
  trunkGrad.addColorStop(0, '#362115');
  trunkGrad.addColorStop(0.5, '#593926');
  trunkGrad.addColorStop(1, '#2f1c11');
  ctx.fillStyle = trunkGrad;
  ctx.beginPath();
  ctx.moveTo(x - 28, y + 2);
  ctx.quadraticCurveTo(x - 16, y - 34, x - 14, y - 170);
  ctx.lineTo(x + 14, y - 170);
  ctx.quadraticCurveTo(x + 17, y - 34, x + 30, y + 2);
  ctx.closePath();
  ctx.fill();

  // Kabuk çizgileri
  ctx.strokeStyle = 'rgba(28, 16, 9, 0.48)';
  ctx.lineWidth = 1.6;
  for (const ox of [-7, 1, 8]) {
    ctx.beginPath();
    ctx.moveTo(x + ox, y - 16);
    ctx.quadraticCurveTo(x + ox - 2, y - 78, x + ox + 1, y - 148);
    ctx.stroke();
  }

  // 2. Yayılan kalın ana dallar (sola, yukarı ve salıncağın asılı olduğu sağ kalın dal!)
  ctx.strokeStyle = '#472c1c';
  ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(x + 2, y - 154);
  ctx.quadraticCurveTo(x + 48, y - 172, x + 114, y - 160);
  ctx.stroke();

  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 156);
  ctx.quadraticCurveTo(x - 46, y - 176, x - 86, y - 168);
  ctx.moveTo(x, y - 162);
  ctx.quadraticCurveTo(x + 8, y - 196, x + 28, y - 224);
  ctx.stroke();

  // 3. Çok katmanlı organik yaprak kümeleri (3 düz daire yerine 14 katmanlı yaprak tacı!)
  const deepClusters = [
    [-76, -184, 38], [-44, -206, 44], [2, -222, 48], [48, -214, 46],
    [92, -192, 40], [122, -172, 32], [-98, -166, 28],
  ];
  ctx.fillStyle = '#123328';
  ctx.beginPath();
  for (const [cx, cy, r] of deepClusters) {
    ctx.moveTo(x + cx + r, y + cy);
    ctx.arc(x + cx, y + cy, r, 0, Math.PI * 2);
  }
  ctx.fill();

  const midClusters = [
    [-64, -190, 32], [-26, -214, 38], [22, -224, 40], [66, -206, 36],
    [102, -184, 28], [-22, -186, 30], [34, -190, 32],
  ];
  ctx.fillStyle = '#1d4f3d';
  ctx.beginPath();
  for (const [cx, cy, r] of midClusters) {
    ctx.moveTo(x + cx + r, y + cy);
    ctx.arc(x + cx, y + cy, r, 0, Math.PI * 2);
  }
  ctx.fill();

  // Ay ışığı vurmuş üst yaprak vurguları
  const topClusters = [
    [-40, -218, 22], [10, -234, 26], [56, -220, 24], [86, -198, 18],
  ];
  ctx.fillStyle = '#2d6e54';
  ctx.beginPath();
  for (const [cx, cy, r] of topClusters) {
    ctx.moveTo(x + cx + r, y + cy);
    ctx.arc(x + cx, y + cy, r, 0, Math.PI * 2);
  }
  ctx.fill();

  // 4. Dalların arasında minik YEŞİL CEVİZLER!
  const walnuts = [
    [-58, -178], [-16, -196], [28, -202], [72, -186], [100, -170], [-36, -168],
  ];
  for (const [wx, wy] of walnuts) {
    ctx.fillStyle = '#65a30d';
    ctx.strokeStyle = '#365314';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x + wx, y + wy, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bef264';
    ctx.beginPath();
    ctx.arc(x + wx - 1.3, y + wy - 1.4, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Dallara sarılı parlayan sıcak PERİ IŞIKLARI (Fairy Lights!)
  const fairyStrands = [
    [x - 84, y - 168, x - 18, y - 192, x + 44, y - 186],
    [x - 12, y - 160, x + 46, y - 172, x + 108, y - 162],
  ];
  for (let s = 0; s < fairyStrands.length; s++) {
    const [x0, y0, cx, cy, x1, y1] = fairyStrands[s];
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.32)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();

    for (let i = 0; i <= 7; i++) {
      const t = i / 7;
      const omt = 1 - t;
      const fx = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
      const fy = omt * omt * y0 + 2 * omt * t * cy + t * t * y1;
      const tw = 0.65 + 0.35 * Math.sin(time * 4.4 + i * 1.1 + s * 2);
      ctx.fillStyle = `rgba(254, 240, 138, ${(0.36 * tw).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(fx, fy, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 6. Salıncağın etrafında uçuşan sıcak altın ATEŞ BÖCEKLERİ!
  for (let i = 0; i < 10; i++) {
    const fx = x + 30 + Math.sin(time * (0.7 + i * 0.13) + i * 1.9) * 118;
    const fy = y - 34 - ((i * 22) % 130) + Math.cos(time * 1.4 + i * 1.3) * 14;
    const glow = 0.4 + 0.6 * Math.sin(time * 3.8 + i * 2.1);
    ctx.fillStyle = `rgba(253, 224, 71, ${(0.34 * glow).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 251, 214, ${(0.95 * glow).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 7. Boş haldeki el yapımı ahşap salıncak (Enes oturunca swing_finale.js hareketlisini çizer!)
  if (!occupiedByEnes) {
    const pivotX = x + 64;
    const pivotY = y - 164;
    const sway = Math.sin(time * 2.1) * 0.08;
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(sway);

    ctx.strokeStyle = '#d6b27c';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-46, 0);
    ctx.lineTo(-61, 108);
    ctx.moveTo(46, 0);
    ctx.lineTo(61, 108);
    ctx.stroke();

    ctx.fillStyle = '#9a633c';
    ctx.strokeStyle = '#5c3720';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-69, 104, 138, 9, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// =========================================================
// 4. EMİRHAN GERÇEK KAFA STICKER'I + DETAYLI GÖVDE & NPC'LER
// =========================================================

export function drawEmirhanHeadSprite(ctx, cx, cy, radius = 22, tilt = 0) {
  const photo = getNpcPhoto('emirhan');
  ctx.save();
  ctx.translate(cx, cy);
  if (tilt) ctx.rotate(tilt);

  if (photo) {
    const size = radius * 2.38;
    ctx.fillStyle = 'rgba(20, 22, 40, 0.2)';
    ctx.beginPath();
    ctx.ellipse(0, radius * 0.84, radius * 0.55, radius * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(photo, -size / 2, -size * 0.56, size, size);
  } else {
    ctx.fillStyle = '#f8d5b8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3b2416';
    ctx.beginPath();
    ctx.arc(0, -radius * 0.24, radius * 0.7, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(-radius * 0.25, 0, 2.2, 0, Math.PI * 2);
    ctx.arc(radius * 0.25, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, radius * 0.2, radius * 0.22, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Detaylı Emirhan NPC Gövdesi (Enes kalitesinde kapüşonlu sweatshirt, bağcıklar,
 * eşofman/pantolon, beyaz tabanlı spor ayakkabılar ve elinde parlayan telefon!)
 */
export function drawEmirhanIntroNpc(ctx, obj, time) {
  if (obj.hidden) return;
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const bounce = Math.abs(Math.sin(time * 5.6)) * 3.5;

  // Ayak gölgesi
  ctx.fillStyle = 'rgba(10, 15, 32, 0.34)';
  ctx.beginPath();
  ctx.ellipse(x, y, 17, 4.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Koyu eşofman bacaklar (hafif doğal duruş)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 7.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5.5, y - 20 - bounce * 0.4);
  ctx.lineTo(x - 7.5, y - 10 - bounce * 0.2);
  ctx.lineTo(x - 7, y - 3);
  ctx.moveTo(x + 5.5, y - 20 - bounce * 0.4);
  ctx.lineTo(x + 7.5, y - 10 - bounce * 0.2);
  ctx.lineTo(x + 7, y - 3);
  ctx.stroke();

  // Beyaz tabanlı spor ayakkabılar
  for (const sx of [x - 7.5, x + 7.5]) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(sx, y - 1.5, 6.8, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.ellipse(sx, y - 3.3, 6.2, 2.8, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  // Kapüşonlu koyu orman-yeşili/antrasit sweatshirt gövde
  const torsoY = y - 46 - bounce * 0.6;
  const bodyGrad = ctx.createLinearGradient(x - 14, torsoY, x + 14, torsoY + 27);
  bodyGrad.addColorStop(0, '#334155');
  bodyGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.42)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - 13.5, torsoY, 27, 27, 8);
  ctx.fill();
  ctx.stroke();

  // Ön kanguru cep & beyaz kapüşon bağcıkları
  ctx.fillStyle = 'rgba(15, 23, 42, 0.5)';
  ctx.beginPath();
  ctx.roundRect(x - 8.5, torsoY + 15, 17, 8.5, 3);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 3.5, torsoY + 2);
  ctx.lineTo(x - 4.2, torsoY + 12);
  ctx.moveTo(x + 3.5, torsoY + 2);
  ctx.lineTo(x + 4.2, torsoY + 12);
  ctx.stroke();

  // Sağ kol (belde/sallanan)
  ctx.strokeStyle = '#283548';
  ctx.lineWidth = 5.8;
  ctx.beginPath();
  ctx.moveTo(x + 12.5, torsoY + 6);
  ctx.lineTo(x + 18, torsoY + 18);
  ctx.stroke();
  ctx.fillStyle = '#f8d5b8';
  ctx.beginPath();
  ctx.arc(x + 18, torsoY + 18, 3.3, 0, Math.PI * 2);
  ctx.fill();

  // Sol kol: havada parlayan telefonu sallıyor! ("fotoları çektim ifşan var bende!")
  const waveY = Math.sin(time * 7) * 3.5;
  ctx.strokeStyle = '#283548';
  ctx.lineWidth = 5.8;
  ctx.beginPath();
  ctx.moveTo(x - 12.5, torsoY + 6);
  ctx.lineTo(x - 23, torsoY - 4 + waveY);
  ctx.stroke();
  ctx.fillStyle = '#f8d5b8';
  ctx.beginPath();
  ctx.arc(x - 23, torsoY - 4 + waveY, 3.3, 0, Math.PI * 2);
  ctx.fill();

  // Elindeki parlayan telefon + ekran ışıltısı
  const px = x - 29;
  const py = torsoY - 17 + waveY;
  ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
  ctx.beginPath();
  ctx.arc(px + 5.5, py + 8, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(px, py, 11, 17, 2.8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#dcfce7';
  ctx.fillRect(px + 2, py + 2.5, 7, 11);

  // Gerçek Emirhan sticker kafası!
  drawEmirhanHeadSprite(ctx, x, y - 64 - bounce * 0.7, 22, Math.sin(time * 4.5) * 0.06);

  // İsim etiketi
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.roundRect(x - 27, y + 5, 54, 15, 7);
  ctx.fill();
  ctx.fillStyle = '#86efac';
  ctx.font = '800 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Emirhan', x, y + 12.5);
  ctx.restore();
}

export function drawBoluluDayi(ctx, obj, time, suppressBubble = false) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const halay = obj.cleared;
  const hop = halay ? Math.abs(Math.sin(time * 11)) * 12 : Math.abs(Math.sin(time * 4.5)) * 3;

  ctx.fillStyle = 'rgba(15, 22, 42, 0.28)';
  ctx.beginPath();
  ctx.ellipse(x, y, 17, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kumaş pantolon & yelekli düğün kombini
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 20 - hop);
  ctx.lineTo(x - 8, y - 2 - (halay ? hop * 0.4 : 0));
  ctx.moveTo(x + 6, y - 20 - hop);
  ctx.lineTo(x + 8, y - 2);
  ctx.stroke();

  ctx.fillStyle = '#fffdf8';
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 44 - hop, 26, 25, 7);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.fillRect(x - 13, y - 42 - hop, 9, 23);
  ctx.fillRect(x + 4, y - 42 - hop, 9, 23);

  // Havada belirgin beyaz mendil sallayan halay kolu!
  const wave = Math.sin(time * (halay ? 15 : 6.5)) * 8;
  ctx.strokeStyle = '#fffdf8';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 38 - hop);
  ctx.lineTo(x + 23 + wave * 0.4, y - 56 - hop);
  ctx.stroke();

  // Büyük sallanan beyaz halay mendili (ince kenar dikişli)
  const mx = x + 23 + wave * 0.4;
  const my = y - 56 - hop;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(mx, my);
  ctx.quadraticCurveTo(mx + 14 + wave * 0.7, my + 2, mx + 18 + wave, my + 14);
  ctx.quadraticCurveTo(mx + 8 + wave * 0.4, my + 16, mx + 2 + wave * 0.2, my + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kafa & pala bıyık
  const hy = y - 58 - hop;
  ctx.fillStyle = '#f6cfb2';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, hy, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(x, hy - 5, 14.5, Math.PI * 1.05, Math.PI * 1.95);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x - 5, hy - 1, 2, 0, Math.PI * 2);
  ctx.arc(x + 5, hy - 1, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(x - 7, hy + 5);
  ctx.quadraticCurveTo(x, hy + 2, x + 7, hy + 5);
  ctx.stroke();

  // Enes'in balonuyla çakışmayı önlemek için yalnızca serbestken dayının balonunu göster!
  if (!suppressBubble) {
    const label = halay ? 'Oooo halay başlasın! 🕺' : 'BOLULUYUM BOLULU!';
    ctx.font = '900 11px "Nunito", sans-serif';
    const tw = ctx.measureText(label).width + 18;
    ctx.fillStyle = halay ? 'rgba(220, 252, 231, 0.96)' : 'rgba(255, 248, 220, 0.96)';
    ctx.strokeStyle = halay ? '#22c55e' : '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - tw / 2, hy - 44, tw, 24, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#292524';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, hy - 31.5);
  }
  ctx.restore();
}

const KUMA_STYLES = {
  red: {
    dress: '#dc2626',
    trim: '#fecaca',
    sash: '#fde047',
    hair: '#451a13',
  },
  navy: {
    dress: '#1d4ed8',
    trim: '#bfdbfe',
    sash: '#f8fafc',
    hair: '#292524',
  },
  emerald: {
    dress: '#059669',
    trim: '#a7f3d0',
    sash: '#fef08a',
    hair: '#713f12',
  },
};

export function drawKumaGirl(ctx, obj, time) {
  if (obj.gone) return;
  ctx.save();
  if (obj.fadeTimer !== undefined && obj.repelled) {
    ctx.globalAlpha = Math.max(0, obj.fadeTimer);
  }
  const x = obj.x;
  const y = obj.y;
  const walking = Boolean(obj.walking && !obj.repelled);
  const bob = walking
    ? Math.abs(Math.sin(time * 11 + x * 0.05)) * 4
    : Math.abs(Math.sin(time * 7 + x * 0.05)) * 2.2;
  const stepShift = walking ? Math.sin(time * 11) * 4.5 : 0;
  const st = KUMA_STYLES[obj.variant] || KUMA_STYLES.red;

  ctx.fillStyle = 'rgba(15, 22, 42, 0.26)';
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yürüyen topuklu ayakkabılar
  ctx.fillStyle = st.dress;
  ctx.fillRect(x - 8 + stepShift, y - 5, 5.5, 4.2);
  ctx.fillRect(x + 3 - stepShift, y - 5, 5.5, 4.2);

  // Şık farklı renkli düğün abiyesi + bel kemeri
  ctx.fillStyle = st.dress;
  ctx.strokeStyle = st.trim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 41 - bob);
  ctx.lineTo(x + 10, y - 41 - bob);
  ctx.lineTo(x + 18 + stepShift * 0.25, y - 5 - bob);
  ctx.lineTo(x - 18 + stepShift * 0.25, y - 5 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle='#fff3de66';
  ctx.lineWidth=1.4;
  for(let i=-2;i<=2;i++){
    ctx.beginPath();
    ctx.moveTo(x+4*i,y-24-bob);
    ctx.lineTo(x+6*i+stepShift*.25,y-7-bob);
    ctx.stroke();
  }
  // Parıltılı bel kuşağı
  ctx.fillStyle = st.sash;
  ctx.fillRect(x - 11, y - 28 - bob, 22, 3.2);

  // Bahşiş fırlatma hazırlığı / uzatılan banknot 💸
  if (!obj.repelled) {
    const raise = (obj.throwAnim || 0) > 0 ? -12 : 0;
    ctx.strokeStyle = '#ffe0cc';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 34 - bob);
    ctx.lineTo(x - 20, y - 32 + raise - bob);
    ctx.stroke();

    ctx.fillStyle = '#4ade80';
    ctx.strokeStyle = '#166534';
    ctx.lineWidth = 1.2;
    ctx.fillRect(x - 29, y - 36 + raise - bob, 13, 8);
    ctx.strokeRect(x - 29, y - 36 + raise - bob, 13, 8);
  }

  // Farklı saç stilleri (topuz / uzun dalgalı / küt bob)
  const hy = y - 55 - bob;
  ctx.fillStyle = st.hair;
  if (obj.hairStyle === 'bun') {
    ctx.beginPath();
    ctx.arc(x + 3, hy - 14, 7.5, 0, Math.PI * 2);
    ctx.arc(x, hy, 14.5, 0, Math.PI * 2);
    ctx.fill();
    // İnci toka
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(x + 2, hy - 8, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (obj.hairStyle === 'bob') {
    ctx.beginPath();
    ctx.arc(x, hy + 1, 15.5, Math.PI * 0.9, Math.PI * 2.1);
    ctx.lineTo(x + 15, hy + 13);
    ctx.lineTo(x - 15, hy + 13);
    ctx.closePath();
    ctx.fill();
  } else {
    // Uzun dalgalı saç
    ctx.beginPath();
    ctx.arc(x, hy + 2, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(x + 5, hy + 2, 10, 22, 5);
    ctx.fill();
  }

  // Yüz
  ctx.fillStyle = '#ffe0cc';
  ctx.beginPath();
  ctx.arc(x - 1, hy, 12.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x - 5, hy - 1, 1.8, 0, Math.PI * 2);
  ctx.arc(x + 3, hy - 1, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Hafif allık
  ctx.fillStyle = 'rgba(251, 113, 133, 0.38)';
  ctx.beginPath();
  ctx.arc(x - 7, hy + 2.5, 2.4, 0, Math.PI * 2);
  ctx.arc(x + 5, hy + 2.5, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle=st.hair;
  ctx.beginPath();
  ctx.ellipse(x+4,hy-10,10,5,.42+.09*Math.sin(time*6),0,2*Math.PI);
  ctx.fill();
  ctx.fillStyle='#a64247';
  ctx.beginPath();ctx.ellipse(x-1,hy+5,2.5,obj.repelled?2.7:1,0,0,Math.PI*2);ctx.fill();
  const label = obj.repelled ? 'Pardon yaa! 😳' : (obj.line || 'aşkım şu şarkıyı açsana 💸');
  ctx.font = '800 10.6px "Nunito", sans-serif';
  const tw = ctx.measureText(label).width + 16;
  ctx.fillStyle = obj.repelled ? 'rgba(241, 245, 249, 0.94)' : 'rgba(255, 236, 245, 0.96)';
  ctx.strokeStyle = obj.repelled ? '#94a3b8' : st.dress;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(x - tw / 2, hy - 42, tw, 22, 11);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#4c0519';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, hy - 30.5);
  ctx.restore();
}

/**
 * Detaylı Bench Press Sehpası, Halter Plakaları ve Ağırlığı Kaldırmaya Çalışırken Zorlanan NPC!
 */
export function drawGymBenchNpc(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const straining = !obj.cleared;
  const shake = straining ? Math.sin(time * 26) * 2.5 : 0;

  // Çelik bench press sehpası & bar tutucusu
  ctx.fillStyle = '#475569';
  ctx.fillRect(x - 32, y - 16, 7, 16);
  ctx.fillRect(x + 22, y - 16, 7, 16);
  ctx.fillRect(x + 26, y - 62, 7, 62);
  // Deri minder
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - 40, y - 24, 78, 10, 4);
  ctx.fill();
  ctx.stroke();

  // Sehpada yatan, bacakları yere basan sporcu NPC
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 32, y - 24);
  ctx.lineTo(x - 44, y - 14);
  ctx.lineTo(x - 44, y - 2);
  ctx.stroke();

  // Spor üstü & gövde
  ctx.fillStyle = '#ec4899';
  ctx.beginPath();
  ctx.roundRect(x - 32, y - 34, 48, 12, 6);
  ctx.fill();

  // Kafa + saç + zorlanan yüz ifadesi
  const hx = x + 22;
  const hy = y - 31;
  ctx.fillStyle = '#5c2c24';
  ctx.beginPath();
  ctx.arc(hx + 3, hy + 1, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe0cc';
  ctx.beginPath();
  ctx.arc(hx, hy, 9.2, 0, Math.PI * 2);
  ctx.fill();

  // Halter barını itmeye çalışan titreyen kollar!
  const barY = y - 52 + (straining ? Math.sin(time * 8) * 2.2 : 0);
  ctx.strokeStyle = '#ffe0cc';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(x - 2, y - 32);
  ctx.lineTo(x + 2, barY + shake * 0.6);
  ctx.moveTo(x + 12, y - 32);
  ctx.lineTo(x + 16, barY - shake * 0.6);
  ctx.stroke();

  // Krom halter barı & ağır demir/kırmızı ağırlık plakaları
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x - 16, barY + shake);
  ctx.lineTo(x + 42, barY - shake);
  ctx.stroke();

  // Çift ağırlık plakaları (kırmızı & koyu çelik)
  for (const [px, sy] of [[x - 16, shake], [x + 36, -shake]]) {
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(px - 3, barY - 12 + sy, 5, 24);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(px + 2, barY - 9 + sy, 4, 18);
  }

  // Zorlanırken uçuşan ter damlacıkları 💧
  if (straining) {
    const dropT = (time * 2.2) % 1;
    ctx.fillStyle = `rgba(125, 211, 252, ${(1 - dropT).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(hx + 10 + dropT * 8, hy - 8 - dropT * 10, 2.3, 0, Math.PI * 2);
    ctx.fill();

    const label = 'pardon ağırlığı kaldıramadım yardımcı olur musun?';
    ctx.font = '800 10.5px "Nunito", sans-serif';
    const tw = ctx.measureText(label).width + 18;
    ctx.fillStyle = 'rgba(255, 240, 246, 0.96)';
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.roundRect(x - tw / 2 + 8, y - 102, tw, 24, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#881337';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + 8, y - 89.5);
  }
  ctx.restore();
}

export function drawGiantFlyHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;
  const isWarn = h.pikeState === 'telegraph';
  const isDive = h.pikeState === 'dive';
  const flap = Math.sin(time * (isWarn || isDive ? 68 : 48) + h.startX) * 6;

  // Pike öncesi kırmızı/sarı ünlem uyarısı (oyuncu dalışı netçe okusun!)
  if (isWarn) {
    const target=(h.diveOriginX+h.diveEndX+h.w)/2;
    ctx.beginPath();
    ctx.ellipse(target,h.diveTargetY+h.h,16,4,0,0,Math.PI*2);
    ctx.fillStyle='#bd32299a';ctx.fill();
    const pulse = 0.85 + 0.15 * Math.sin(time * 28);
    ctx.fillStyle = 'rgba(254, 240, 138, 0.96)';
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy - 26, 10.5 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.font = '900 13px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('!', cx, cy - 25.5);
  }

  // Pike dalışında arkasından ince hız çizgileri
  if (isDive) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + (h.vx >= 0 ? -18 : 18), cy - 12);
    ctx.lineTo(cx + (h.vx >= 0 ? -34 : 34), cy - 24);
    ctx.moveTo(cx + (h.vx >= 0 ? -14 : 14), cy - 2);
    ctx.lineTo(cx + (h.vx >= 0 ? -28 : 28), cy - 12);
    ctx.stroke();
  }

  ctx.translate(cx, cy);
  if (h.vx > 0) ctx.scale(-1, 1);
  if (isDive) {
    ctx.rotate(-0.28);
  }

  ctx.fillStyle = 'rgba(210, 236, 255, 0.82)';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(2, -11 + flap * 0.45, 11, 5.5, -0.35, 0, Math.PI * 2);
  ctx.ellipse(9, -10 - flap * 0.45, 9, 4.8, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#181825';
  ctx.strokeStyle = isWarn || isDive ? '#f87171' : '#475569';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(2, 2, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-9, -1, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.arc(-10.5, -2.5, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 2. Etap — Kızların fırlattığı uçan bahşiş paraları (💵) (SEVGİLİM VAR! 🚫 ile geri sektirilir!)
 */
export function drawFlyingTips(ctx, tips, time) {
  if (!tips || tips.length === 0) return;
  for (const t of tips) {
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.rotate(t.rot || Math.sin(time * 10 + t.x * 0.05) * 0.25);
    if (t.deflected) {
      ctx.globalAlpha = Math.max(0, Math.min(1, t.life / 0.55));
    }

    // Parıltılı hale
    ctx.fillStyle = t.deflected ? 'rgba(254, 240, 138, 0.42)' : 'rgba(74, 222, 128, 0.32)';
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    // Banknot gövdesi
    ctx.fillStyle = t.deflected ? '#fde047' : '#4ade80';
    ctx.strokeStyle = t.deflected ? '#f43f5e' : '#14532d';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-13, -8, 26, 16, 3.5);
    ctx.fill();
    ctx.stroke();

    // İç çerçeve & ₺/💵 simgesi
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-9.5, -5, 19, 10);
    ctx.fillStyle = t.deflected ? '#9f1239' : '#14532d';
    ctx.font = '900 10px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('₺', 0, 0.5);
    ctx.restore();
  }
}

/**
 * 3. Etap — Ters Çalışan Koşu Bandı (geriye doğru akan şerit animasyonlu!)
 */
export function drawGymTreadmill(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 235;
  const h = obj.h || 18;

  // Sağ uçta koşu bandı konsolu & tutamaç
  ctx.fillStyle = '#334155';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x + w - 16, y - h);
  ctx.lineTo(x + w - 6, y - h - 54);
  ctx.lineTo(x + w + 4, y - h - 54);
  ctx.lineTo(x + w - 6, y - h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Dijital ekran ("TERS ◄◄")
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#fb7185';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x + w - 34, y - h - 72, 46, 22, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = Math.sin(time * 8) > 0 ? '#fb7185' : '#fda4af';
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('◄◄ TERS', x + w - 11, y - h - 60.5);

  // Bant gövdesi
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y - h, w, h, 9);
  ctx.fill();
  ctx.stroke();

  // Sola (geriye) akan parlak şerit okları!
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x + 8, y - h + 3, w - 16, h - 6, 5);
  ctx.clip();
  const step = 24;
  const scroll = (time * 105) % step;
  ctx.strokeStyle = '#fb7185';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let sx = x + w + step; sx >= x - step; sx -= step) {
    const px = sx - scroll;
    ctx.beginPath();
    ctx.moveTo(px + 6, y - h + 5);
    ctx.lineTo(px, y - h / 2);
    ctx.lineTo(px + 6, y - 5);
    ctx.stroke();
  }
  ctx.restore();

  // İki uçtaki dönen silindirler
  for (const rx of [x + 9, x + w - 9]) {
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(rx, y - h / 2, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(rx, y - h / 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * 3. Etap — Elektrik Kıvılcımlı Ağırlık/Kablo Makinesi (idle -> warn -> active ⚡)
 */
export function drawElectricGymMachine(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 96;
  const h = obj.h || 118;
  const state = obj.state || 'idle';

  // Çelik makine iskeleti
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = state === 'active' ? '#38bdf8' : state === 'warn' ? '#facc15' : '#64748b';
  ctx.lineWidth = 2.2;
  ctx.fillRect(x + 8, y - h, 10, h);
  ctx.fillRect(x + w - 18, y - h, 10, h);
  ctx.fillRect(x + 4, y - h, w - 8, 12);
  ctx.strokeRect(x + 4, y - h, w - 8, 12);

  // Kablo makarası & üst çekme barı
  ctx.fillStyle = '#94a3b8';
  ctx.beginPath();
  ctx.arc(x + w / 2, y - h + 16, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y - h + 22);
  ctx.lineTo(x + w / 2, y - 68);
  ctx.stroke();

  // Ağırlık plakaları yığını
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#334155';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.2;
    ctx.fillRect(x + 24, y - 14 - i * 11, w - 48, 8);
    ctx.strokeRect(x + 24, y - 14 - i * 11, w - 48, 8);
  }

  // Uyarı cızırtısı (warn) — sarı-mavi parlayan ikon & minik kıvılcımlar!
  if (state === 'warn') {
    const p = 0.65 + 0.35 * Math.sin(time * 28);
    ctx.fillStyle = `rgba(250, 204, 21, ${(0.28 * p).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(x + w / 2, y - h * 0.5, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2.4;
    ctx.font = '900 14px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeText('⚡⚠️', x + w / 2, y - h - 12);
    ctx.fillText('⚡⚠️', x + w / 2, y - h - 12);
  }

  // Aktif mavi elektrik kıvılcımları (active ⚡)!
  if (state === 'active') {
    const glow = ctx.createRadialGradient(x + w / 2, y - 56, 8, x + w / 2, y - 56, 66);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.48)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x + w / 2, y - 56, 66, 0, Math.PI * 2);
    ctx.fill();

    // Zikzaklı mavi-beyaz elektrik arkları (makine etrafında!)
    for (let arc = 0; arc < 3; arc++) {
      const jitter = Math.sin(time * 42 + arc * 2.1) * 9;
      const yStart = y - 16 - arc * 32;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 4, yStart);
      ctx.lineTo(x + w * 0.32, yStart - 10 + jitter);
      ctx.lineTo(x + w * 0.65, yStart + 8 - jitter);
      ctx.lineTo(x + w - 4, yStart - 4);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    ctx.fillStyle = '#bae6fd';
    ctx.font = '900 13px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚡ CIZZT! ⚡', x + w / 2, y - h - 12);
  }
  ctx.restore();
}

/**
 * 4. Etap — Gizlilik Odası: Gıcırdayan Çatlak Parke Tahtası!
 */
export function drawCreakyBoard(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 54;
  const shake = (obj.triggerAnim || 0) > 0 ? Math.sin(time * 55) * 2.5 : 0;

  // Farklı tonlu, hafifçe kalkık gevşek ahşap tahta (karanlık odada net seçilir!)
  ctx.fillStyle = '#c89b6e';
  ctx.strokeStyle = '#4a2c18';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x, y + 3);
  ctx.lineTo(x + w * 0.48, y - 3 + shake);
  ctx.lineTo(x + w, y + 1);
  ctx.lineTo(x + w, y + 9);
  ctx.lineTo(x, y + 9);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Çatlak çizgisi & ay ışığı kenar vurgusu
  ctx.strokeStyle = '#3b2112';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.34, y - 1);
  ctx.lineTo(x + w * 0.45, y + 4);
  ctx.lineTo(x + w * 0.39, y + 8);
  ctx.stroke();

  // Üstte çok hafif okunaklı küçük uyarı ipucu (zıpla!)
  const bob = Math.sin(time * 4) * 1.5;
  ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
  ctx.font = '800 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('gıcırt!', x + w / 2, y - 11 + bob);
  ctx.restore();
}

/**
 * 4. Etap — Gizlilik Odası: Yerdeki Beyaz Şarj Kablosu!
 */
export function drawChargerCable(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 48;
  const jiggle = (obj.triggerAnim || 0) > 0 ? Math.sin(time * 52) * 3 : 0;

  // Duvarda minik priz & beyaz şarj adaptörü
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.2;
  ctx.fillRect(x + 2, y - 24, 12, 12);
  ctx.strokeRect(x + 2, y - 24, 12, 12);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(x + 5, y - 21, 9, 8, 2);
  ctx.fill();

  // Parlak beyaz kıvrımlı şarj kablosu (koyu zeminde net görünür!)
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 10, y - 13);
  ctx.quadraticCurveTo(x + 12, y - 2, x + 22, y - 2 + jiggle);
  ctx.quadraticCurveTo(x + 32, y - 9 + jiggle, x + 40, y - 1);
  ctx.lineTo(x + w - 2, y - 2);
  ctx.stroke();

  // Kablo ucu & minik yeşil LED noktası
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + w - 4, y - 4, 6, 4);
  const led = 0.55 + 0.45 * Math.sin(time * 5);
  ctx.fillStyle = `rgba(74, 222, 128, ${led.toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(x + w + 1, y - 2, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const bob = Math.sin(time * 4 + 1.5) * 1.5;
  ctx.fillStyle = 'rgba(224, 242, 254, 0.78)';
  ctx.font = '800 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('kablo!', x + w / 2 + 4, y - 15 + bob);
  ctx.restore();
}

// =========================================================
// 5. EV GİRİŞİ EMİRHAN YÜZLEŞME ALT DİYALOG KARTI (ASLA ÇAKIŞMAZ!)
// =========================================================

export function drawEmirhanConfrontationCard(ctx, viewW, viewH, state) {
  if (!state || !state.active) return;
  const line = state.lines[state.index];
  if (!line) return;

  ctx.save();
  const isEmirhan = line.speaker === 'emirhan';
  const cardW = Math.min(viewW - 28, 610);
  const cardH = 102;
  const cardX = (viewW - cardW) / 2;
  const cardY = viewH - cardH - 14;

  // Alt temiz diyalog kutusu
  ctx.fillStyle = isEmirhan ? 'rgba(240, 253, 244, 0.98)' : 'rgba(239, 246, 255, 0.98)';
  ctx.strokeStyle = isEmirhan ? '#22c55e' : '#3b82f6';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 20);
  ctx.fill();
  ctx.stroke();

  // Sol portre (gerçek Emirhan veya Enes sticker kafası!)
  if (isEmirhan) {
    drawEmirhanHeadSprite(ctx, cardX + 44, cardY + cardH / 2 + 2, 23, -0.05);
  } else {
    drawCharacterHead(ctx, 'enes', 'saskin', cardX + 44, cardY + cardH / 2 + 2, 23, 1, {
      showDecor: false,
      framed: false,
      noShadow: true,
    });
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isEmirhan ? '#15803d' : '#1d4ed8';
  ctx.font = '900 12px "Nunito", sans-serif';
  ctx.fillText(isEmirhan ? 'Emirhan  📱' : 'Enes  😤', cardX + 82, cardY + 21);

  // Metni satırlara böl
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 13.5px "Nunito", "Segoe UI", sans-serif';
  const maxW = cardW - 104;
  const words = String(line.text).split(' ');
  const rows = [];
  let cur = '';
  for (const w of words) {
    const nxt = cur ? `${cur} ${w}` : w;
    if (ctx.measureText(nxt).width <= maxW) cur = nxt;
    else {
      if (cur) rows.push(cur);
      cur = w;
    }
  }
  if (cur) rows.push(cur);
  rows.slice(0, 3).forEach((r, idx) => ctx.fillText(r, cardX + 82, cardY + 42 + idx * 17));

  const isLast = state.index === state.lines.length - 1;
  const btnLabel = isLast ? 'Odaya Sız! 🕵️' : 'Devam →';
  ctx.font = '900 11px "Nunito", sans-serif';
  const btnW = ctx.measureText(btnLabel).width + 22;
  const btnH = 25;
  const btnX = cardX + cardW - btnW - 14;
  const btnY = cardY + cardH - btnH - 10;

  ctx.fillStyle = isEmirhan ? '#16a34a' : '#2563eb';
  ctx.beginPath();
  ctx.roundRect(btnX, btnY, btnW, btnH, 12);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.fillText(btnLabel, btnX + btnW / 2, btnY + btnH / 2 + 0.5);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#64748b';
  ctx.font = '800 10.8px "Nunito", sans-serif';
  ctx.fillText(`${state.index + 1} / ${state.lines.length}`, btnX - 10, btnY + btnH / 2 + 0.5);
  ctx.restore();
}

// =========================================================
// 6. ZELDA KUDURMA BARI, ŞOK DALGASI, ŞİMŞEK & GİZLİLİK BANNER'I
// =========================================================

export function drawKudurmaBar(ctx, viewW, meter, time, top=80) {
  ctx.save();
  const barW = Math.min(220, viewW - 240);
  const barH = 14;
  const bx = (viewW - barW) / 2;
  const by = top+14;
  const pct = Math.max(0, Math.min(1, meter / 100));
  const shake = pct > 0.65 ? Math.sin(time * 36) * 1.8 : 0;

  ctx.translate(shake, 0);

  ctx.fillStyle = 'rgba(18, 22, 42, 0.86)';
  ctx.strokeStyle = pct > 0.65 ? '#fb7185' : 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(bx - 34, by - 14, barW + 46, 36, 18);
  ctx.fill();
  ctx.stroke();

  drawCharacterHead(ctx, 'zelda', pct >= 0.5 ? 'saskin' : 'normal', bx - 14, by + 4, 14, 1, {
    showDecor: false,
    framed: true,
    noShadow: true,
  });

  ctx.fillStyle = '#fff5f7';
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚡ ZELDA KUDURMA BARI', bx + 6, by - 5);
  if(pct>.25)ctx.fillText(pct>.75?'!!!':'!',bx+barW-20,by-5);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.beginPath();
  ctx.roundRect(bx + 6, by + 3, barW - 4, barH - 4, 5);
  ctx.fill();

  const fillW = Math.max(0, (barW - 4) * pct);
  if (fillW > 2) {
    const grad = ctx.createLinearGradient(bx + 6, 0, bx + 6 + barW, 0);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(0.5, '#fbbf24');
    grad.addColorStop(1, '#ef4444');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(bx + 6, by + 3, fillW, barH - 4, 5);
    ctx.fill();
  }
  ctx.restore();
}

export function drawRepelWaveEffect(ctx, wave) {
  if (!wave || wave.timer <= 0) return;
  const p = 1 - wave.timer / wave.duration;
  const r = 24 + p * 125;
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - p);
  ctx.strokeStyle = '#ff4d6d';
  ctx.lineWidth = 5 * (1 - p * 0.6);
  ctx.beginPath();
  ctx.arc(wave.x, wave.y, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(wave.x, wave.y, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();
  if(!wave.hearts){ctx.restore();return;}
  ctx.fillStyle='#ff76a3';
  ctx.font='900 20px sans-serif';
  ctx.textAlign='center';
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5+p*.34;
    ctx.fillText('♥',wave.x+Math.cos(a)*r,wave.y+Math.sin(a)*r);
  }
  ctx.restore();
}

export function drawZeldaLightningStrike(ctx, strike) {
  if (!strike || strike.timer <= 0) return;
  const alpha = Math.max(0, Math.min(1, strike.timer / strike.duration));
  ctx.save();
  ctx.globalAlpha = alpha;

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(strike.x - 14, 0);
  ctx.lineTo(strike.x + 18, strike.y * 0.35);
  ctx.lineTo(strike.x - 16, strike.y * 0.65);
  ctx.lineTo(strike.x + 6, strike.y);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

export function drawStealthBanner(ctx, viewW, phase, time, top=80) {
  ctx.save();
  const isSleep = phase === 'sleeping';
  const isWarn = phase === 'warning';
  const label = isSleep
    ? '💤 Emirhan Uyuyor — Parmak Ucunda İlerle'
    : isWarn
      ? '⚠️ Kıpırdanıyor... DUR!'
      : '👀 Bakıyor! SAKIN KIMILDAMA!';
  const stroke = isSleep ? '#60a5fa' : isWarn ? '#facc15' : '#fb7185';
  const textCol = isSleep ? '#dbeafe' : isWarn ? '#fef08a' : '#fecdd3';

  ctx.font = '900 12px "Nunito", sans-serif';
  const pw = ctx.measureText(label).width + 28;
  const ph = 30;
  const bx = (viewW - pw) / 2;
  const by = top;
  const pulse = !isSleep ? Math.sin(time * 20) * 1.5 : 0;

  ctx.fillStyle = 'rgba(13, 18, 38, 0.9)';
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(bx + pulse, by, pw, ph, 15);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textCol;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + pw / 2 + pulse, by + ph / 2 + 0.5);
  ctx.restore();
}

// =========================================================
// 7. 3 ÖZEL ANI OBJESİ YEDEK ÇİZİMLERİ (objeler/ yoksa devreye girer)
// =========================================================

export function drawDjMikserFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(-16, -10, 32, 20, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(-8, 0, 5.5, 0, Math.PI * 2);
  ctx.arc(8, 0, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = Math.sin(time * 8) > 0 ? '#fb7185' : '#4ade80';
  ctx.fillRect(-1.5, -6, 3, 12);
  ctx.restore();
}

export function drawAjanTelefonFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 3) * 0.08);
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(-10, -16, 20, 32, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(-7.5, -12, 15, 22);
  ctx.fillStyle = '#fde047';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🔒', 0, -1);
  ctx.restore();
}

export function drawAhsapSalincakFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 2.5) * 0.1);
  ctx.strokeStyle = '#d6b27c';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-9, -15);
  ctx.lineTo(-9, 8);
  ctx.moveTo(9, -15);
  ctx.lineTo(9, 8);
  ctx.stroke();

  ctx.fillStyle = '#a4643a';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-14, 6, 28, 7, 3);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
