import {streetFinish,parkBridge,timberStep,student,knitter,parkBench} from './october_front.js';
import { maple, dorm, friend } from './october.js';
import { oval, box, glow, label } from './may_art.js';
import { seatedShirt } from './wardrobe.js';
import { drawCharacterHead, getStoryObjectImage } from '../assets.js';
import { drawGoldStarfishNecklace } from './player.js';
import { drawDuyguHeadPortrait, drawSalihHeadPortrait } from './okey_minigame.js';

// 6. Bölüm (v2 — "Düzce'ye Dönüş & 6. Ay" — Eylül–Ekim 2026) Sinematik Çizim Motoru:
// - 1. Etap: 22:30 Yıldızlı KYK Kız Yurdu Gecesi -> Altın Sonbahar Sabahı Düzce Kampüsü (cam cepheli fakülteler,
//            Merkezi Derslikler, çınar ağaçları, taş yemekhane merdivenleri, çeşitli 1. sınıflar, örgü sahnesi)
// - 2. Etap: Tuğla + ahşap lambri duvarlı, Edison ampul avizeli, kahve barlı, kara tahta menülü dolu Biscuit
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

  for (let i=0;i<2;i++) {
    ctx.beginPath();
    ctx.moveTo(0,viewH);
    for(let x=0;x<viewW+24;x+=22){
      const phase=(x+camX*(.07+i*.04))*.012;
      ctx.lineTo(x,195+i*30+26*Math.sin(phase)+12*Math.cos(phase*2.3));
    }
    ctx.lineTo(viewW,viewH);
    ctx.fillStyle=i?'#88859a':'#b4adb2';
    ctx.fill();
  }
  // Katman 1: Uzak sonbahar Düzce orman tepeleri (parallax 0.11)
  ctx.fillStyle = '#aa7b69';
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
  ctx.fillStyle = '#c0773a';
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
    maple(ctx,treeX,baseY,'red',.74);
    maple(ctx,treeX+74,baseY,'orange',.47);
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
    for(let j=0;j<8;j++){
      box(ctx,fx+10+j%4*20,farY-fh+12+Math.floor(j/4)*23,11,14,
        (j+seed)%3?'#34445a':'#fbd196a8');
    }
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
    for(let i=0;i<6;i++){
      const dy=(i*17+time*130)%60;
      box(ctx,ax+13+i*19,vitY+dy,1.7,8,'#aff3ff9c');
    }
    glow(ctx,ax+aw/2,vitY+30,76,'#ffab452e');
  }
  const carX=(time*91-camX*.42)%(viewW+150);
  const cx=(carX<0?carX+viewW+150:carX)-85;
  box(ctx,cx,baseY-45,89,23,'#405d75',7);
  box(ctx,cx+18,baseY-59,53,19,'#4b768c',8);
  for(let j=0;j<2;j++){
    box(ctx,cx+23+j*22,baseY-57,19,11,'#9ac5cd',4);
    oval(ctx,cx+18+j*53,baseY-23,9,9,'#162037');
  }
  glow(ctx,cx+86,baseY-36,42,'#ffdd85ac');
  oval(ctx,cx+86,baseY-36,6,3,'#fff2ae');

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
  streetFinish(ctx,p);
}

/**
 * 1. Etap — Gerçekçi Taş/Beton Yemekhane Merdivenleri (metal tırabzan + basamak çizgileri + yapraklar!)
 */
export function drawAutumnStairs(ctx, p) {
  ctx.save();
  box(ctx,p.x,p.y,p.w,p.h,'#69504e');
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

  for(let i=0;i<Math.floor(p.w/24);i++){
    const x=p.x+12+24*i, y=p.y+24+(i*17)%45;
    const phase=(time*1.4+i*.21)%1;
    oval(ctx,x,y,8+4*Math.sin(time+i),2,i%3?'#6dcafe66':'#ffce8177');
    ctx.strokeStyle='rgba(204,239,255,'+(.75*(1-phase))+')';
    ctx.lineWidth=1.2;
    ctx.beginPath();ctx.ellipse(x,y,phase*12,phase*4,0,0,Math.PI*2);ctx.stroke();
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
  streetFinish(ctx,p,time);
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
  streetFinish(ctx,p,time);
}

/**
 * 1. Etap Üst Yol — Yüksek Sonbahar Çınar Dalı Platformu!
 */
export function drawAutumnBranchPlatform(ctx, p, time = 0) {
  ctx.save();
  maple(ctx,p.x+8,p.baseY,'orange',(p.baseY-p.y)/127);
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
  const wallHeight = p.baseY-p.y;
  box(ctx,p.x+9,p.y+10,p.w-18,wallHeight-10,'#d3bda0');
  for(let j=0;j<3;j++){
    const x=p.x+17+j*(p.w-36)/3;
    box(ctx,x,p.y+33,(p.w-42)/3,wallHeight-39,'#6690a3',2);
    box(ctx,x,p.y+35,(p.w-42)/3,5,'#a2d3e0');
    box(ctx,x,p.y+55,(p.w-42)/3,3,'#eddab9');
  }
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
  streetFinish(ctx,p,time);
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
export const drawBridgeStepPlatform = timberStep;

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
  streetFinish(ctx,p,time);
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
// 3. SÜSLER & SAHNE MEKANLARI (KYK YURDU, BISCUIT, DURAK, WAFFLE KITCHEN)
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

export const drawAutumnTree = maple;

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
export const drawKykGirlsDorm = dorm;

/**
 * 2. Etap — Dolu, Sıcacık Biscuit İç Mekanı & 4 Kişilik Eşli 101 Okey Masası!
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

  // Üst BISCUIT ahşap tabela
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
  ctx.fillText('☕ BISCUIT • 101 OKEY', x + w / 2, topY + 24);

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

  friend(ctx,tx-31,y-68,time,true,false,1);
  drawDuyguHeadPortrait(ctx,tx-31,y-87,19,false);
  friend(ctx,tx+31,y-68,time,false,false,1);
  drawSalihHeadPortrait(ctx,tx+31,y-87,19,false,false);

  // ENES (sağ baş — siyah kapüşonlu + gerçek kafa sticker'ı!)
  ctx.fillStyle = '#171922';
  ctx.fillRect(tx + 54, y - 32, 16, 30);
  seatedShirt(ctx,tx+65,y-64,'enes',time,1,'october');
  drawCharacterHead(ctx, 'enes', 'mutlu', tx + 65, y - 85, 21, -1, { showDecor: false });

  // ZELDA (masaya gelince sol sandalyede — kraliyet mavisi ceket + altın deniz yıldızı kolyesi!)
  if (zeldaSeated) {
    ctx.fillStyle = '#1d2d4f';
    ctx.fillRect(tx - 70, y - 32, 16, 30);
    seatedShirt(ctx,tx-65,y-64,'zelda',time,1,'october');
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
export const drawParkBridgeArch = parkBridge;

// Etkileşimli kampüs ve cadde nesneleri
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
  const hy=y-58;
  const stride = obj.guided ? Math.sin(time*14)*5 : obj.walking ? Math.sin(time*7)*2 : 0;
  student(ctx,x,y,time,!isVar1,obj.guided?1:-1,stride,false,obj.guided);
  if (obj.guided) label(ctx,'✔',x,hy-27,19,'#46db98');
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
export function drawFakeIremNpc(ctx,obj,time) {
  parkBench(ctx,obj.x,obj.y);
  knitter(ctx,obj.x+9,obj.y,time,obj.phase==='done',1.19);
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
  const fabric = ctx.createLinearGradient(3,-15,19,15);
  fabric.addColorStop(0,'#fff1ea');
  fabric.addColorStop(.42,mainCol);
  fabric.addColorStop(1,'#752553');
  ctx.fillStyle = fabric;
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

  const hy = footY-55;
  student(ctx,cx,footY,time,h.color==='#0f766e',dir,stride,true,false);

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
export function drawHeadwindOverlay(ctx, viewW, viewH, windState, time, messageVisible = false) {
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
  const py = messageVisible ? 125 : 76;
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
 * 2. Etap Biscuit Giriş Diyaloğu Alt Kartı (Zelda -> Enes -> Salih çakışmasız!)
 */
export function drawBeciIntroCard(ctx, viewW, viewH, state) {
  if (!state || !state.active) return;
  const line = state.lines[state.index];
  if (!line) return;

  ctx.save();
  const who = line.speaker;
  const cardW = Math.min(viewW - 28, 730);
  const cardH = 115;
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
  ctx.font = '800 17px "Nunito", "Segoe UI", "Segoe UI Emoji", sans-serif';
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
  rows.slice(0, 3).forEach((r, idx) => ctx.fillText(r, cardX + 82, cardY + 42 + idx * 21));

  const isLast = state.index === state.lines.length - 1;
  const btnLabel = isLast ? '101 Başlasın! 🎲' : 'Devam →';
  ctx.font = '900 14px "Nunito", sans-serif';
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
