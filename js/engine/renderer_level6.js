import { drawCharacterHead, getStoryObjectImage } from '../assets.js';
import { drawGoldStarfishNecklace } from './player.js';
import { drawDuyguHeadPortrait, drawSalihHeadPortrait } from './okey_minigame.js';

// 6. Bölüm (v2 — "Düzce'ye Dönüş & 6. Ay" — Eylül–Ekim 2026) Sinematik Çizim Motoru:
// - 1. Etap: 22:30 Yıldızlı KYK Kız Yurdu Gecesi -> Altın Sonbahar Sabahı Düzce Kampüsü (cam cepheli fakülteler,
//            Merkezi Derslikler, çınar ağaçları, taş yemekhane merdivenleri, çeşitli 1. sınıflar, örgü sahnesi)
// - 2. Etap: Tuğla + ahşap lambri duvarlı, Edison ampul avizeli, kahve barlı, kara tahta menülü dolu Beçi Kafesi
//            + 4 kişilik 101 Okey masası (Zelda, Enes, Salih `salih_kafa.png`, Duygu `duygu_kafa.png`)
// - 3. Etap: 15 Ekim Sağanak Düzce Caddesi (dükkan tenteleri, yağmur haleli sarı lambalar, asfalt yansımaları,
//            yükseltilmiş taş/tente/bank platformları, telli ters şemsiyeler + rüzgar çizgileri, modern durak)
// - 4. Etap: 21 Ekim YAĞMURSUZ Berrak Yıldızlı Gece yürüyüşü & sıcacık WAFFLE KITCHEN iç mekanı
// - 3 özel anı objesi (okey_istakasi, yesil_ani_karti, kasimpati_buketi) yedek çizimleri

// =========================================================
// 1. PARALLAX ARKA PLANLAR & SÜZÜLEN SONBAHAR YAPRAKLARI
// =========================================================

export function drawAutumnCampusParallax(ctx, viewW, viewH, camX, time, alpha = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Katman 1: Uzak sonbahar Düzce orman tepeleri (parallax 0.11)
  ctx.fillStyle = '#7b5954';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wx = x + camX * 0.11;
    const y = viewH - 182 - Math.sin(wx * 0.0032) * 32 - Math.cos(wx * 0.007) * 14;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Katman 2: Orta sonbahar çam/meşe ormanı sırtı (parallax 0.18)
  ctx.fillStyle = '#9a5833';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 22; x += 22) {
    const wx = x + camX * 0.18;
    const y = viewH - 134 - Math.sin(wx * 0.0052 + 1.2) * 20 - Math.cos(wx * 0.014) * 7;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Katman 3: Modern cam cepheli Düzce Üniversitesi fakülteleri & çınar ağaçları (parallax 0.27)
  const span = 440;
  const baseSeed = Math.floor((camX * 0.27) / span);
  const baseY = viewH - 84;
  const labels = ['MERKEZİ DERSLİKLER', 'MÜHENDİSLİK FAK.', 'KAMPÜS KÜTÜPHANE'];

  for (let i = -1; i <= Math.ceil(viewW / span) + 1; i++) {
    const seed = baseSeed + i;
    const bx = seed * span - camX * 0.27;
    if (bx < -240 || bx > viewW + 240) continue;

    const variant = Math.abs(seed) % 3;
    const bw = variant === 0 ? 186 : variant === 1 ? 156 : 168;
    const bh = variant === 0 ? 112 : variant === 1 ? 132 : 98;
    const topY = baseY - bh;

    // Modern betonarme + sıcak taş cepheli fakülte bloğu
    const facGrad = ctx.createLinearGradient(bx, topY, bx, baseY);
    facGrad.addColorStop(0, variant === 1 ? '#e2e8f0' : '#efe3d4');
    facGrad.addColorStop(1, variant === 1 ? '#cbd5e1' : '#d6c1ab');
    ctx.fillStyle = facGrad;
    ctx.strokeStyle = '#7c6252';
    ctx.lineWidth = 1.4;
    ctx.fillRect(bx, topY, bw, bh);
    ctx.strokeRect(bx, topY, bw, bh);

    // Modern düz çatı parapeti & renkli vurgu şeridi
    ctx.fillStyle = variant === 0 ? '#1e3a8a' : variant === 1 ? '#9a3412' : '#334155';
    ctx.fillRect(bx - 3, topY - 7, bw + 6, 9);

    // Yatay & dikey cam giydirme cephe şeritleri (güneş yansımalı)
    const cols = Math.floor((bw - 24) / 26);
    const rows = Math.floor((bh - 34) / 26);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = bx + 13 + c * 26;
        const wy = topY + 18 + r * 26;
        const winGrad = ctx.createLinearGradient(wx, wy, wx + 18, wy + 18);
        winGrad.addColorStop(0, '#60a5fa');
        winGrad.addColorStop(0.55, '#93c5fd');
        winGrad.addColorStop(1, '#fef08a');
        ctx.fillStyle = winGrad;
        ctx.fillRect(wx, wy, 19, 18);
        ctx.strokeStyle = 'rgba(30, 41, 59, 0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(wx, wy, 19, 18);
      }
    }

    // Modern cam giriş saçağı & kolonlar
    const doorX = bx + bw / 2 - 24;
    ctx.fillStyle = '#334155';
    ctx.fillRect(doorX - 8, baseY - 30, 64, 5);
    ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
    ctx.fillRect(doorX, baseY - 25, 48, 25);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(doorX, baseY - 25, 48, 25);

    // Fakülte tabelası
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.beginPath();
    ctx.roundRect(bx + bw / 2 - 58, topY + 2, 116, 13, 4);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.font = '800 7.4px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[variant], bx + bw / 2, topY + 8.8);

    // Fakülte yanında iri altın-kızıl sonbahar çınar ağaçları
    const treeX = bx + bw + 56;
    ctx.fillStyle = '#5c3a24';
    ctx.fillRect(treeX - 5, baseY - 52, 10, 56);
    const pal = variant === 0
      ? ['#9a3412', '#ea580c', '#fbbf24']
      : variant === 1
        ? ['#7f1d1d', '#dc2626', '#fb923c']
        : ['#92400e', '#d97706', '#fde047'];
    ctx.fillStyle = pal[0];
    ctx.beginPath();
    ctx.arc(treeX - 20, baseY - 52, 24, 0, Math.PI * 2);
    ctx.arc(treeX + 20, baseY - 50, 23, 0, Math.PI * 2);
    ctx.arc(treeX, baseY - 72, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal[1];
    ctx.beginPath();
    ctx.arc(treeX - 9, baseY - 66, 20, 0, Math.PI * 2);
    ctx.arc(treeX + 12, baseY - 60, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal[2];
    ctx.beginPath();
    ctx.arc(treeX - 2, baseY - 76, 14, 0, Math.PI * 2);
    ctx.fill();

    // Yanında ikinci küçük ağaç kümesi
    const t2x = treeX + 74;
    ctx.fillStyle = '#4a2e1b';
    ctx.fillRect(t2x - 3.5, baseY - 36, 7, 40);
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.arc(t2x, baseY - 48, 21, 0, Math.PI * 2);
    ctx.arc(t2x - 13, baseY - 40, 15, 0, Math.PI * 2);
    ctx.arc(t2x + 13, baseY - 40, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawRainyDuzceParallax(ctx, viewW, viewH, camX, time, alpha = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Katman 1: Katmanlı koyu sağanak yağmur bulutları
  for (let i = 0; i < 7; i++) {
    const cx = ((i * 195 + 30) - camX * 0.08 - time * 8) % (viewW + 220);
    const px = cx < -110 ? cx + viewW + 220 : cx;
    const py = 32 + (i % 3) * 20;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(15, 23, 42, 0.78)' : 'rgba(30, 41, 59, 0.72)';
    ctx.beginPath();
    ctx.arc(px, py, 36, 0, Math.PI * 2);
    ctx.arc(px + 32, py - 8, 44, 0, Math.PI * 2);
    ctx.arc(px + 70, py + 2, 34, 0, Math.PI * 2);
    ctx.fill();
  }

  // Katman 2: Uzak puslu Düzce apartman silüetleri (parallax 0.16)
  const farSpan = 160;
  const farBase = Math.floor((camX * 0.16) / farSpan);
  const farY = viewH - 82;
  for (let i = -1; i <= Math.ceil(viewW / farSpan) + 1; i++) {
    const seed = farBase + i;
    const fx = seed * farSpan - camX * 0.16;
    const fw = 92 + (Math.abs(seed * 7) % 3) * 18;
    const fh = 122 + (Math.abs(seed * 11) % 4) * 24;
    ctx.fillStyle = '#182234';
    ctx.fillRect(fx, farY - fh, fw, fh);
  }

  // Katman 3: Farklı yüksekliklerde ışıklı dükkanlı Düzce caddesi (parallax 0.30)
  const span = 275;
  const baseSeed = Math.floor((camX * 0.30) / span);
  const baseY = viewH - 80;
  const shops = [
    { name: 'PASTANE', awningA: '#b91c1c', awningB: '#fef2f2', wall: '#283548', glow: 'rgba(254, 215, 130, 0.62)' },
    { name: 'KİTAPÇI', awningA: '#0f766e', awningB: '#ecfeff', wall: '#233042', glow: 'rgba(186, 230, 253, 0.48)' },
    { name: 'KAHVECİ', awningA: '#9a3412', awningB: '#fff7ed', wall: '#2c374b', glow: 'rgba(253, 186, 116, 0.62)' },
  ];

  for (let i = -1; i <= Math.ceil(viewW / span) + 1; i++) {
    const seed = baseSeed + i;
    const ax = seed * span - camX * 0.30;
    if (ax < -200 || ax > viewW + 200) continue;

    const shop = shops[Math.abs(seed) % shops.length];
    const aw = 148 + (Math.abs(seed * 5) % 2) * 24;
    const ah = 124 + (Math.abs(seed * 13) % 3) * 26;
    const topY = baseY - ah;

    // Bina gövdesi & kat kornişleri
    ctx.fillStyle = shop.wall;
    ctx.strokeStyle = '#3b4c66';
    ctx.lineWidth = 1.4;
    ctx.fillRect(ax, topY, aw, ah + 10);
    ctx.strokeRect(ax, topY, aw, ah + 10);

    // Çatı kornişi
    ctx.fillStyle = '#172030';
    ctx.fillRect(ax - 4, topY - 6, aw + 8, 8);

    // Üst kat balkonlu / perdeli pencereler
    const upperRows = ah > 140 ? 2 : 1;
    for (let r = 0; r < upperRows; r++) {
      for (let c = 0; c < 3; c++) {
        const wx = ax + 16 + c * 42;
        const wy = topY + 14 + r * 30;
        const lit = (seed + r + c) % 2 === 0;
        ctx.fillStyle = lit ? 'rgba(253, 224, 138, 0.68)' : 'rgba(30, 41, 59, 0.88)';
        ctx.fillRect(wx, wy, 24, 20);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(wx, wy, 24, 20);
        // Balkon korkuluğu
        ctx.strokeStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(wx - 3, wy + 20);
        ctx.lineTo(wx + 27, wy + 20);
        ctx.stroke();
      }
    }

    // Zemin kat sıcak ışıklı dükkan vitrini
    const vitY = baseY - 44;
    ctx.fillStyle = shop.glow;
    ctx.fillRect(ax + 10, vitY, aw - 20, 44);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.strokeRect(ax + 10, vitY, aw - 20, 44);

    // Dükkan tabelası
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(ax + 24, vitY - 19, aw - 48, 13);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '900 8px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(shop.name, ax + aw / 2, vitY - 12.2);

    // Çizgili dükkan tentesi
    const stripes = 6;
    const sw = (aw - 12) / stripes;
    for (let s = 0; s < stripes; s++) {
      ctx.fillStyle = s % 2 === 0 ? shop.awningA : shop.awningB;
      ctx.fillRect(ax + 6 + s * sw, vitY - 6, sw + 0.5, 11);
      ctx.beginPath();
      ctx.arc(ax + 6 + s * sw + sw / 2, vitY + 5, sw / 2, 0, Math.PI);
      ctx.fill();
    }

    // Dükkan vitrininin kaldırıma düşen sıcak yansıması
    const refGrad = ctx.createLinearGradient(0, baseY, 0, baseY + 26);
    refGrad.addColorStop(0, shop.glow.replace('0.62', '0.26').replace('0.48', '0.2'));
    refGrad.addColorStop(1, 'rgba(255, 220, 140, 0)');
    ctx.fillStyle = refGrad;
    ctx.fillRect(ax + 12, baseY, aw - 24, 24);
  }

  ctx.restore();
}

export function drawClearAutumnNightParallax(ctx, viewW, viewH, camX, time, alpha = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Uzak dingin gece tepeleri
  ctx.fillStyle = '#121b38';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wx = x + camX * 0.12;
    const y = viewH - 148 - Math.sin(wx * 0.0036) * 24 - Math.cos(wx * 0.008) * 10;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Sıcak ışıklı dingin Düzce akşam evleri & kehribar sonbahar ağaçları (parallax 0.24)
  const span = 295;
  const baseSeed = Math.floor((camX * 0.24) / span);
  const baseY = viewH - 80;

  for (let i = -1; i <= Math.ceil(viewW / span) + 1; i++) {
    const seed = baseSeed + i;
    const x = seed * span - camX * 0.24;
    if (x < -160 || x > viewW + 160) continue;

    const bh = 74 + (Math.abs(seed * 7) % 3) * 18;
    const bw = 96;
    ctx.fillStyle = '#162040';
    ctx.strokeStyle = '#26345c';
    ctx.lineWidth = 1.2;
    ctx.fillRect(x, baseY - bh, bw, bh + 10);
    ctx.strokeRect(x, baseY - bh, bw, bh + 10);

    // Kiremit akşam çatısı
    ctx.fillStyle = '#243159';
    ctx.beginPath();
    ctx.moveTo(x - 7, baseY - bh);
    ctx.lineTo(x + bw / 2, baseY - bh - 20);
    ctx.lineTo(x + bw + 7, baseY - bh);
    ctx.closePath();
    ctx.fill();

    // Sıcak kehribar akşam pencereleri + pencere ışıltısı
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        if ((seed + r + c) % 3 === 1) continue;
        const wx = x + 14 + c * 26;
        const wy = baseY - bh + 14 + r * 26;
        ctx.fillStyle = 'rgba(254, 215, 130, 0.78)';
        ctx.fillRect(wx, wy, 15, 16);
      }
    }

    // Yanında ay ışığı vuran koyu sonbahar ağacı
    const tx = x + 142;
    ctx.fillStyle = '#261a16';
    ctx.fillRect(tx - 4, baseY - 42, 8, 46);
    ctx.fillStyle = '#5c2d18';
    ctx.beginPath();
    ctx.arc(tx, baseY - 56, 24, 0, Math.PI * 2);
    ctx.arc(tx - 16, baseY - 44, 18, 0, Math.PI * 2);
    ctx.arc(tx + 16, baseY - 44, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
    ctx.beginPath();
    ctx.arc(tx - 4, baseY - 62, 14, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawFloatingAutumnLeaves(ctx, viewW, viewH, camX, time, alpha = 0, windy = false) {
  if (alpha <= 0.03) return;
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);

  const count = windy ? 20 : 12;
  const colors = ['#f59e0b', '#ea580c', '#dc2626', '#fbbf24'];
  for (let i = 0; i < count; i++) {
    const speedX = windy ? -155 - (i % 4) * 28 : -16 - (i % 3) * 6;
    const speedY = windy ? 44 + (i % 3) * 14 : 18 + (i % 3) * 7;
    const rawX = (i * 97 + time * speedX - camX * 0.4) % (viewW + 60);
    const lx = rawX < -30 ? rawX + viewW + 60 : rawX;
    const ly = ((i * 67 + time * speedY) % (viewH - 70)) + 24;
    const sway = Math.sin(time * (windy ? 6 : 2.2) + i * 1.4) * (windy ? 10 : 14);
    const rot = time * (windy ? 5.2 : 1.7) + i;

    ctx.save();
    ctx.translate(lx + sway, ly);
    ctx.rotate(rot);
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.4, 2.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.55)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-5, 0);
    ctx.lineTo(5, 0);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

// =========================================================
// 2. ZEMİNLER & TEMALI PLATFORMLAR
// =========================================================

export function drawAutumnCampusWalk(ctx, p) {
  ctx.fillStyle = '#573d31';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  // Kampüs taş yürüyüş yolu parke blokları
  ctx.fillStyle = '#6f4e3e';
  for (let tx = p.x + 12; tx < p.x + p.w - 22; tx += 40) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 22, 30, 12, 3);
    ctx.fill();
  }
  ctx.fillStyle = '#4a3228';
  for (let tx = p.x + 28; tx < p.x + p.w - 22; tx += 44) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 42, 28, 12, 3);
    ctx.fill();
  }

  // Üst sıcak taş kaldırım bordürü & dökülmüş altın-turuncu yapraklar
  const topGrad = ctx.createLinearGradient(0, p.y, 0, p.y + 15);
  topGrad.addColorStop(0, '#d9b596');
  topGrad.addColorStop(1, '#b58763');
  ctx.fillStyle = topGrad;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [8, 8, 3, 3]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(67, 45, 34, 0.35)';
  ctx.lineWidth = 1.2;
  for (let bx = p.x + 32; bx < p.x + p.w - 8; bx += 32) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 15);
    ctx.stroke();
  }

  const leafCols = ['#f59e0b', '#ea580c', '#dc2626', '#fbbf24'];
  for (let lx = p.x + 16; lx < p.x + p.w - 16; lx += 30) {
    ctx.fillStyle = leafCols[((lx / 30) | 0) % leafCols.length];
    ctx.beginPath();
    ctx.ellipse(lx, p.y + 4, 4.6, 2.2, (lx % 60 === 16 ? 0.25 : -0.2), 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * 1. Etap — Gerçekçi Taş/Beton Yemekhane Merdivenleri (metal tırabzan + basamak çizgileri + yapraklar!)
 */
export function drawAutumnStairs(ctx, p) {
  ctx.save();
  // Paslanmaz çelik tırabzan (korkuluk)
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x + 8, p.y - 26);
  ctx.lineTo(p.x + p.w - 8, p.y - 26);
  ctx.stroke();

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(p.x + 12, p.y - 26);
  ctx.lineTo(p.x + 12, p.y);
  ctx.moveTo(p.x + p.w / 2, p.y - 26);
  ctx.lineTo(p.x + p.w / 2, p.y);
  ctx.moveTo(p.x + p.w - 12, p.y - 26);
  ctx.lineTo(p.x + p.w - 12, p.y);
  // Orta yatay emniyet çubuğu
  ctx.lineWidth = 1.5;
  ctx.moveTo(p.x + 12, p.y - 13);
  ctx.lineTo(p.x + p.w - 12, p.y - 13);
  ctx.stroke();

  // Taş/beton merdiven bloğu (372 zemine kadar uzanan dolgu + belirgin basamak çizgileri!)
  const fullH = Math.max(p.h, 372 - p.y);
  const bodyGrad = ctx.createLinearGradient(0, p.y, 0, p.y + fullH);
  bodyGrad.addColorStop(0, '#cbd5e1');
  bodyGrad.addColorStop(0.25, '#94a3b8');
  bodyGrad.addColorStop(1, '#64748b');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, fullH, [5, 5, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Gerçekçi basamak çizgileri ve gölgeleri
  const stepH = 12;
  for (let sy = p.y; sy < p.y + fullH - 4; sy += stepH) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.fillRect(p.x + 2, sy + 1, p.w - 4, 3);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.24)';
    ctx.fillRect(p.x + 2, sy + stepH - 2, p.w - 4, 2);
  }

  // Basamak kenarlarına dökülmüş sonbahar yaprakları
  const lCols = ['#f59e0b', '#ea580c', '#dc2626'];
  for (let i = 0; i < 6; i++) {
    const lx = p.x + 12 + i * ((p.w - 24) / 5);
    const ly = p.y + 3 + (i % 2) * 12;
    if (ly < p.y + fullH - 4) {
      ctx.fillStyle = lCols[i % lCols.length];
      ctx.beginPath();
      ctx.ellipse(lx, ly, 4.8, 2.2, (i % 2 === 0 ? 0.3 : -0.25), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawAutumnPergola(ctx, p) {
  ctx.fillStyle = '#7c4a2d';
  ctx.strokeStyle = '#432412';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  // Pergola ahşap kiriş çizgileri
  ctx.fillStyle = '#9a603d';
  for (let kx = p.x + 10; kx < p.x + p.w - 10; kx += 20) {
    ctx.fillRect(kx, p.y + 2, 10, 5);
  }

  // Üstte sarkan turuncu-altın sarmaşık yaprakları
  for (let lx = p.x + 10; lx < p.x + p.w - 8; lx += 16) {
    ctx.fillStyle = lx % 32 === 10 ? '#f59e0b' : '#ea580c';
    ctx.beginPath();
    ctx.arc(lx, p.y + p.h - 1, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBeciCafeFloor(ctx, p) {
  ctx.fillStyle = '#382217';
  ctx.fillRect(p.x, p.y, p.w, p.h);

  const grad = ctx.createLinearGradient(0, p.y, 0, p.y + 18);
  grad.addColorStop(0, '#a87049');
  grad.addColorStop(1, '#6e452b');
  ctx.fillStyle = grad;
  ctx.fillRect(p.x, p.y, p.w, 18);

  ctx.strokeStyle = '#432818';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 36; bx < p.x + p.w; bx += 36) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y);
    ctx.lineTo(bx, p.y + 18);
    ctx.stroke();
  }
}

export function drawWetBoulevard(ctx, p, time = 0) {
  // Islak koyu Düzce caddesi asfaltı
  const asfGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  asfGrad.addColorStop(0, '#1e293b');
  asfGrad.addColorStop(0.4, '#162030');
  asfGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = asfGrad;
  ctx.fillRect(p.x, p.y, p.w, p.h);

  // Kırmızı-beyaz / gri-beyaz ıslak kaldırım bordür taşları
  const segW = 34;
  for (let sx = p.x; sx < p.x + p.w; sx += segW) {
    const w = Math.min(segW, p.x + p.w - sx);
    ctx.fillStyle = ((sx / segW) | 0) % 2 === 0 ? '#cbd5e1' : '#64748b';
    ctx.fillRect(sx, p.y, w, 13);
  }

  // Islak bordür parıltısı
  const shimmer = 0.28 + 0.1 * Math.sin(time * 4.5);
  ctx.fillStyle = `rgba(186, 230, 253, ${shimmer.toFixed(2)})`;
  ctx.fillRect(p.x + 4, p.y + 1.5, Math.max(8, p.w - 8), 2.8);

  // Islak asfaltta aşağı uzanan sıcak sarı sokak lambası & mağaza yansımaları!
  for (let rx = p.x + 65; rx < p.x + p.w - 60; rx += 145) {
    const wave = Math.sin(time * 4 + rx * 0.05) * 4;
    const refG = ctx.createLinearGradient(0, p.y + 14, 0, p.y + 66);
    refG.addColorStop(0, 'rgba(253, 224, 138, 0.26)');
    refG.addColorStop(1, 'rgba(253, 224, 138, 0)');
    ctx.fillStyle = refG;
    ctx.beginPath();
    ctx.ellipse(rx + wave * 0.4, p.y + 28, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * 1. & 3. Etap — Çizgili Yaylı Dükkan/Kampüs Tentesi Platformu (zıplama oku + yaylanma animasyonu!)
 */
export function drawShopAwningPlatform(ctx, p, time = 0) {
  ctx.save();
  const dy = p.bounceOffset || 0;
  ctx.translate(0, dy);

  // Koyu demir destek kolları
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(p.x + 12, p.y + p.h);
  ctx.lineTo(p.x + 12, p.y + p.h + 18);
  ctx.moveTo(p.x + p.w - 12, p.y + p.h);
  ctx.lineTo(p.x + p.w - 12, p.y + p.h + 18);
  ctx.stroke();

  // Çizgili bordo-krem (veya kampüs için lacivert-krem) tente
  const stripes = 6;
  const sw = p.w / stripes;
  const stripeMain = p.label ? '#1d4ed8' : '#dc2626';
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeMain : '#fef2f2';
    ctx.fillRect(p.x + i * sw, p.y, sw + 0.5, p.h - 4);
    ctx.beginPath();
    ctx.arc(p.x + i * sw + sw / 2, p.y + p.h - 4, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.strokeStyle = p.label ? '#1e3a8a' : '#7f1d1d';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(p.x, p.y, p.w, p.h - 4);

  // Yaylı zıplama tentesi ise üstte neşeli zıplayan altın ok ▲ göstergesi!
  if (p.bouncy) {
    const arrowBob = Math.sin(time * 6) * 3.2;
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2.4;
    ctx.font = '900 13px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeText('▲', p.x + p.w / 2, p.y - 8 + arrowBob);
    ctx.fillText('▲', p.x + p.w / 2, p.y - 8 + arrowBob);
  }

  // Üstten seken yağmur damlası parıltıları (3. etap)
  if (!p.label) {
    for (let s = 0; s < 3; s++) {
      const cyc = (time * 3 + s * 0.37) % 1;
      if (cyc < 0.35) {
        const sx = p.x + 16 + s * 32;
        ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - cyc / 0.35).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sx, p.y, 2 + cyc * 14, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

/**
 * 1. Etap Üst Yol — Yüksek Sonbahar Çınar Dalı Platformu!
 */
export function drawAutumnBranchPlatform(ctx, p, time = 0) {
  ctx.save();
  // Kalın kıvrımlı çınar dalı gövdesi
  ctx.fillStyle = '#5c3a24';
  ctx.strokeStyle = '#3b2214';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h - 2, 8);
  ctx.fill();
  ctx.stroke();

  // Kabuk dokusu çizgisi
  ctx.fillStyle = '#7c4d30';
  ctx.fillRect(p.x + 10, p.y + 3, p.w - 20, 4);

  // Dal uçlarında & altında sallanan altın-turuncu-kızıl yaprak kümeleri!
  const sway = Math.sin(time * 2.6 + p.x * 0.02) * 2.2;
  const clusters = [
    [p.x + 12, p.y + 10, '#ea580c', 12],
    [p.x + p.w * 0.35, p.y + 14, '#f59e0b', 10],
    [p.x + p.w * 0.68, p.y + 13, '#dc2626', 11],
    [p.x + p.w - 12, p.y + 10, '#fbbf24', 12],
  ];
  for (const [cx, cy, col, r] of clusters) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx + sway * 0.4, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * 1. Etap Üst Yol — Modern Fakülte Bina Saçağı Platformu!
 */
export function drawFacultyLedgePlatform(ctx, p) {
  ctx.save();
  // Çelik konsol destekler
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(p.x + 16, p.y + p.h);
  ctx.lineTo(p.x + 26, p.y + p.h + 14);
  ctx.moveTo(p.x + p.w - 16, p.y + p.h);
  ctx.lineTo(p.x + p.w - 26, p.y + p.h + 14);
  ctx.stroke();

  // Betonarme + mavi cam fakülte saçağı
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(p.x + 3, p.y + p.h - 6, p.w - 6, 4);

  if (p.label) {
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 8.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.label, p.x + p.w / 2, p.y + 7);
  }
  ctx.restore();
}

/**
 * 3. Etap Üst Yol — 2. Kat Demir Korkuluklu Düzce Balkonu (ıslakken hafif esner!)
 */
export function drawRainyBalconyPlatform(ctx, p, time = 0) {
  ctx.save();
  const dy = p.bounceOffset || 0;
  ctx.translate(0, dy);

  // Arka demir balkon korkulukları
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(p.x + 6, p.y - 22, p.w - 12, 22);
  ctx.lineWidth = 1.4;
  for (let rx = p.x + 18; rx < p.x + p.w - 10; rx += 16) {
    ctx.beginPath();
    ctx.moveTo(rx, p.y - 22);
    ctx.lineTo(rx, p.y);
    ctx.stroke();
  }

  // Minik kırmızı balkon saksısı
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(p.x + p.w - 34, p.y - 10, 20, 10);
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.arc(p.x + p.w - 28, p.y - 12, 4, 0, Math.PI * 2);
  ctx.arc(p.x + p.w - 20, p.y - 12, 4, 0, Math.PI * 2);
  ctx.fill();

  // Beton balkon tabanı + yağmur ıslaklık şeridi
  ctx.fillStyle = '#64748b';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(224, 242, 254, 0.45)';
  ctx.fillRect(p.x + 4, p.y + 1.5, p.w - 8, 2.5);
  ctx.restore();
}

/**
 * 3. Etap Üst Yol — Işıklı Dükkan Tabelası Platformu (basınca hafifçe esner!)
 */
export function drawNeonSignPlatform(ctx, p, time = 0) {
  ctx.save();
  const dy = p.bounceOffset || 0;
  ctx.translate(0, dy);

  const glow = 0.84 + 0.16 * Math.sin(time * 5 + p.x);
  ctx.fillStyle = `rgba(253, 224, 71, ${(0.22 * glow).toFixed(2)})`;
  ctx.beginPath();
  ctx.roundRect(p.x - 4, p.y - 3, p.w + 8, p.h + 10, 8);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = p.label === 'KİTAPÇI' ? '#38bdf8' : '#fbbf24';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h + 4, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = p.label === 'KİTAPÇI' ? '#e0f2fe' : '#fef08a';
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(p.label || 'DÜZCE', p.x + p.w / 2, p.y + (p.h + 4) / 2);
  ctx.restore();
}

/**
 * 4. Etap — Kavisli Park Köprüsü Yürüyüş Basamağı (köprü mimarisiyle bütünleşik ahşap döşeme!)
 */
export function drawBridgeStepPlatform(ctx, p) {
  ctx.save();
  ctx.fillStyle = '#7c4524';
  ctx.strokeStyle = '#432412';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 10, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(254, 240, 138, 0.36)';
  ctx.fillRect(p.x + 4, p.y + 1.5, p.w - 8, 2.2);
  ctx.restore();
}

/**
 * 3. Etap — Yükseltilmiş Kuru Ahşap Sokak Bankı & Taş Kaide Platformu!
 */
export function drawStreetBenchPlatform(ctx, p, time = 0) {
  ctx.save();
  // Alt taş kaldırım kaidesi
  ctx.fillStyle = '#475569';
  ctx.fillRect(p.x + 12, p.y + p.h - 2, 10, 54);
  ctx.fillRect(p.x + p.w - 22, p.y + p.h - 2, 10, 54);

  // Ahşap bank oturma tahtaları
  ctx.fillStyle = '#8b5a3c';
  ctx.strokeStyle = '#432412';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#b07852';
  ctx.fillRect(p.x + 4, p.y + 3, p.w - 8, 5);
  ctx.fillStyle = 'rgba(224, 242, 254, 0.35)';
  ctx.fillRect(p.x + 6, p.y + 1, p.w - 12, 2);

  // Üstte minik yağmur sekmesi
  const cyc = (time * 2.8 + 0.2) % 1;
  if (cyc < 0.35) {
    ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - cyc / 0.35).toFixed(2)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(p.x + p.w * 0.55, p.y, 2 + cyc * 14, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawDryCurbStone(ctx, p) {
  ctx.fillStyle = '#94a3b8';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(p.x + 5, p.y + 2, p.w - 10, 4);
}

/**
 * 3. Etap — Modern Çelik & Füme Camlı Otobüs Durağı Çatısı (neon mavi kapsül yerine!)
 */
export function drawBusStopRoofPlatform(ctx, p, time = 0) {
  ctx.save();
  // Koyu antrasit çelik çerçeve
  ctx.fillStyle = '#1e293b';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [6, 6, 3, 3]);
  ctx.fill();
  ctx.stroke();

  // Üst füme cam & yağmur yansıma şeridi
  ctx.fillStyle = '#334155';
  ctx.fillRect(p.x + 6, p.y + 3, p.w - 12, 6);
  ctx.fillStyle = 'rgba(224, 242, 254, 0.45)';
  ctx.fillRect(p.x + 10, p.y + 2, p.w - 20, 2.2);
  // Alt sıcak LED durak şeridi
  ctx.fillStyle = 'rgba(253, 224, 138, 0.65)';
  ctx.fillRect(p.x + 14, p.y + p.h - 4, p.w - 28, 2.5);

  // Çatı üstünde seken yağmur damlaları
  for (let s = 0; s < 3; s++) {
    const cyc = (time * 3.2 + s * 0.41) % 1;
    if (cyc < 0.32) {
      const sx = p.x + 24 + s * 48;
      ctx.strokeStyle = `rgba(224, 242, 254, ${(1 - cyc / 0.32).toFixed(2)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(sx, p.y, 2 + cyc * 14, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawWaffleEveningWalk(ctx, p) {
  // 21 Ekim YAĞMURSUZ, kuru, sıcak kehribar ışıklı sonbahar akşamı kaldırımı
  ctx.fillStyle = '#382824';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#4e3832';
  for (let tx = p.x + 12; tx < p.x + p.w - 22; tx += 38) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 22, 28, 13, 3);
    ctx.fill();
  }

  const topG = ctx.createLinearGradient(0, p.y, 0, p.y + 15);
  topG.addColorStop(0, '#c0906c');
  topG.addColorStop(1, '#8c6246');
  ctx.fillStyle = topG;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [8, 8, 3, 3]);
  ctx.fill();

  ctx.fillStyle = 'rgba(254, 240, 138, 0.34)';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 2.8);

  // Kuru kaldırım üstünde birkaç altın yaprak
  for (let lx = p.x + 24; lx < p.x + p.w - 24; lx += 72) {
    ctx.fillStyle = lx % 144 === 24 ? '#f59e0b' : '#ea580c';
    ctx.beginPath();
    ctx.ellipse(lx, p.y + 5, 4.2, 2, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
}

// =========================================================
// 3. SÜSLER & SAHNE MEKANLARI (KYK YURDU, BEÇİ KAFESİ, DURAK, WAFFLE KITCHEN)
// =========================================================

export function drawAutumnSign(ctx, x, y, lines, tall = false) {
  ctx.save();
  const postH = tall ? 94 : 70;
  ctx.fillStyle = '#5c3a24';
  ctx.fillRect(x - 3.5, y - postH, 7, postH);

  ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
  let maxW = 114;
  for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width + 24);
  const bh = lines.length * 15 + 14;
  const bx = x - maxW / 2;
  const by = y - postH - bh + 12;

  ctx.fillStyle = '#fff9ee';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, maxW, bh, 9);
  ctx.fill();
  ctx.stroke();

  // Minik köşe çivileri
  ctx.fillStyle = '#92400e';
  ctx.beginPath();
  ctx.arc(bx + 7, by + 7, 1.8, 0, Math.PI * 2);
  ctx.arc(bx + maxW - 7, by + 7, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#431407';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => ctx.fillText(line, x, by + 14 + i * 15));
  ctx.restore();
}

export function drawAutumnBench(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x - 24, y - 16, 4.5, 16);
  ctx.fillRect(x + 20, y - 16, 4.5, 16);
  ctx.fillStyle = '#8b5a3c';
  ctx.strokeStyle = '#432412';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 28, 60, 7, 2);
  ctx.roundRect(x - 32, y - 18, 64, 6, 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawAutumnTree(ctx, x, y, variant = 'gold') {
  ctx.save();
  ctx.fillStyle = '#5c3a24';
  ctx.beginPath();
  ctx.moveTo(x - 8, y);
  ctx.lineTo(x - 5.5, y - 78);
  ctx.lineTo(x + 5.5, y - 78);
  ctx.lineTo(x + 9, y);
  ctx.closePath();
  ctx.fill();

  const pal =
    variant === 'red'
      ? ['#991b1b', '#dc2626', '#fb923c']
      : variant === 'orange'
        ? ['#9a3412', '#ea580c', '#fbbf24']
        : ['#b45309', '#f59e0b', '#fde047'];

  ctx.fillStyle = pal[0];
  ctx.beginPath();
  ctx.arc(x - 22, y - 74, 24, 0, Math.PI * 2);
  ctx.arc(x + 22, y - 72, 23, 0, Math.PI * 2);
  ctx.arc(x, y - 98, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = pal[1];
  ctx.beginPath();
  ctx.arc(x - 11, y - 88, 20, 0, Math.PI * 2);
  ctx.arc(x + 13, y - 82, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = pal[2];
  ctx.beginPath();
  ctx.arc(x - 3, y - 102, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 3. Etap — Sıcak Sarı Sokak Lambası + Yağmur Halesi + Islak Asfalt Yansıması!
 */
export function drawRainStreetLamp(ctx, x, y, time) {
  ctx.save();
  ctx.fillStyle = '#293548';
  ctx.fillRect(x - 3.2, y - 118, 6.4, 118);
  ctx.fillRect(x - 8, y - 8, 16, 8);
  ctx.fillRect(x - 3, y - 118, 24, 5);

  const lx = x + 18;
  const ly = y - 112;
  const pulse = 0.88 + 0.12 * Math.sin(time * 4 + x);

  // Sıcak sarı yağmur halesi + aşağı ışık konisi
  const cone = ctx.createRadialGradient(lx, ly + 8, 4, lx, ly + 22, 92);
  cone.addColorStop(0, `rgba(254, 240, 138, ${(0.52 * pulse).toFixed(2)})`);
  cone.addColorStop(0.45, `rgba(251, 191, 36, ${(0.18 * pulse).toFixed(2)})`);
  cone.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = cone;
  ctx.beginPath();
  ctx.arc(lx, ly + 12, 92, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fef9c3';
  ctx.fillRect(lx - 7, ly - 3, 14, 5);

  // Islak asfaltta aşağı uzanan lamba yansıma şeridi
  const refGrad = ctx.createLinearGradient(0, y, 0, y + 36);
  refGrad.addColorStop(0, `rgba(253, 224, 138, ${(0.36 * pulse).toFixed(2)})`);
  refGrad.addColorStop(1, 'rgba(253, 224, 138, 0)');
  ctx.fillStyle = refGrad;
  ctx.beginPath();
  ctx.ellipse(lx, y + 12, 24, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawWarmAutumnLamp(ctx, x, y, time) {
  ctx.save();
  ctx.fillStyle = '#292524';
  ctx.fillRect(x - 3, y - 102, 6, 102);
  ctx.fillRect(x - 7, y - 7, 14, 7);
  const ly = y - 106;
  const pulse = 0.9 + 0.1 * Math.sin(time * 3 + x);

  // Turuncu-kehribar huzurlu sokak lambası halesi + kaldırım ışığı
  const glow = ctx.createRadialGradient(x, ly, 4, x, ly + 16, 76);
  glow.addColorStop(0, `rgba(253, 186, 116, ${(0.56 * pulse).toFixed(2)})`);
  glow.addColorStop(0.5, `rgba(251, 146, 60, ${(0.22 * pulse).toFixed(2)})`);
  glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, ly + 10, 76, 0, Math.PI * 2);
  ctx.fill();

  // Kaldırıma dökülen sıcak turuncu ışık havuzu
  ctx.fillStyle = `rgba(253, 186, 116, ${(0.26 * pulse).toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 38, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffedd5';
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x - 8, ly - 10, 16, 20, 5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * 1. Etap Açılış — KYK Kız Yurdu Binası (22:30 Gecesi — pencereler ışıklı, sağ üst oda "ÇAT!" diye kararır!)
 */
export function drawKykGirlsDorm(ctx, x, y, time, dormLightOff = false) {
  ctx.save();
  const w = 186;
  const h = 222;
  const topY = y - h;

  // Gece tonlu sıcak taş yurt cephesi
  const wallG = ctx.createLinearGradient(0, topY, 0, y);
  wallG.addColorStop(0, '#c8b8a4');
  wallG.addColorStop(1, '#9e8a78');
  ctx.fillStyle = wallG;
  ctx.strokeStyle = '#5c4636';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [10, 10, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Çatı alınlığı
  ctx.fillStyle = '#7c2d1d';
  ctx.beginPath();
  ctx.moveTo(x - 9, topY + 6);
  ctx.lineTo(x + w / 2, topY - 22);
  ctx.lineTo(x + w + 9, topY + 6);
  ctx.closePath();
  ctx.fill();

  // KYK KIZ YURDU ışıklı tabelası
  ctx.fillStyle = '#172554';
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(x + 22, topY + 14, w - 44, 23, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10.2px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KYK KIZ YURDU • 22:30', x + w / 2, topY + 25.8);

  // Yurt pencereleri — sıcak gece ışığı; sağ üst oda (Zelda'nın odası) açılışta "ÇAT!" diye kararır!
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const wx = x + 22 + col * 50;
      const wy = topY + 48 + row * 41;
      const isZeldaRoom = row === 0 && col === 2;
      const lit = isZeldaRoom ? !dormLightOff : (row + col) % 2 === 0 || row === 2;

      if (lit) {
        // Sıcak pencere ışıltısı
        ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
        ctx.beginPath();
        ctx.arc(wx + 15, wy + 13, 24, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = lit ? '#fef08a' : '#0f172a';
      ctx.fillRect(wx, wy, 31, 27);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(wx, wy, 31, 27);
      // Pencere bölme çıtası
      ctx.beginPath();
      ctx.moveTo(wx + 15.5, wy);
      ctx.lineTo(wx + 15.5, wy + 27);
      ctx.stroke();

      if (isZeldaRoom && dormLightOff) {
        ctx.fillStyle = '#fca5a5';
        ctx.font = '900 9.5px "Nunito", sans-serif';
        ctx.fillText('ÇAT! 💡✕', wx + 15.5, wy - 7);
      }
    }
  }

  // Yurt aydınlatmalı giriş kapısı & sundurma
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + w / 2 - 30, y - 50, 60, 6);
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(x + w / 2 - 22, y - 44, 44, 44, [8, 8, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(x + w / 2 - 15, y - 36, 30, 28);
  ctx.restore();
}

/**
 * 2. Etap — Dolu, Sıcacık Beçi Kafesi İç Mekanı & 4 Kişilik Eşli 101 Okey Masası!
 * Tuğla/ahşap duvarlar, Edison ampul avizeler, kahve barı & fincan rafları, kara tahta menü,
 * geniş akşam pencereleri ve masada gerçek sticker kafalı Zelda, Enes, Salih & Duygu!
 */
export function drawBeciCafeInterior(ctx, x, y, w, time, zeldaSeated = false) {
  ctx.save();
  const h = 236;
  const topY = y - h;

  // 1. Sıcak tuğla üst duvar + alt ahşap lambri duvar panelleri
  const wallGrad = ctx.createLinearGradient(0, topY, 0, y);
  wallGrad.addColorStop(0, '#4a2b1c');
  wallGrad.addColorStop(0.55, '#5e3624');
  wallGrad.addColorStop(1, '#3d2215');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [14, 14, 0, 0]);
  ctx.fill();

  // İnce tuğla doku çizgileri (üst duvar)
  ctx.fillStyle = 'rgba(130, 68, 42, 0.34)';
  for (let row = 0; row < 6; row++) {
    const by = topY + 26 + row * 20;
    const shift = (row % 2) * 18;
    for (let bx = x + 12 + shift; bx < x + w - 34; bx += 36) {
      ctx.fillRect(bx, by, 28, 12);
    }
  }

  // Alt ahşap lambri panel & dikey çıtalar
  ctx.fillStyle = '#331d12';
  ctx.fillRect(x + 2, y - 76, w - 4, 76);
  ctx.fillStyle = '#854d27';
  ctx.fillRect(x + 2, y - 78, w - 4, 5);
  ctx.strokeStyle = 'rgba(20, 10, 5, 0.45)';
  ctx.lineWidth = 1.2;
  for (let lx = x + 22; lx < x + w - 12; lx += 22) {
    ctx.beginPath();
    ctx.moveTo(lx, y - 73);
    ctx.lineTo(lx, y);
    ctx.stroke();
  }

  // Dış ahşap çerçeve
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(x + 2, topY + 2, w - 4, h - 2, [14, 14, 0, 0]);
  ctx.stroke();

  // 2. İki Büyük Kafe Penceresi (dışarıda akşam gökyüzü, sıcak sokak lambası ışıkları & perdeler — garip turuncu daire yok!)
  for (const wx of [x + 28, x + w - 122]) {
    const wy = topY + 54;
    const winW = 94;
    const winH = 88;
    const skyG = ctx.createLinearGradient(0, wy, 0, wy + winH);
    skyG.addColorStop(0, '#0f172a');
    skyG.addColorStop(1, '#312e59');
    ctx.fillStyle = skyG;
    ctx.fillRect(wx, wy, winW, winH);

    // Dışarıda uzaktaki akşam sokak lambaları & bokeh
    for (let b = 0; b < 3; b++) {
      const bx = wx + 18 + b * 28;
      const by = wy + 60 - (b % 2) * 10;
      const glow = ctx.createRadialGradient(bx, by, 1, bx, by, 12);
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
      glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(bx, by, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Yıldızcıklar
    ctx.fillStyle = 'rgba(255, 250, 220, 0.8)';
    ctx.fillRect(wx + 16, wy + 14, 2, 2);
    ctx.fillRect(wx + 68, wy + 22, 2, 2);
    ctx.fillRect(wx + 44, wy + 10, 1.8, 1.8);

    // Ahşap pencere çıtaları & denizlik
    ctx.strokeStyle = '#9a6542';
    ctx.lineWidth = 3.2;
    ctx.strokeRect(wx, wy, winW, winH);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + winW / 2, wy);
    ctx.lineTo(wx + winW / 2, wy + winH);
    ctx.moveTo(wx, wy + winH * 0.52);
    ctx.lineTo(wx + winW, wy + winH * 0.52);
    ctx.stroke();

    // Pencere önü saksı bitkisi
    ctx.fillStyle = '#b45309';
    ctx.fillRect(wx + winW / 2 - 9, wy + winH - 12, 18, 12);
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.arc(wx + winW / 2 - 6, wy + winH - 16, 6, 0, Math.PI * 2);
    ctx.arc(wx + winW / 2 + 6, wy + winH - 16, 6, 0, Math.PI * 2);
    ctx.arc(wx + winW / 2, wy + winH - 21, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Sol-Orta Arka Kahve Barı, Espresso Makinesi & Fincan Rafları!
  const barX = x + 138;
  // Üst ahşap fincan rafı
  ctx.fillStyle = '#7c4a2d';
  ctx.fillRect(barX, topY + 78, 96, 5);
  for (let c = 0; c < 4; c++) {
    ctx.fillStyle = c % 2 === 0 ? '#fef3c7' : '#e0f2fe';
    ctx.fillRect(barX + 10 + c * 21, topY + 67, 11, 11);
  }
  // Alt kahve barı & espresso makinesi
  ctx.fillStyle = '#57321d';
  ctx.fillRect(barX, y - 56, 98, 56);
  ctx.fillStyle = '#9a6542';
  ctx.fillRect(barX - 3, y - 60, 104, 6);
  // Metal espresso makinesi & çay semaveri
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(barX + 10, y - 82, 30, 22);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(barX + 14, y - 78, 22, 9);
  ctx.fillStyle = '#d97706';
  ctx.fillRect(barX + 54, y - 84, 24, 24);
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(barX + 58, y - 89, 16, 5);

  // 4. Sağ-Orta El Yazısı Kara Tahta Menü (ÇAY • KAHVE • 101) & Saksı Bitkisi!
  const menuX = x + w - 234;
  const menuY = topY + 56;
  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#9a6542';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.roundRect(menuX, menuY, 96, 68, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('☕ MENÜ', menuX + 48, menuY + 14);
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(menuX + 16, menuY + 23);
  ctx.lineTo(menuX + 80, menuY + 23);
  ctx.stroke();
  ctx.fillStyle = '#e7e5e4';
  ctx.font = '800 8.5px "Nunito", sans-serif';
  ctx.fillText('ÇAY • KAHVE', menuX + 48, menuY + 36);
  ctx.fillStyle = '#fde047';
  ctx.fillText('🎲 101 OKEY', menuX + 48, menuY + 52);

  // Köşe büyük yeşil kafe salon bitkisi
  const plantX = menuX + 50;
  ctx.fillStyle = '#9a3412';
  ctx.beginPath();
  ctx.moveTo(plantX - 11, y - 22);
  ctx.lineTo(plantX + 11, y - 22);
  ctx.lineTo(plantX + 8, y);
  ctx.lineTo(plantX - 8, y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#16a34a';
  for (const [ox, oy] of [[-9, -30], [9, -30], [0, -37], [-5, -26], [6, -26]]) {
    ctx.beginPath();
    ctx.ellipse(plantX + ox, y + oy, 6, 10, ox * 0.05, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Tavandan Sarkan Edison Ampul Avizeler + Sıcak Işık Konileri!
  for (const lx of [x + 175, x + w / 2, x + w - 175]) {
    ctx.strokeStyle = '#1c1917';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx, topY + 2);
    ctx.lineTo(lx, topY + 38);
    ctx.stroke();

    const pulse = 0.88 + 0.12 * Math.sin(time * 3.1 + lx);
    // Aşağı yayılan sıcak ışık konisi
    const cone = ctx.createLinearGradient(lx, topY + 42, lx, y - 16);
    cone.addColorStop(0, `rgba(254, 240, 138, ${(0.34 * pulse).toFixed(2)})`);
    cone.addColorStop(0.6, `rgba(251, 191, 36, ${(0.12 * pulse).toFixed(2)})`);
    cone.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(lx - 14, topY + 42);
    ctx.lineTo(lx + 14, topY + 42);
    ctx.lineTo(lx + 72, y - 12);
    ctx.lineTo(lx - 72, y - 12);
    ctx.closePath();
    ctx.fill();

    // Siyah endüstriyel abajur + sıcak Edison ampulü
    ctx.fillStyle = '#1c1917';
    ctx.beginPath();
    ctx.arc(lx, topY + 40, 14, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.ellipse(lx, topY + 44, 4.5, 6.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Üst BEÇİ KAFESİ ahşap tabela
  ctx.fillStyle = '#24130a';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x + w / 2 - 104, topY + 11, 208, 25, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef3c7';
  ctx.font = '900 11.8px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('☕ BEÇİ KAFESİ • 101 OKEY', x + w / 2, topY + 24);

  // 6. --- 4 KİŞİLİK GERÇEKÇİ 101 OKEY MASASI (x + 330) ---
  const tx = x + 330;

  // Ahşap sandalye sırtlıkları
  ctx.fillStyle = '#6e3f24';
  ctx.strokeStyle = '#3b2010';
  ctx.lineWidth = 1.6;
  for (const cx of [tx - 32, tx + 32]) {
    ctx.beginPath();
    ctx.roundRect(cx - 14, y - 64, 28, 32, 6);
    ctx.fill();
    ctx.stroke();
  }

  // DUYGU (sol-arka — krem/bej örgü kazak + koyu pantolon + gerçek fotolar/duygu_kafa.png sticker!)
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(tx - 40, y - 34, 16, 18);
  ctx.fillStyle = '#f3e5d0'; // krem/bej sonbahar kazağı
  ctx.strokeStyle = '#c8b398';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(tx - 44, y - 68, 26, 28, 8);
  ctx.fill();
  ctx.stroke();
  // Örgü kazak ince yaka çizgisi
  ctx.strokeStyle = '#d6c2a5';
  ctx.beginPath();
  ctx.arc(tx - 31, y - 65, 6, 0.1 * Math.PI, 0.9 * Math.PI);
  ctx.stroke();
  drawDuyguHeadPortrait(ctx, tx - 31, y - 87, 19, false);

  // SALİH (sağ-arka — lacivert-mavi ceket + gerçek fotolar/salih_kafa.png sticker!)
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(tx + 24, y - 34, 16, 18);
  ctx.fillStyle = '#1d4ed8';
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(tx + 18, y - 68, 26, 28, 8);
  ctx.fill();
  ctx.stroke();
  drawSalihHeadPortrait(ctx, tx + 31, y - 87, 19, false, false);

  // ENES (sağ baş — siyah kapüşonlu + gerçek kafa sticker'ı!)
  ctx.fillStyle = '#171922';
  ctx.fillRect(tx + 54, y - 32, 16, 30);
  ctx.fillStyle = '#1f222b';
  ctx.strokeStyle = 'rgba(210, 225, 248, 0.35)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(tx + 52, y - 64, 26, 30, 8);
  ctx.fill();
  ctx.stroke();
  drawCharacterHead(ctx, 'enes', 'mutlu', tx + 65, y - 85, 21, -1, { showDecor: false });

  // ZELDA (masaya gelince sol sandalyede — kraliyet mavisi ceket + altın deniz yıldızı kolyesi!)
  if (zeldaSeated) {
    ctx.fillStyle = '#1d2d4f';
    ctx.fillRect(tx - 70, y - 32, 16, 30);
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath();
    ctx.roundRect(tx - 76, y - 63, 22, 28, 6);
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(tx - 78, y - 64, 8, 29);
    ctx.fillRect(tx - 60, y - 64, 8, 29);
    drawGoldStarfishNecklace(ctx, tx - 65, y - 62, time, 0.88, Math.sin(time * 2) * 0.2);
    drawCharacterHead(ctx, 'zelda', 'mutlu', tx - 65, y - 85, 21, 1, { showDecor: false });
  }

  // Ahşap çerçeveli, yeşil çuhalı gerçekçi 101 Okey Masası
  ctx.fillStyle = '#4a2815';
  ctx.fillRect(tx - 54, y - 36, 9, 36);
  ctx.fillRect(tx + 45, y - 36, 9, 36);
  ctx.fillRect(tx - 48, y - 16, 96, 5);

  ctx.fillStyle = '#7c4524';
  ctx.strokeStyle = '#3b2010';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(tx - 64, y - 47, 128, 16, 5);
  ctx.fill();
  ctx.stroke();

  // Masa üstü yeşil çuha yüzeyi
  ctx.fillStyle = '#15803d';
  ctx.fillRect(tx - 58, y - 44, 116, 9);

  // Ahşap 101 ıstakaları & dizili taş detayları
  ctx.fillStyle = '#c48447';
  ctx.fillRect(tx - 50, y - 53, 28, 7);
  ctx.fillRect(tx + 22, y - 53, 28, 7);
  ctx.fillStyle = '#fffef7';
  for (let t = 0; t < 4; t++) {
    ctx.fillRect(tx - 48 + t * 6.5, y - 55, 4.5, 5);
    ctx.fillRect(tx + 24 + t * 6.5, y - 55, 4.5, 5);
  }

  // Buharı tüten ince belli çay bardakları & kahve fincanı!
  for (const [cx, isCoffee] of [[tx - 13, false], [tx + 2, false], [tx + 15, true]]) {
    if (isCoffee) {
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(cx - 4, y - 53, 8, 7);
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx + 4, y - 50, 2.5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(cx - 2.6, y - 46);
      ctx.lineTo(cx - 1.8, y - 50);
      ctx.lineTo(cx - 3, y - 54);
      ctx.lineTo(cx + 3, y - 54);
      ctx.lineTo(cx + 1.8, y - 50);
      ctx.lineTo(cx + 2.6, y - 46);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    const sy = y - 57 - ((time * 13 + cx) % 11);
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.58)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx, sy + 5);
    ctx.quadraticCurveTo(cx + 2.5, sy + 2, cx - 1, sy);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * 3. Etap — Modern Camlı, Çatılı Düzce Otobüs Durağı!
 * "🚌 DÜZCE DURAĞI" tabelası çatının TEMİZCE ÜSTÜNDE yer alır (kimse kapatamaz!).
 */
export function drawDuzceBusStop(ctx, x, y, w, time, label = '🚌 DÜZCE DURAĞI') {
  ctx.save();
  const h = 82;
  const topY = y - h;

  // Antrasit çelik taşıyıcı direkler
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x + 8, topY + 2, 6, h - 2);
  ctx.fillRect(x + w - 14, topY + 2, 6, h - 2);

  // Şeffaf füme cam arka panel & diyagonal cam parıltısı
  ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.fillRect(x + 14, topY + 6, w - 28, h - 8);
  ctx.strokeRect(x + 14, topY + 6, w - 28, h - 8);

  ctx.strokeStyle = 'rgba(224, 242, 254, 0.28)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 26, topY + 14);
  ctx.lineTo(x + 48, topY + 46);
  ctx.moveTo(x + 42, topY + 14);
  ctx.lineTo(x + 60, topY + 40);
  ctx.stroke();

  // Sol tarafta ışıklı güzergah panosu
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x + 20, topY + 18, 28, 34);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(x + 23, topY + 22, 22, 4);
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x + 23, topY + 29, 18, 2.5);
  ctx.fillRect(x + 23, topY + 35, 20, 2.5);
  ctx.fillRect(x + 23, topY + 41, 15, 2.5);

  // Ahşap durak bankı
  ctx.fillStyle = '#8b5a3c';
  ctx.fillRect(x + 54, y - 22, w - 76, 6);
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + 60, y - 16, 4.5, 16);
  ctx.fillRect(x + w - 30, y - 16, 4.5, 16);

  // Durak çatısı (eğer üstünde platform yoksa dahi bütün görünsün)
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(x, topY, w, 9);

  // "🚌 DÜZCE DURAĞI" tabelası ÇATININ TEMİZCE ÜSTÜNDE (karakterlerin arkasında kalmaz!)
  const signW = 114;
  const signX = x + w / 2 - signW / 2;
  const signY = topY - 22;
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + w / 2 - 22, topY - 6, 3.5, 8);
  ctx.fillRect(x + w / 2 + 18, topY - 6, 3.5, 8);

  ctx.fillStyle = '#0369a1';
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(signX, signY, signW, 19, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 9.6px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, signY + 9.8);
  ctx.restore();
}

/**
 * 4. Etap — 21 Ekim Berrak Akşamında Peri Işıklı Kavisli Sonbahar Park Köprüsü!
 * Altında ay ışığını yansıtan dingin süs göleti, üstünde kavisli ahşap korkuluk & sıcak ampuller!
 */
export function drawParkBridgeArch(ctx, x, y, w, peakY = 278, time = 0) {
  ctx.save();
  const midX = x + w / 2;
  const ctrlY = peakY * 2 - y; // Parabol tepe noktasını tam peakY'ye oturtur!

  // 1. Köprü altında ay ışığını ve lambaları yansıtan sakin park göleti
  const pondGrad = ctx.createLinearGradient(0, y - 6, 0, y + 18);
  pondGrad.addColorStop(0, '#0f294a');
  pondGrad.addColorStop(1, '#08182e');
  ctx.fillStyle = pondGrad;
  ctx.beginPath();
  ctx.ellipse(midX, y + 4, w * 0.42, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Suda ay ve sıcak peri ışığı yansıması
  for (let i = 0; i < 5; i++) {
    const rx = midX - 110 + i * 55 + Math.sin(time * 2.2 + i) * 4;
    ctx.fillStyle = i === 2 ? 'rgba(254, 249, 195, 0.38)' : 'rgba(253, 186, 116, 0.28)';
    ctx.beginPath();
    ctx.ellipse(rx, y + 4, 18, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. İki uçta taş köprü ayakları
  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.6;
  ctx.fillRect(x - 6, y - 28, 22, 28);
  ctx.strokeRect(x - 6, y - 28, 22, 28);
  ctx.fillRect(x + w - 16, y - 28, 22, 28);
  ctx.strokeRect(x + w - 16, y - 28, 22, 28);

  // 3. Kemerli ahşap köprü gövdesi & alt kemer desteği
  ctx.strokeStyle = '#5c341d';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 4);
  ctx.quadraticCurveTo(midX, ctrlY + 12, x + w - 4, y - 4);
  ctx.stroke();

  ctx.strokeStyle = '#9a5b32';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 6);
  ctx.quadraticCurveTo(midX, ctrlY + 10, x + w - 4, y - 6);
  ctx.stroke();

  // 4. Kavisli ahşap korkuluk dikmeleri & üst küpeşte + sıcak akşam peri ışıkları!
  const posts = 10;
  for (let i = 0; i <= posts; i++) {
    const t = i / posts;
    const omt = 1 - t;
    const px = omt * omt * (x + 4) + 2 * omt * t * midX + t * t * (x + w - 4);
    const py = omt * omt * (y - 6) + 2 * omt * t * (ctrlY + 10) + t * t * (y - 6);

    ctx.strokeStyle = '#6e3f24';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py - 28);
    ctx.stroke();

    // Her dikme tepesinde sıcak parlayan akşam feneri / peri ışığı!
    const pulse = 0.78 + 0.22 * Math.sin(time * 3.8 + i * 0.9);
    ctx.fillStyle = `rgba(254, 240, 138, ${(0.36 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(px, py - 30, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(px, py - 30, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Üst ahşap küpeşte kemeri
  ctx.strokeStyle = '#8b512c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 4, y - 34);
  ctx.quadraticCurveTo(midX, ctrlY - 18, x + w - 4, y - 34);
  ctx.stroke();

  ctx.restore();
}

/**
 * 4. Etap Final Mekanı — Sıcacık, Özenli "WAFFLE KITCHEN" Kafe İç Mekanı!
 * Parlayan ahşap/neon tabela, peri ışıkları, sarkıt lambalar, waffle makinesi + çikolata/meyve sos şişeleri,
 * menü tahtası (WAFFLE • KAHVE • TATLI), saksı bitkileri ve yıldızlı 21 Ekim gecesine bakan geniş panoramik cam!
 */
export function drawWaffleKitchenCafe(ctx, x, y, w, time, finaleActive = false) {
  ctx.save();
  const h = 238;
  const topY = y - h;

  // 1. Sıcak ahşap & krem tuğla iç mekan cephesi
  const bodyGrad = ctx.createLinearGradient(0, topY, 0, y);
  bodyGrad.addColorStop(0, '#3e2316');
  bodyGrad.addColorStop(0.55, '#54301f');
  bodyGrad.addColorStop(1, '#361d12');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [16, 16, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Krem-karamel ince tuğla dokusu
  ctx.fillStyle = 'rgba(217, 146, 92, 0.14)';
  for (let r = 0; r < 6; r++) {
    const by = topY + 26 + r * 22;
    const sh = (r % 2) * 18;
    for (let bx = x + 12 + sh; bx < x + w - 34; bx += 36) {
      ctx.fillRect(bx, by, 26, 11);
    }
  }

  // Alt ahşap lambri duvar
  ctx.fillStyle = '#2c170d';
  ctx.fillRect(x + 2, y - 66, w - 4, 66);
  ctx.fillStyle = '#9a5b32';
  ctx.fillRect(x + 2, y - 68, w - 4, 4);

  // 2. Dışarıda Parlayan "WAFFLE KITCHEN" Ahşap/Neon Tabela (çatı üstüne taşan şık levha!)
  const signPulse = 0.86 + 0.14 * Math.sin(time * 3.6);
  const signW = 216;
  const signX = x + w / 2 - signW / 2;
  const signY = topY - 14;
  ctx.fillStyle = 'rgba(253, 224, 71, 0.24)';
  ctx.beginPath();
  ctx.roundRect(signX - 6, signY - 5, signW + 12, 40, 14);
  ctx.fill();

  ctx.fillStyle = '#1c110b';
  ctx.strokeStyle = `rgba(253, 224, 71, ${signPulse.toFixed(2)})`;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(signX, signY, signW, 30, 11);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.font = '900 13.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🧇 WAFFLE KITCHEN', x + w / 2, signY + 15.5);

  // 3. Sol Taraf: Waffle Tezgahı, Waffle Makinesi, Sos Şişeleri & Menü Tahtası!
  const ctrX = x + 18;
  // Kara tahta menü (WAFFLE • KAHVE • TATLI)
  ctx.fillStyle = '#1c1917';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(ctrX + 6, topY + 34, 112, 60, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fde68a';
  ctx.font = '900 8.8px "Nunito", sans-serif';
  ctx.fillText('🧇 WAFFLE', ctrX + 62, topY + 49);
  ctx.fillStyle = '#f5f5f4';
  ctx.font = '800 8.2px "Nunito", sans-serif';
  ctx.fillText('KAHVE • TATLI', ctrX + 62, topY + 64);
  ctx.fillStyle = '#f9a8d4';
  ctx.fillText('❤️ 21 EKİM ÖZEL', ctrX + 62, topY + 79);

  // Alt ahşap tezgah
  ctx.fillStyle = '#5c341d';
  ctx.fillRect(ctrX, y - 54, 126, 54);
  ctx.fillStyle = '#d99b66';
  ctx.fillRect(ctrX - 2, y - 58, 130, 6);

  // Waffle Makinesi (sıcak buharlı)
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(ctrX + 10, y - 74, 34, 16, 4);
  ctx.fill();
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(ctrX + 14, y - 70, 26, 4);
  const wSteamY = y - 80 - ((time * 12) % 12);
  ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(ctrX + 27, wSteamY + 6);
  ctx.quadraticCurveTo(ctrX + 30, wSteamY + 3, ctrX + 26, wSteamY);
  ctx.stroke();

  // Çikolata, çilek & karamel sos şişeleri!
  for (const [sx, col] of [[ctrX + 58, '#451a03'], [ctrX + 71, '#dc2626'], [ctrX + 84, '#f59e0b']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(sx - 4, y - 74, 8, 16, 3);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(sx - 2, y - 74);
    ctx.lineTo(sx, y - 80);
    ctx.lineTo(sx + 2, y - 74);
    ctx.closePath();
    ctx.fill();
  }

  // Cam pasta fanusu
  ctx.fillStyle = 'rgba(224, 242, 254, 0.32)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(ctrX + 108, y - 58, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#d97706';
  ctx.fillRect(ctrX + 101, y - 64, 14, 6);

  // 4. Geniş Panoramik Cam Kenarı (Berrak Yıldızlı 21 Ekim Düzce Gecesi Manzaralı!)
  const winX = x + 158;
  const winY = topY + 46;
  const winW = w - 182;
  const winH = 128;

  // Camın arkasından görünen berrak yıldızlı 21 Ekim gece gökyüzü
  const nightG = ctx.createLinearGradient(0, winY, 0, winY + winH);
  nightG.addColorStop(0, '#09112b');
  nightG.addColorStop(0.6, '#1a2752');
  nightG.addColorStop(1, '#3b2e52');
  ctx.fillStyle = nightG;
  ctx.beginPath();
  ctx.roundRect(winX, winY, winW, winH, 8);
  ctx.fill();

  // Camdan görünen yıldızlar & parlak ay ışığı
  for (let s = 0; s < 14; s++) {
    const sx = winX + 16 + ((s * 43) % (winW - 32));
    const sy = winY + 12 + ((s * 29) % (winH - 42));
    const tw = 0.45 + 0.55 * Math.sin(time * 2.5 + s);
    ctx.fillStyle = `rgba(255, 250, 224, ${tw.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, s % 3 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(254, 249, 195, 0.9)';
  ctx.beginPath();
  ctx.arc(winX + winW - 34, winY + 26, 10, 0, Math.PI * 2);
  ctx.fill();

  // Dışarıda uzakta sıcak Düzce ışıkları
  for (let b = 0; b < 5; b++) {
    const bx = winX + 24 + b * 52;
    ctx.fillStyle = 'rgba(253, 186, 116, 0.52)';
    ctx.beginPath();
    ctx.arc(bx, winY + winH - 18 + (b % 2) * 5, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cam ahşap çerçeve & ince dikey bölme çıtaları
  ctx.strokeStyle = '#9a6542';
  ctx.lineWidth = 3.2;
  ctx.strokeRect(winX, winY, winW, winH);
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(winX + winW * 0.33, winY);
  ctx.lineTo(winX + winW * 0.33, winY + winH);
  ctx.moveTo(winX + winW * 0.67, winY);
  ctx.lineTo(winX + winW * 0.67, winY + winH);
  ctx.stroke();

  // 5. İç Mekan Sıcak Peri Işıkları Zinciri & İki Sarkıt Pirinç Lamba!
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.48)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(x + 14, topY + 28);
  ctx.quadraticCurveTo(x + w * 0.28, topY + 46, x + w * 0.5, topY + 30);
  ctx.quadraticCurveTo(x + w * 0.75, topY + 48, x + w - 14, topY + 28);
  ctx.stroke();

  for (let i = 1; i <= 11; i++) {
    const t = i / 12;
    const bx = x + 14 + t * (w - 28);
    const by = topY + 31 + Math.sin(t * Math.PI * 2) * 9;
    const gl = 0.72 + 0.28 * Math.sin(time * 4.2 + i);
    ctx.fillStyle = `rgba(254, 240, 138, ${(0.34 * gl).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(bx, by, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(bx, by, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cam kenarı masası üstünde sıcak sarkıt pirinç lamba & ışık konisi
  const lampX = winX + winW * 0.52;
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lampX, topY + 2);
  ctx.lineTo(lampX, topY + 42);
  ctx.stroke();
  const lCone = ctx.createLinearGradient(lampX, topY + 44, lampX, y - 10);
  lCone.addColorStop(0, 'rgba(254, 240, 138, 0.34)');
  lCone.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = lCone;
  ctx.beginPath();
  ctx.moveTo(lampX - 16, topY + 44);
  ctx.lineTo(lampX + 16, topY + 44);
  ctx.lineTo(lampX + 86, y - 8);
  ctx.lineTo(lampX - 86, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.arc(lampX, topY + 42, 15, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(lampX, topY + 44, 5, 0, Math.PI * 2);
  ctx.fill();

  // Sağ köşede yeşil salon saksı bitkisi (pembe buket ASLA yerde durmaz; Enes elinde/masada tutar!)
  const px = x + w - 26;
  ctx.fillStyle = '#9a3412';
  ctx.fillRect(px - 10, y - 20, 20, 20);
  ctx.fillStyle = '#15803d';
  for (const [ox, oy] of [[-7, -28], [7, -28], [0, -35], [-4, -24], [4, -24]]) {
    ctx.beginPath();
    ctx.ellipse(px + ox, y + oy, 5.5, 9, ox * 0.06, 0, Math.PI * 2);
    ctx.fill();
  }

  // Final henüz başlamadıysa bile Zelda yürürken cam kenarındaki masada elinde buketle bekleyen Enes'i görsün!
  if (!finaleActive) {
    const tx = x + 225;
    // İki ahşap sandalye
    ctx.fillStyle = '#6e3f24';
    ctx.strokeStyle = '#3b2010';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(tx - 64, y - 54, 8, 54, 3);
    ctx.roundRect(tx - 62, y - 26, 26, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(tx - 41, y - 20, 5, 20);
    ctx.beginPath();
    ctx.roundRect(tx + 56, y - 54, 8, 54, 3);
    ctx.roundRect(tx + 36, y - 26, 26, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(tx + 36, y - 20, 5, 20);

    // Sağ sandalyede elinde kasımpatı buketiyle bekleyen Enes
    const enesX = tx + 46;
    const enesSeatY = y - 26;
    ctx.strokeStyle = '#171922';
    ctx.lineWidth = 7.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(enesX - 4, enesSeatY);
    ctx.lineTo(enesX - 16, y - 14);
    ctx.lineTo(enesX - 16, y - 3);
    ctx.stroke();
    ctx.fillStyle = '#f7f9fc';
    ctx.beginPath();
    ctx.ellipse(enesX - 17, y - 1.5, 6.5, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1f222b';
    ctx.beginPath();
    ctx.roundRect(enesX - 13, enesSeatY - 26, 26, 27, 8);
    ctx.fill();
    drawCharacterHead(ctx, 'enes', 'mutlu', enesX, enesSeatY - 47, 23.5, -1, { showDecor: false });

    // Masa + minik mum + Enes'in elindeki pembe kağıtlı kasımpatı buketi
    ctx.fillStyle = '#4a2815';
    ctx.fillRect(tx - 5, y - 30, 10, 30);
    ctx.fillRect(tx - 20, y - 5, 40, 5);
    ctx.fillStyle = '#8b512c';
    ctx.strokeStyle = '#432412';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(tx - 40, y - 36, 80, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 248, 232, 0.85)';
    ctx.fillRect(tx - 16, y - 36, 32, 10);

    const bouquetImg = getStoryObjectImage('kasimpati_buketi');
    ctx.save();
    ctx.translate(tx + 24, y - 52);
    ctx.rotate(-0.18);
    if (bouquetImg) {
      ctx.drawImage(bouquetImg, -19, -19, 38, 38);
    }
    ctx.restore();
  }

  ctx.restore();
}

// =========================================================
// 4. ETKİLEŞİMLİ NPC'LER, ENGELLER & BEÇİ GİRİŞ KARTI
// =========================================================

export function drawSlipperyLeaves(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 84;
  const cols = ['#f59e0b', '#ea580c', '#fbbf24', '#dc2626'];

  for (let i = 0; i < 10; i++) {
    const lx = x + 6 + (i * (w - 12)) / 9;
    const ly = y - 2 + Math.sin(time * 4 + i) * 1.2;
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath();
    ctx.ellipse(lx, ly, 7.2, 3.2, (i % 2 === 0 ? 1 : -1) * 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255, 251, 235, 0.7)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 10, y - 5);
  ctx.quadraticCurveTo(x + w / 2, y - 9, x + w - 10, y - 5);
  ctx.stroke();
  ctx.restore();
}

/**
 * 1. Etap — Çeşitlendirilmiş 1. Sınıf Öğrencileri (farklı mont/sweatshirt, çanta, harita / telefon!)
 */
export function drawFreshmanStudent(ctx, obj, time, suppressBubble = false) {
  if (obj.gone) return;
  ctx.save();
  if (obj.guided && obj.fadeTimer !== undefined) {
    ctx.globalAlpha = Math.max(0, obj.fadeTimer);
  }

  const x = obj.x;
  const y = obj.y;
  const isVar1 = obj.variant === 1;
  const runHop = obj.guided ? Math.abs(Math.sin(time * 14)) * 7 : Math.abs(Math.sin(time * 4.5)) * 2.5;

  // Gölge
  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Bacaklar & spor ayakkabılar
  ctx.strokeStyle = isVar1 ? '#1e293b' : '#334155';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 18 - runHop);
  ctx.lineTo(x - 6, y - 2);
  ctx.moveTo(x + 5, y - 18 - runHop);
  ctx.lineTo(x + 6, y - 2);
  ctx.stroke();

  // Sırt çantası (variant 0: taba çanta | variant 1: lacivert kampüs çantası)
  ctx.fillStyle = isVar1 ? '#1e3a8a' : '#b45309';
  ctx.beginPath();
  ctx.roundRect(x + 6, y - 41 - runHop, 12, 20, 4);
  ctx.fill();

  // Mont / Sweatshirt (variant 0: turkuaz kapüşonlu | variant 1: bordo şişme mont)
  ctx.fillStyle = isVar1 ? '#9f1239' : '#0d9488';
  ctx.strokeStyle = isVar1 ? '#fda4af' : '#99f6e4';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 43 - runHop, 22, 25, 7);
  ctx.fill();
  ctx.stroke();

  if (isVar1) {
    // Şişme mont yatay dikişleri + elinde parlayan telefon haritası!
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 35 - runHop);
    ctx.lineTo(x + 10, y - 35 - runHop);
    ctx.moveTo(x - 10, y - 27 - runHop);
    ctx.lineTo(x + 10, y - 27 - runHop);
    ctx.stroke();
    // Parlayan telefon
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - 19, y - 35 - runHop, 7, 11);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillRect(x - 18, y - 34 - runHop, 5, 8);
  } else {
    // Elinde katlı kampüs haritası kağıdı
    ctx.fillStyle = '#fffbeb';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1;
    ctx.fillRect(x - 20, y - 36 - runHop, 10, 12);
    ctx.strokeRect(x - 20, y - 36 - runHop, 10, 12);
  }

  // Kafa & saç/bere
  const hy = y - 56 - runHop;
  ctx.fillStyle = '#ffe0cc';
  ctx.beginPath();
  ctx.arc(x, hy, 12.5, 0, Math.PI * 2);
  ctx.fill();
  if (isVar1) {
    // Hardal sonbahar beresi & kahve saç
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(x, hy - 2, 12.5, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(x, hy - 6, 12, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x - 12, hy - 8, 24, 4);
  } else {
    ctx.fillStyle = '#451a03';
    ctx.beginPath();
    ctx.arc(x, hy - 4, 12.5, Math.PI, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x - 4, hy, 1.8, 0, Math.PI * 2);
  ctx.arc(x + 4, hy, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Kafanın üstünde dönen "?" ikonu
  if (!obj.guided) {
    const qX = x + Math.sin(time * 4.5) * 7;
    const qY = hy - 23 + Math.cos(time * 4.5) * 2;
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(qX, qY, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#451a03';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', qX, qY + 0.5);
  }

  // Konuşma balonu (Zelda konuşurken çakışmaması için gizlenir)
  if (!suppressBubble) {
    const label = obj.guided ? (obj.thanks || 'Çok sağ ol abla! 🏃') : (obj.question || 'abla merkezi derslikler nerde?');
    ctx.font = '800 10.6px "Nunito", sans-serif';
    const tw = ctx.measureText(label).width + 18;
    const by = obj.guided ? hy - 44 : hy - 56;
    ctx.fillStyle = obj.guided ? 'rgba(220, 252, 231, 0.96)' : 'rgba(254, 249, 195, 0.96)';
    ctx.strokeStyle = obj.guided ? '#22c55e' : '#eab308';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(x - tw / 2, by, tw, 22, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, by + 11.5);
  }

  ctx.restore();
}

/**
 * 1. Etap — Bankta Arkası Dönük Örgü Ören Kız ("İrem sandım!" komik anlık sahnesi!)
 * Elinde belirgin pembe yün yumağı + örgü şişleri; balon Zelda'nın kafasının asla arkasında kalmaz!
 */
export function drawFakeIremNpc(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const turned = obj.phase === 'stranger_turn' || obj.phase === 'done';

  // Kampüs ahşap bankı
  ctx.fillStyle = '#334155';
  ctx.fillRect(x - 26, y - 15, 4, 15);
  ctx.fillRect(x + 22, y - 15, 4, 15);
  ctx.fillStyle = '#8b5a3c';
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 27, 60, 7, 2);
  ctx.roundRect(x - 32, y - 17, 64, 6, 2);
  ctx.fill();

  // Bankta oturan kız gövdesi (lila örgü hırka)
  ctx.fillStyle = '#9333ea';
  ctx.strokeStyle = '#e9d5ff';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 46, 22, 25, 7);
  ctx.fill();
  ctx.stroke();

  // Belirgin pembe yün yumağı, sarkan ip ve hareketli örgü şişleri!
  const knitMove = turned ? 0 : Math.sin(time * 10) * 3;
  ctx.fillStyle = '#f472b6';
  ctx.strokeStyle = '#be185d';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(x + 14, y - 27, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Yumak sarmal çizgileri
  ctx.strokeStyle = '#fbcfe8';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x + 14, y - 27, 4, 0.2, Math.PI * 1.4);
  ctx.stroke();
  // Örgü şişleri & ucunda topuzlar
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(x + 1, y - 34 + knitMove);
  ctx.lineTo(x + 21, y - 44 - knitMove);
  ctx.moveTo(x + 21, y - 34 - knitMove);
  ctx.lineTo(x + 2, y - 44 + knitMove);
  ctx.stroke();
  ctx.fillStyle = '#ec4899';
  ctx.beginPath();
  ctx.arc(x + 21, y - 44 - knitMove, 2.2, 0, Math.PI * 2);
  ctx.arc(x + 2, y - 44 + knitMove, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const hy = y - 59;
  if (!turned) {
    // ARKASI DÖNÜK: uzun kestane saç
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.arc(x, hy, 13.5, 0, Math.PI * 2);
    ctx.roundRect(x - 11, hy + 2, 22, 17, 6);
    ctx.fill();
  } else {
    // DÖNÜNCE: Şaşkın yabancı yüz + gözlük!
    ctx.fillStyle = '#4a2511';
    ctx.beginPath();
    ctx.arc(x + 2, hy, 13.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe0cc';
    ctx.beginPath();
    ctx.arc(x - 1, hy, 11.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x - 5.5, hy, 3.6, 0, Math.PI * 2);
    ctx.arc(x + 3, hy, 3.6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x - 5.5, hy, 1.4, 0, Math.PI * 2);
    ctx.arc(x + 3, hy, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x - 1.5, hy + 5.5, 2.2, 0, Math.PI * 2);
    ctx.stroke();

    // Balon Zelda'nın kafasının asla kapatamayacağı yüksek sağ konuma yerleştirilir!
    if (obj.phase === 'stranger_turn') {
      const label = 'Efendim?! Tanışıyor muyuz? 😳';
      ctx.font = '900 11.5px "Nunito", sans-serif';
      const tw = ctx.measureText(label).width + 20;
      const bx = x + 22 - tw / 2;
      const by = hy - 70;
      ctx.fillStyle = 'rgba(255, 241, 242, 0.98)';
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 26, 13);
      ctx.fill();
      ctx.stroke();

      // Konuşma kuyruğu kıza işaret eder
      ctx.fillStyle = 'rgba(255, 241, 242, 0.98)';
      ctx.beginPath();
      ctx.moveTo(x - 2, by + 25);
      ctx.lineTo(x + 8, by + 25);
      ctx.lineTo(x + 1, by + 33);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#881337';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx + tw / 2, by + 13.5);
    }
  }

  ctx.restore();
}

/**
 * 3. Etap — Koyu Mavi Yansımalı, Yağmur Halkalı Derin Su Birikintisi!
 */
export function drawDeepPuddle(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 145;

  const grad = ctx.createLinearGradient(0, y - 3, 0, y + 16);
  grad.addColorStop(0, '#0369a1');
  grad.addColorStop(0.5, '#075985');
  grad.addColorStop(1, '#082f49');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 4.5, w * 0.5, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sıcak sokak ışığı yüzey yansıması
  ctx.fillStyle = 'rgba(253, 224, 138, 0.18)';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.5, y + 3, w * 0.34, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 4, w * 0.49, 8, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Sürekli oluşan yağmur damlası halkaları (ripples)
  for (let i = 0; i < 4; i++) {
    const p = (time * 2.1 + i * 0.27) % 1;
    const rx = x + w * (0.18 + i * 0.21);
    ctx.strokeStyle = `rgba(224, 242, 254, ${(0.82 * (1 - p)).toFixed(2)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(rx, y + 3.5, 3 + p * 17, 1.1 + p * 3.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * 3. Etap — Detaylı Bekleyen Yolcu & Askılı/Fermuarlı Savrulan Sırt Çantası!
 */
export function drawBusStopBagNpc(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const state = obj.state || 'idle'; // 'idle' | 'warn' | 'swing'

  // Gölge
  ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pantolon & yağmur botları
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 20);
  ctx.lineTo(x - 5, y - 3);
  ctx.moveTo(x + 5, y - 20);
  ctx.lineTo(x + 6, y - 3);
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(x - 8, y - 4, 8, 4);
  ctx.fillRect(x + 3, y - 4, 8, 4);

  // Detaylı hardal yağmurluk parka + düğmeler
  ctx.fillStyle = '#d97706';
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 47, 23, 28, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(x + 2, y - 44, 2, 22);

  // Yüz & saç (artık yüzsüz sarı top değil — otobüsü bekleyen gerçekçi yan profil!)
  const hy = y - 59;
  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(x + 2, hy, 11.5, 0, Math.PI * 2);
  ctx.fill();
  // Saç & parka kapüşonu
  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.arc(x, hy - 3, 11.8, Math.PI * 0.72, Math.PI * 1.92);
  ctx.fill();
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(x - 5, hy + 2, 10, Math.PI * 0.55, Math.PI * 1.45);
  ctx.fill();
  // Göz & profil ifadesi
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x + 7, hy - 1, 1.7, 0, Math.PI * 2);
  ctx.fill();

  // Askıları, ön cebi & gümüş fermuarı seçilen GERÇEKÇİ sırt çantası!
  const swingExtend = state === 'swing' ? 32 : state === 'warn' ? 9 + Math.sin(time * 36) * 3 : 0;
  const bagW = 24 + (state === 'swing' ? 6 : 0);
  const bagX = x - 26 - swingExtend;
  const bagY = y - 47;

  // Omuz askısı (çanta ile yolcu omzunu bağlar!)
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 43);
  ctx.lineTo(bagX + bagW - 2, bagY + 6);
  ctx.stroke();

  if (state === 'swing') {
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.78)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x - 10, y - 34, 40, Math.PI * 0.74, Math.PI * 1.26);
    ctx.stroke();
  }

  // Sırt çantası ana gövdesi (bordo-lacivert)
  ctx.fillStyle = state === 'swing' ? '#dc2626' : '#991b1b';
  ctx.strokeStyle = '#fecaca';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(bagX, bagY, bagW, 28, [8, 6, 6, 8]);
  ctx.fill();
  ctx.stroke();

  // Alt ön cep & metal fermuar detayı
  ctx.fillStyle = '#1e3a8a';
  ctx.beginPath();
  ctx.roundRect(bagX + 3, bagY + 13, bagW - 7, 11, 4);
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(bagX + 5, bagY + 15);
  ctx.lineTo(bagX + bagW - 6, bagY + 15);
  ctx.stroke();

  if (state === 'warn') {
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 2.6;
    ctx.font = '900 13px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeText('🎒 DİKKAT!', x - 18, y - 80);
    ctx.fillText('🎒 DİKKAT!', x - 18, y - 80);
  }
  ctx.restore();
}

/**
 * 3. Etap — Telleri, Kıvrık Sapı & Ters Dönmüş Renkli Kumaşı Hemen Tanınan Uçan Şemsiye + Rüzgar Çizgileri!
 */
export function drawFlyingUmbrellaHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;

  // Uzun, okunaklı beyaz rüzgar esinti çizgileri (gelmeden önce net uyarı!)
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.72)';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  for (let w = 0; w < 3; w++) {
    const shift = ((time * 135 + w * 28) % 54);
    const wx = cx - 44 - shift * 0.55;
    const wy = cy - 12 + w * 12;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + 24, wy);
    if (w === 1) {
      ctx.arc(wx + 24, wy - 3.5, 3.5, Math.PI * 0.5, Math.PI * 1.9, true);
    }
    ctx.stroke();
  }

  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 6.8 + h.startX) * 0.22 - 0.26);

  // 1. Ahşap kıvrık J-sap + metal orta mil
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-14, 10);
  ctx.lineTo(14, -8);
  ctx.stroke();

  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-11, 8);
  ctx.lineTo(-16, 11.5);
  ctx.arc(-18.5, 9, 3.8, 0.4, Math.PI * 1.35);
  ctx.stroke();

  // 2. Rüzgardan TERS DÖNMÜŞ 3 panelli renkli şemsiye kumaşı!
  const mainCol = h.color || '#ef4444';
  ctx.fillStyle = mainCol;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(2, -1);
  ctx.quadraticCurveTo(9, -15, 22, -21); // Üst kanat ucu
  ctx.quadraticCurveTo(15, -8, 22, -1);  // Orta dilim
  ctx.quadraticCurveTo(15, 7, 16, 19);   // Alt kanat ucu
  ctx.quadraticCurveTo(6, 10, 2, -1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 3. Parlak gümüş metal şemsiye telleri (ribs) — şemsiye olduğu anında anlaşılır!
  ctx.strokeStyle = '#f1f5f9';
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.moveTo(2, -1);
  ctx.lineTo(22, -21);
  ctx.moveTo(2, -1);
  ctx.lineTo(22, -1);
  ctx.moveTo(2, -1);
  ctx.lineTo(16, 19);
  ctx.stroke();

  // Şemsiye tepe metal ucu
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.arc(14, -8, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * 1. Etap Alt Yol — Telefona Gömülmüş Yürüyen Dalgın Kampüs Öğrencisi Engeli!
 */
export function drawPhoneWalkerHazard(ctx, h, time) {
  ctx.save();
  if (h.defeated && h.fadeTimer !== undefined) {
    ctx.globalAlpha = Math.max(0, h.fadeTimer);
  }
  const cx = h.x + h.w / 2;
  const footY = h.y + h.h;
  const dir = (h.vx || 1) >= 0 ? 1 : -1;
  const stride = Math.sin(time * 8 + h.startX) * 6;

  // Gölge
  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.beginPath();
  ctx.ellipse(cx, footY, 15, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yürüyen bacaklar
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 3, footY - 18);
  ctx.lineTo(cx - 3 + stride, footY - 2);
  ctx.moveTo(cx + 3, footY - 18);
  ctx.lineTo(cx + 3 - stride, footY - 2);
  ctx.stroke();

  // Sırt çantası & sweatshirt
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(cx - dir * 13, footY - 40, 9, 18, 3);
  ctx.fill();

  ctx.fillStyle = h.color || '#4f46e5';
  ctx.strokeStyle = '#c7d2fe';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.roundRect(cx - 10, footY - 42, 20, 24, 7);
  ctx.fill();
  ctx.stroke();

  // Başını öne eğmiş kafa (gözü telefonda!)
  const hy = footY - 52;
  ctx.fillStyle = '#ffe0cc';
  ctx.beginPath();
  ctx.arc(cx + dir * 3, hy, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#292524';
  ctx.beginPath();
  ctx.arc(cx + dir * 2, hy - 4, 11.8, Math.PI * 0.9, Math.PI * 2.1);
  ctx.fill();

  // Önde tutulan parlak ekranlı telefon + yüzüne vuran mavi ekran ışıltısı!
  const px = cx + dir * 16;
  const py = footY - 36;
  ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
  ctx.beginPath();
  ctx.arc(px, py, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(px - 3.5, py - 6, 7, 11);
  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(px - 2.3, py - 4.5, 4.6, 8);

  // Üstte minik "📱..." dalgınlık simgesi
  const bob = Math.sin(time * 5 + h.startX) * 2.5;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
  ctx.beginPath();
  ctx.roundRect(cx - 16, hy - 30 + bob, 32, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#bae6fd';
  ctx.font = '900 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('📱 ...', cx, hy - 21.8 + bob);

  ctx.restore();
}

/**
 * 3. Etap — Karşıdan Esen Gerçek Rüzgar Görsel Akımı & Üst Uyarı Şeridi!
 */
export function drawHeadwindOverlay(ctx, viewW, viewH, windState, time) {
  if (!windState || !windState.inZone || windState.phase === 'calm') return;
  const isBlowing = windState.phase === 'blowing';
  ctx.save();

  // Ekranda sağdan sola akan beyaz rüzgar çizgileri
  const count = isBlowing ? 18 : 7;
  ctx.strokeStyle = isBlowing ? 'rgba(224, 242, 254, 0.56)' : 'rgba(224, 242, 254, 0.28)';
  ctx.lineWidth = isBlowing ? 2.1 : 1.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const speed = isBlowing ? 560 + (i % 4) * 90 : 280 + (i % 3) * 50;
    const rawX = viewW - ((time * speed + i * 113) % (viewW + 140));
    const ly = 56 + ((i * 47) % (viewH - 110));
    const len = isBlowing ? 46 + (i % 3) * 22 : 26;
    ctx.beginPath();
    ctx.moveTo(rawX, ly);
    ctx.lineTo(rawX + len, ly);
    ctx.stroke();
  }

  // Üst merkez kompakt rüzgar rozeti (HUD'la çakışmaz!)
  const label = windState.sheltered && isBlowing
    ? '🛡️ DURAK SİPERİNDE!'
    : isBlowing
      ? '💨 RÜZGAR ESİYOR! İleri koş veya durakta siper al!'
      : '💨 RÜZGAR GELİYOR...';
  ctx.font = '900 11.2px "Nunito", sans-serif';
  const pw = ctx.measureText(label).width + 26;
  const px = (viewW - pw) / 2;
  const py = 50;
  ctx.fillStyle = windState.sheltered && isBlowing
    ? 'rgba(20, 83, 45, 0.9)'
    : isBlowing
      ? 'rgba(15, 23, 42, 0.9)'
      : 'rgba(30, 58, 138, 0.85)';
  ctx.strokeStyle = windState.sheltered && isBlowing ? '#4ade80' : isBlowing ? '#38bdf8' : '#bae6fd';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, 26, 13);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, viewW / 2, py + 13.5);
  ctx.restore();
}

/**
 * 2. Etap Beçi Kafesi Giriş Diyaloğu Alt Kartı (Zelda -> Enes -> Salih çakışmasız!)
 */
export function drawBeciIntroCard(ctx, viewW, viewH, state) {
  if (!state || !state.active) return;
  const line = state.lines[state.index];
  if (!line) return;

  ctx.save();
  const who = line.speaker;
  const cardW = Math.min(viewW - 28, 620);
  const cardH = 102;
  const cardX = (viewW - cardW) / 2;
  const cardY = viewH - cardH - 14;

  ctx.fillStyle =
    who === 'zelda'
      ? 'rgba(240, 249, 255, 0.98)'
      : who === 'enes'
        ? 'rgba(255, 248, 237, 0.98)'
        : 'rgba(236, 254, 255, 0.98)';
  ctx.strokeStyle = who === 'zelda' ? '#3b82f6' : who === 'enes' ? '#f59e0b' : '#06b6d4';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 20);
  ctx.fill();
  ctx.stroke();

  if (who === 'salih') {
    drawSalihHeadPortrait(ctx, cardX + 44, cardY + cardH / 2 + 1, 23, false, true);
  } else {
    drawCharacterHead(ctx, who, line.expression || 'mutlu', cardX + 44, cardY + cardH / 2 + 1, 23, 1, {
      showDecor: false,
      framed: true,
      noShadow: true,
    });
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = who === 'zelda' ? '#1d4ed8' : who === 'enes' ? '#b45309' : '#0e7490';
  ctx.font = '900 12px "Nunito", sans-serif';
  const title = who === 'zelda' ? 'Zelda  ⭐' : who === 'enes' ? 'Enes  🦭' : 'Salih  🎲';
  ctx.fillText(title, cardX + 82, cardY + 21);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 13.5px "Nunito", "Segoe UI", "Segoe UI Emoji", sans-serif';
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
  const btnLabel = isLast ? '101 Başlasın! 🎲' : 'Devam →';
  ctx.font = '900 11px "Nunito", sans-serif';
  const btnW = ctx.measureText(btnLabel).width + 22;
  const btnH = 25;
  const btnX = cardX + cardW - btnW - 14;
  const btnY = cardY + cardH - btnH - 10;

  ctx.fillStyle = isLast ? '#16a34a' : '#2563eb';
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
// 5. 3 ÖZEL ANI OBJESİ YEDEK ÇİZİMLERİ (objeler/ yoksa devreye girer)
// =========================================================

export function drawOkeyIstakasiFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 2.5) * 0.06);

  ctx.fillStyle = '#9a5b25';
  ctx.strokeStyle = '#573213';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-18, -6, 36, 15, 4);
  ctx.fill();
  ctx.stroke();

  const tiles = [[-11, '#dc2626', '10'], [0, '#2563eb', '1'], [11, '#d97706', '★']];
  for (const [tx, col, txt] of tiles) {
    ctx.fillStyle = '#fffef7';
    ctx.fillRect(tx - 4.5, -13, 9, 12);
    ctx.fillStyle = col;
    ctx.font = '900 7px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(txt, tx, -7);
  }
  ctx.restore();
}

export function drawYesilAniKartiFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 3) * 0.08);

  ctx.fillStyle = '#bbf7d0';
  ctx.strokeStyle = '#16a34a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-16, -12, 15, 24, 3);
  ctx.roundRect(1, -12, 15, 24, 3);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ef4444';
  ctx.font = '10px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('❤️', -8.5, 0);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(4, -6, 9, 2);
  ctx.fillRect(4, -1, 9, 2);
  ctx.fillRect(4, 4, 7, 2);
  ctx.restore();
}

export function drawKasimpatiBuketiFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 2.8) * 0.08);

  ctx.fillStyle = '#f9a8d4';
  ctx.strokeStyle = '#ec4899';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.lineTo(-13, -3);
  ctx.lineTo(13, -3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  for (const [fx, fy, col] of [[-7, -6, '#fff1f2'], [0, -10, '#fbcfe8'], [7, -6, '#fef08a']]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(fx, fy, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
