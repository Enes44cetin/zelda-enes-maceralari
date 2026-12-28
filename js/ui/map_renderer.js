import { seatedShirt } from '../engine/wardrobe.js';
import { drawCharacterHead } from '../assets.js';
import { drawGoldStarfishNecklace } from '../engine/player.js';

// Tam ekran, 2480px genişliğinde 4 mevsimli panoramik "8 Aylık Masalsı Yol Haritası" çizim motoru:
// - Soldan sağa kesintisiz mevsim geçişi (Nisan akşamı -> Mayıs yağmuru -> Haziran festivali ->
//   Temmuz güneşi -> Ağustos yeşili -> Sonbahar -> Kasım lambası -> Aralık karlı yılbaşı)
// - Organik S-kıvrımlı taşlı patika (tamamlanan kısım altın-mercan parlar)
// - Her bir durağa özel hareketli mini simgeler
// - Patika boyunca pıtı pıtı sekerek yürüyen Zelda & Enes mini avatarları!

export const MAP_WORLD_W = 2480;
export const MAP_WORLD_H = 420;

const labelWidthCache = new Map();

export const MAP_NODES = [
  { id: 1, x: 210, y: 274 },  // 1. İlk Buluşma (Nisan)
  { id: 2, x: 500, y: 184 },  // 2. Zelda'nın Doğum Günü (Mayıs)
  { id: 3, x: 795, y: 278 },  // 3. DÜFEST & 4 Haziran (Haziran)
  { id: 4, x: 1090, y: 182 }, // 4. Denizkızı'nın Yazı (Temmuz)
  { id: 5, x: 1385, y: 276 }, // 5. Göynük & Kuma Savaşları (Ağustos)
  { id: 6, x: 1680, y: 184 }, // 6. Düzce'ye Dönüş & 6. Ay (Eylül-Ekim)
  { id: 7, x: 1970, y: 278 }, // 7. Vize Kaosu & Yastık (Kasım)
  { id: 8, x: 2255, y: 186 }, // 8. Yılbaşı Finali (Aralık)
];

/**
 * 0..(MAP_NODES.length - 1) arasındaki kesirli konumdan organik S-kıvrımı üzerinde (x, y) döndürür.
 */
export function sampleMapPath(pathPos) {
  const clamped = Math.max(0, Math.min(MAP_NODES.length - 1, pathPos));
  const i = Math.min(MAP_NODES.length - 2, Math.floor(clamped));
  const t = clamped - i;

  const p0 = MAP_NODES[i];
  const p1 = MAP_NODES[i + 1];
  const midX = (p0.x + p1.x) / 2;
  const cx1 = midX;
  const cy1 = p0.y;
  const cx2 = midX;
  const cy2 = p1.y;

  const u = 1 - t;
  const x = u * u * u * p0.x + 3 * u * u * t * cx1 + 3 * u * t * t * cx2 + t * t * t * p1.x;
  const y = u * u * u * p0.y + 3 * u * u * t * cy1 + 3 * u * t * t * cy2 + t * t * t * p1.y;
  return { x, y };
}

export function renderPanoramicMap(
  ctx,
  { viewW, viewH, camX, scale, time, levelsMeta, save, selectedId, avatarPos, avatarHop, avatarFacing }
) {
  const worldH = MAP_WORLD_H;

  ctx.save();
  ctx.scale(scale, scale);

  // Dikey olarak sahneyi tam doldur (ekran en-boy oranına göre hafif yukarı/aşağı nefes alanı)
  const logicalViewH = viewH / scale;
  const yOffset = Math.max(0, (logicalViewH - worldH) * 0.5);

  // 1. 4 Mevsim Kesintisiz Panoramik Gökyüzü (kamera ile kayar)
  ctx.save();
  ctx.translate(-camX, 0);

  const skyGrad = ctx.createLinearGradient(0, 0, MAP_WORLD_W, 0);
  skyGrad.addColorStop(0.0, '#3a356e');   // 1. Nisan akşamı mor-lacivert
  skyGrad.addColorStop(0.16, '#264473');  // 2. Mayıs yağmurlu sahil gecesi
  skyGrad.addColorStop(0.32, '#d87e82');  // 3. Haziran DÜFEST gün batımı
  skyGrad.addColorStop(0.45, '#59b9e6');  // 4. Temmuz güneşli Sinop yazı
  skyGrad.addColorStop(0.58, '#83d4c4');  // 5. Ağustos yeşil Göynük
  skyGrad.addColorStop(0.71, '#f0a773');  // 6. Eylül-Ekim sonbahar
  skyGrad.addColorStop(0.84, '#6d5478');  // 7. Kasım akşam lambası
  skyGrad.addColorStop(1.0, '#1f365e');   // 8. Aralık karlı yılbaşı
  ctx.fillStyle = skyGrad;
  ctx.fillRect(camX - 10, 0, viewW / scale + 20, logicalViewH + 10);

  // Üstten alta yumuşak ufuk aydınlığı
  const horizonGrad = ctx.createLinearGradient(0, 0, 0, logicalViewH);
  horizonGrad.addColorStop(0, 'rgba(18, 22, 48, 0.22)');
  horizonGrad.addColorStop(0.58, 'rgba(255, 240, 225, 0.12)');
  horizonGrad.addColorStop(1, 'rgba(255, 236, 214, 0.26)');
  ctx.fillStyle = horizonGrad;
  ctx.fillRect(camX - 10, 0, viewW / scale + 20, logicalViewH + 10);

  ctx.translate(0, yOffset);

  // 2. Arka Plan Katmanlı Tepeler & Mevsimsel Arazi Şeridi
  drawSeasonalTerrain(ctx, logicalViewH, time);

  // 3. 8 Durağa Özel Hareketli Mini Simgeler & Mevsimsel Efektler (ekran görünürlük filtreli!)
  const logicalViewW = viewW / scale;
  drawWayside(ctx,camX,logicalViewW);
  drawStopLandmarks(ctx, time, camX, logicalViewW);

  // 4. Organik S-Kıvrımlı Yol (tamamlanan/açık kısım altın-mercan parlar!)
  drawOrganicPath(ctx, levelsMeta, save);

  // 5. 8 Durak Düğümleri (ekran görünürlük filtreli & etiket genişliği önbellekli!)
  drawStopNodes(ctx, levelsMeta, save, selectedId, time, camX, logicalViewW);

  // 6. Patikada Yürüyen/Seken Zelda & Enes Mini Avatarları!
  drawWalkingAvatars(ctx, avatarPos, avatarHop, avatarFacing, time);

  ctx.restore();
  ctx.restore();
}

function drawSeasonalTerrain(ctx, logicalViewH, time) {
  const bottom = Math.max(MAP_WORLD_H + 80, logicalViewH + 40);

  // Uzak tepeler (kesintisiz mevsim renk geçişli)
  const farGrad = ctx.createLinearGradient(0, 0, MAP_WORLD_W, 0);
  farGrad.addColorStop(0.0, 'rgba(54, 48, 102, 0.52)');
  farGrad.addColorStop(0.18, 'rgba(34, 68, 114, 0.56)');
  farGrad.addColorStop(0.34, 'rgba(130, 82, 108, 0.45)');
  farGrad.addColorStop(0.48, 'rgba(72, 166, 178, 0.44)');
  farGrad.addColorStop(0.6, 'rgba(92, 178, 128, 0.56)');
  farGrad.addColorStop(0.75, 'rgba(202, 122, 78, 0.5)');
  farGrad.addColorStop(0.88, 'rgba(94, 72, 108, 0.52)');
  farGrad.addColorStop(1.0, 'rgba(182, 212, 238, 0.55)');

  ctx.fillStyle = farGrad;
  ctx.beginPath();
  ctx.moveTo(0, bottom);
  for (let x = 0; x <= MAP_WORLD_W; x += 40) {
    const y = 210 - Math.sin(x * 0.0045) * 32 - Math.cos(x * 0.009) * 14;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(MAP_WORLD_W, bottom);
  ctx.closePath();
  ctx.fill();

  // Yakın zemin ovaları (4 mevsim geçişi)
  const groundGrad = ctx.createLinearGradient(0, 0, MAP_WORLD_W, 0);
  groundGrad.addColorStop(0.0, '#4f4e7d');
  groundGrad.addColorStop(0.18, '#366596');
  groundGrad.addColorStop(0.32, '#73a884');
  groundGrad.addColorStop(0.45, '#46b5d8');
  groundGrad.addColorStop(0.58, '#6cc48c');
  groundGrad.addColorStop(0.72, '#e2a168');
  groundGrad.addColorStop(0.85, '#b67d69');
  groundGrad.addColorStop(1.0, '#e8f4ff');

  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, bottom);
  for (let x = 0; x <= MAP_WORLD_W; x += 36) {
    const y = 278 - Math.sin(x * 0.0062 + 1.2) * 20;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(MAP_WORLD_W, bottom);
  ctx.closePath();
  ctx.fill();

  // Parlayan gece yıldızları (Nisan, Mayıs & Aralık gökyüzünde)
  const starZones = [
    { minX: 30, maxX: 640 },
    { minX: 1860, maxX: 2450 },
  ];
  for (const z of starZones) {
    for (let i = 0; i < 16; i++) {
      const sx = z.minX + ((i * 89 + 23) % (z.maxX - z.minX));
      const sy = 56 + ((i * 47) % 86);
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 2.4 + i * 1.5));
      ctx.fillStyle = `rgba(255, 250, 224, ${(a * 0.85).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, i % 3 === 0 ? 2.1 : 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// Yol kenarında ekrana giren küçük korular ve kıyıdaki yansımalar.
function drawWayside(ctx,left,width) {
  ctx.save();
  for (let i=0; i<48; i++) {
    const x=22+i*52+12*Math.sin(i*3);
    if (x<left-40 || x>left+width+40) continue;
    const y=336+31*Math.sin(i*1.7);
    const sea=(x>372 && x<610) || (x>930 && x<1210);
    if (sea) {
      ctx.fillStyle='#c1f7ff65';
      for(let j=0;j<3;j++) ctx.fillRect(x+j*12,y+j*11,28-j*7,2);
      continue;
    }
    if (MAP_NODES.some(node => Math.abs(x-node.x)<85)) continue;
    const winter=x>2060;
    const autumn=x>1540 && !winter;
    const radius=12+6*Math.cos(i*2.6);
    ctx.fillStyle='#36245744';
    ctx.beginPath();
    ctx.ellipse(x,y,1.4*radius,4,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle='#604254';
    ctx.fillRect(x-2,y-21,4,21);
    for(let j=0;j<3;j++) {
      ctx.fillStyle=(winter ? ['#42617b','#96bfd2','#fffafa'] :
        autumn ? ['#ae5350','#e8794f','#ffc35b'] :
        x<650 ? ['#27315a','#554a86','#91659f'] : ['#296857','#378d6e','#88d16d'])[j];
      ctx.beginPath();
      ctx.arc(x-j,y-17-j*radius*.46,radius*(1-j*.12),0,Math.PI*2);
      ctx.fill();
    }
    ctx.fillStyle=winter ? '#fff' : '#ffda8a';
    for(let j=0;j<4;j++) {
      ctx.beginPath();
      ctx.arc(x-18+j*11,y+9+6*Math.sin(j+i),2,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawStopLandmarks(ctx, time, camX = 0, logicalViewW = MAP_WORLD_W) {
  const minX = camX - 180;
  const maxX = camX + logicalViewW + 180;
  const visible = (x0, x1) => x1 >= minX && x0 <= maxX;

  // --- 1. DURAK (Nisan — x: 210): Minik Galata Kulesi + parlayan pembe-mor DM ışıkları ---
  if (visible(90, 340)) {
    const gx = 132;
    const gy = 250;
    ctx.save();
    ctx.fillStyle = '#332959';
    ctx.fillRect(gx - 12, gy - 62, 24, 62);
    ctx.fillStyle = '#241c44';
    ctx.beginPath();
    ctx.moveTo(gx - 14, gy - 62);
    ctx.lineTo(gx, gy - 90);
    ctx.lineTo(gx + 14, gy - 62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe599';
    ctx.fillRect(gx - 6, gy - 54, 4, 7);
    ctx.fillRect(gx + 2, gy - 54, 4, 7);
    ctx.fillRect(gx - 3, gy - 32, 6, 9);

    // Parlayan pembe-mor DM ışıkları (minik süzülen baloncuklar)
    for (let i = 0; i < 3; i++) {
      const bob = Math.sin(time * 3 + i * 1.8) * 5;
      const dx = 258 + i * 24;
      const dy = 204 - i * 14 + bob;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(244, 114, 182, 0.85)' : 'rgba(192, 132, 252, 0.85)';
      ctx.beginPath();
      ctx.roundRect(dx - 11, dy - 7, 22, 14, 7);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(dx - 4, dy, 1.4, 0, Math.PI * 2);
      ctx.arc(dx, dy, 1.4, 0, Math.PI * 2);
      ctx.arc(dx + 4, dy, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- 2. DURAK (Mayıs — x: 500): Dalgalanan Karasu denizi + damla döken animasyonlu bulut ---
  if (visible(350, 660)) {
    ctx.save();
    // Karasu sahil dalgaları
    ctx.fillStyle = 'rgba(42, 108, 168, 0.72)';
    ctx.beginPath();
    ctx.moveTo(360, 390);
    for (let x = 360; x <= 650; x += 20) {
      const wy = 320 + Math.sin(x * 0.04 + time * 2.6) * 5;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(650, 390);
    ctx.closePath();
    ctx.fill();

    // Yağmur bulutu + animasyonlu ince damlalar
    const cx = 445 + Math.sin(time * 0.9) * 8;
    const cy = 96;
    ctx.fillStyle = 'rgba(218, 234, 250, 0.92)';
    ctx.beginPath();
    ctx.arc(cx - 16, cy + 4, 15, 0, Math.PI * 2);
    ctx.arc(cx + 2, cy - 3, 19, 0, Math.PI * 2);
    ctx.arc(cx + 20, cy + 4, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(190, 232, 255, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (let d = 0; d < 5; d++) {
      const cycle = (time * 1.6 + d * 0.22) % 1;
      const rx = cx - 18 + d * 10;
      const ry = cy + 16 + cycle * 44;
      ctx.globalAlpha = 1 - cycle;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + 8);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 3. DURAK (Haziran — x: 795): Sallanan festival bayrakları + yükselen kırmızı kalpli balon ---
  if (visible(680, 920)) {
    ctx.save();
    const sway = Math.sin(time * 2.5) * 4;
    ctx.strokeStyle = 'rgba(255, 245, 230, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(695, 134);
    ctx.quadraticCurveTo(795, 154 + sway, 895, 132);
    ctx.stroke();

    const flagCols = ['#ff6b8b', '#ffd55a', '#5fb4f2', '#a78bfa', '#ff9f68', '#7ae582'];
    for (let f = 0; f < 6; f++) {
      const u = (f + 0.5) / 6;
      const fx = 695 + u * 200;
      const fy = (1 - u) * (1 - u) * 134 + 2 * (1 - u) * u * (154 + sway) + u * u * 132;
      ctx.fillStyle = flagCols[f % flagCols.length];
      ctx.beginPath();
      ctx.moveTo(fx - 9, fy);
      ctx.lineTo(fx + 9, fy);
      ctx.lineTo(fx, fy + 16);
      ctx.closePath();
      ctx.fill();
    }

    // Yükselen minik kırmızı kalpli balon
    const bCycle = (time * 0.28) % 1;
    const bx = 858 + Math.sin(time * 2.2) * 8;
    const by = 250 - bCycle * 135;
    ctx.globalAlpha = Math.sin(bCycle * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(bx, by + 9);
    ctx.lineTo(bx - 2, by + 26);
    ctx.stroke();
    ctx.fillStyle = '#ef3e5b';
    ctx.beginPath();
    ctx.moveTo(bx, by + 9);
    ctx.bezierCurveTo(bx - 12, by + 1, bx - 11, by - 9, bx - 5, by - 9);
    ctx.bezierCurveTo(bx - 1.5, by - 9, bx, by - 6, bx, by - 4);
    ctx.bezierCurveTo(bx, by - 6, bx + 1.5, by - 9, bx + 5, by - 9);
    ctx.bezierCurveTo(bx + 11, by - 9, bx + 12, by + 1, bx, by + 9);
    ctx.fill();
    ctx.restore();
  }

  // --- 4. DURAK (Temmuz — x: 1090): Parlayan yaz güneşi + Sinop sahil dalgaları ---
  if (visible(960, 1240)) {
    ctx.save();
    const sx = 1135;
    const sy = 96;
    const pulse = Math.sin(time * 2) * 4;
    ctx.fillStyle = 'rgba(255, 244, 178, 0.36)';
    ctx.beginPath();
    ctx.arc(sx, sy, 36 + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff199';
    ctx.beginPath();
    ctx.arc(sx, sy, 21, 0, Math.PI * 2);
    ctx.fill();

    // Turkuaz Sinop sahil dalgaları
    ctx.strokeStyle = 'rgba(235, 252, 255, 0.75)';
    ctx.lineWidth = 2.2;
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      for (let x = 975; x <= 1220; x += 18) {
        const wy = 312 + r * 18 + Math.sin(x * 0.05 + time * 2.8 + r) * 4;
        if (x === 975) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 5. DURAK (Ağustos — x: 1385): Göynük konak çatıları + yeşil tepeler ---
  if (visible(1270, 1500)) {
    ctx.save();
    for (const [kx, ky, sc] of [[1310, 248, 0.9], [1448, 224, 1.05]]) {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#fff5e6';
      ctx.strokeStyle = '#8b5e3c';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-16, -24, 32, 24);
      ctx.strokeRect(-16, -24, 32, 24);
      // Kiremit konak çatısı
      ctx.fillStyle = '#d96b4e';
      ctx.beginPath();
      ctx.moveTo(-21, -24);
      ctx.lineTo(0, -40);
      ctx.lineTo(21, -24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#6e452e';
      ctx.fillRect(-10, -17, 6, 7);
      ctx.fillRect(4, -17, 6, 7);
      ctx.restore();
    }
    ctx.restore();
  }

  // --- 6 & 7. DURAKLAR (Sonbahar & Kasım — x: 1680 & 1970): Süzülen sonbahar yaprakları + sıcak lamba ışığı ---
  if (visible(1540, 2120)) {
    ctx.save();
    // Süzülen sonbahar yaprakları
    const leafCols = ['#e87a5d', '#f5b855', '#d95d39'];
    for (let l = 0; l < 10; l++) {
      const cycle = (time * 0.25 + l * 0.17) % 1;
      const lx = 1560 + l * 48 + Math.sin(time * 2.2 + l * 1.4) * 14;
      const ly = 84 + cycle * 215;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(time * 1.8 + l);
      ctx.fillStyle = leafCols[l % leafCols.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 7. Durak (Kasım): Sıcak lamba ışığı (vize akşamı atmosferi!)
    const lx = 2046;
    const ly = 248;
    ctx.fillStyle = '#332d48';
    ctx.fillRect(lx - 2.5, ly - 64, 5, 64);
    const glow = 0.8 + 0.2 * Math.sin(time * 3);
    const halo = ctx.createRadialGradient(lx, ly - 66, 4, lx, ly - 66, 52);
    halo.addColorStop(0, `rgba(255, 224, 140, ${(0.58 * glow).toFixed(2)})`);
    halo.addColorStop(1, 'rgba(255, 195, 110, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(lx, ly - 66, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(lx, ly - 66, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- 8. DURAK (Aralık — x: 2255): Sıcak ışıklı Yılbaşı çam ağacı + SADECE bu bölgede yağan kar! ---
  if (visible(2100, 2480)) {
    ctx.save();
    const tx = 2348;
    const ty = 258;

    // Süslü Yılbaşı Çam Ağacı
    ctx.fillStyle = '#7c523b';
    ctx.fillRect(tx - 6, ty - 14, 12, 16);
    ctx.fillStyle = '#257a5c';
    ctx.beginPath();
    ctx.moveTo(tx - 32, ty - 12);
    ctx.lineTo(tx, ty - 52);
    ctx.lineTo(tx + 32, ty - 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#329672';
    ctx.beginPath();
    ctx.moveTo(tx - 25, ty - 34);
    ctx.lineTo(tx, ty - 72);
    ctx.lineTo(tx + 25, ty - 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#41b088';
    ctx.beginPath();
    ctx.moveTo(tx - 18, ty - 56);
    ctx.lineTo(tx, ty - 88);
    ctx.lineTo(tx + 18, ty - 56);
    ctx.closePath();
    ctx.fill();

    // Tepede parlayan altın yıldız + süs ışıkları
    const tw = 0.75 + 0.25 * Math.sin(time * 4.5);
    ctx.fillStyle = `rgba(255, 224, 110, ${(0.4 * tw).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(tx, ty - 92, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(tx, ty - 92, 6, 0, Math.PI * 2);
    ctx.fill();

    for (const [ox, oy, col] of [
      [-11, -24, '#ff6b8b'],
      [10, -20, '#ffd55a'],
      [-8, -46, '#7dd3fc'],
      [9, -42, '#ff8eb3'],
      [0, -66, '#fef08a'],
    ]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(tx + ox, ty + oy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // SADECE 8. durak bölgesinde (x: 2110..2460) yavaşça süzülen kar taneleri!
    for (let s = 0; s < 26; s++) {
      const cycle = (time * 0.16 + s * 0.13) % 1;
      const sx = 2115 + ((s * 67) % 345) + Math.sin(time * 1.4 + s) * 10;
      const sy = 50 + cycle * 320;
      const a = Math.sin(cycle * Math.PI) * 0.92;
      ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.8 + (s % 3) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawOrganicPath(ctx, levelsMeta, save) {
  const traceSegment = (fromIdx, toIdx) => {
    ctx.beginPath();
    ctx.moveTo(MAP_NODES[fromIdx].x, MAP_NODES[fromIdx].y);
    for (let i = fromIdx; i < toIdx; i++) {
      const p0 = MAP_NODES[i];
      const p1 = MAP_NODES[i + 1];
      const midX = (p0.x + p1.x) / 2;
      ctx.bezierCurveTo(midX, p0.y, midX, p1.y, p1.x, p1.y);
    }
  };

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Dış yumuşak beyaz kenar
  traceSegment(0, MAP_NODES.length - 1);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 22;
  ctx.stroke();

  // Soluk kilitli taşlı patika
  traceSegment(0, MAP_NODES.length - 1);
  ctx.strokeStyle = 'rgba(176, 192, 214, 0.85)';
  ctx.lineWidth = 10;
  ctx.setLineDash([12, 12]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Açık / tamamlanmış bölümler arası sıcak altın-mercan parlayan patika!
  let maxOpenIndex = 0;
  levelsMeta.forEach((lvl, idx) => {
    const isOpen = lvl.id <= save.unlockedLevel || Boolean(lvl.forceUnlocked);
    if (isOpen && lvl.ready) maxOpenIndex = Math.max(maxOpenIndex, idx);
  });

  if (maxOpenIndex > 0) {
    traceSegment(0, maxOpenIndex);
    ctx.strokeStyle = 'rgba(255, 195, 115, 0.42)';
    ctx.lineWidth = 18;
    ctx.stroke();

    const activeGrad = ctx.createLinearGradient(MAP_NODES[0].x, 0, MAP_NODES[maxOpenIndex].x, 0);
    activeGrad.addColorStop(0, '#ff8f7d');
    activeGrad.addColorStop(0.5, '#ffb76b');
    activeGrad.addColorStop(1, '#ffd55a');
    traceSegment(0, maxOpenIndex);
    ctx.strokeStyle = activeGrad;
    ctx.lineWidth = 10;
    ctx.stroke();
  }

  ctx.restore();
}

function drawStopNodes(ctx, levelsMeta, save, selectedId, time, camX = 0, logicalViewW = MAP_WORLD_W) {
  const minX = camX - 160;
  const maxX = camX + logicalViewW + 160;
  levelsMeta.forEach((lvl, idx) => {
    const pos = MAP_NODES[idx];
    if (!pos || pos.x < minX || pos.x > maxX) return;

    const isUnlocked = lvl.ready && (lvl.id <= save.unlockedLevel || Boolean(lvl.forceUnlocked));
    const isCompleted = Boolean(save.completed[lvl.id]);
    const isSelected = lvl.id === selectedId;
    const stars = Number(save.stars[lvl.id] || 0);
    const r = 27;

    ctx.save();

    // Seçili durakta nefes alan parlak hale
    if (isSelected) {
      const pulse = 34 + Math.sin(time * 4.5) * 4.5;
      ctx.fillStyle = 'rgba(255, 240, 175, 0.42)';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // Alt yumuşak gölge
    ctx.fillStyle = 'rgba(24, 28, 52, 0.25)';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y + 4, r + 2, 0, Math.PI * 2);
    ctx.fill();

    // Ana durak dairesi
    const grad = ctx.createLinearGradient(pos.x - r, pos.y - r, pos.x + r, pos.y + r);
    if (!isUnlocked) {
      grad.addColorStop(0, '#cbd5e1');
      grad.addColorStop(1, '#94a3b8');
    } else if (isCompleted) {
      grad.addColorStop(0, '#5cc9b8');
      grad.addColorStop(1, '#3b97c2');
    } else if (!lvl.ready) {
      grad.addColorStop(0, '#a5b4fc');
      grad.addColorStop(1, '#818cf8');
    } else {
      grad.addColorStop(0, '#ff9d7e');
      grad.addColorStop(1, '#ff6d8d');
    }

    ctx.fillStyle = grad;
    ctx.strokeStyle = isSelected ? '#fff2a6' : '#ffffff';
    ctx.lineWidth = isSelected ? 4.2 : 3.2;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isCompleted || isSelected) {
      ctx.save();
      ctx.translate(pos.x + 23, pos.y - 16);
      ctx.beginPath();
      ctx.arc(0,0,11,0,Math.PI*2);
      ctx.fillStyle = isCompleted ? '#15866e' : '#dc486c';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fff5dc';
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText(isCompleted ? '✓' : '♥',0,1);
      ctx.restore();
    }

    // İç numara veya kilit ikonu
    ctx.fillStyle = '#ffffff';
    ctx.font = isUnlocked ? '900 20px "Nunito", sans-serif' : '18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isUnlocked ? String(lvl.id) : '🔒', pos.x, pos.y + 1);

    // Üstte 0-3 anı yıldızı (veya hazır değilse ay/yakında etiketi)
    if (isUnlocked && lvl.ready) {
      ctx.font = '15px sans-serif';
      for (let s = 0; s < 3; s++) {
        const sx = pos.x + (s - 1) * 18;
        const sy = pos.y - r - 14 - (s === 1 ? 3 : 0);
        ctx.globalAlpha = s < stars ? 1 : 0.34;
        ctx.fillText(s < stars ? '⭐' : '☆', sx, sy);
      }
      ctx.globalAlpha = 1;
    } else if (!lvl.ready) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.roundRect(pos.x - 32, pos.y - r - 23, 64, 17, 9);
      ctx.fill();
      ctx.fillStyle = '#535878';
      ctx.font = '800 9.5px "Nunito", sans-serif';
      ctx.fillText(lvl.shortMonth || 'Yakında', pos.x, pos.y - r - 14);
    }

    // Altta şık okunaklı durak ismi kapsülü (genişlik önbellekli!)
    ctx.font = '800 12.5px "Nunito", "Segoe UI", sans-serif';
    const label = lvl.mapTitle;
    let lw = labelWidthCache.get(label);
    if (!lw) {
      lw = Math.max(82, ctx.measureText(label).width + 20);
      labelWidthCache.set(label, lw);
    }
    const lh = 24;
    const ly = pos.y + r + 8;

    ctx.fillStyle = isSelected ? 'rgba(255, 252, 238, 0.98)' : 'rgba(255, 252, 248, 0.92)';
    ctx.strokeStyle = isSelected ? '#ff9878' : 'rgba(255, 255, 255, 0.95)';
    ctx.lineWidth = isSelected ? 2.2 : 1.5;
    ctx.beginPath();
    ctx.roundRect(pos.x - lw / 2, ly, lw, lh, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#2d2c48';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, pos.x, ly + lh / 2 + 0.5);

    ctx.restore();
  });
}

function drawWalkingAvatars(ctx, avatarPos, avatarHop, facing, time) {
  const base = sampleMapPath(avatarPos);
  const idleBob = Math.sin(time * 3.8) * 1.6;
  const hopY = avatarHop * 11;
  // Durakta beklerken yıldızları ve etiketi kapatmamak için durağın sol yanında yan yana dururlar;
  // yürürken patikanın tam üstünde pıtı pıtı sekerler!
  const isWalking = avatarHop > 0.08;
  const sideShift = isWalking ? 0 : -46;

  const members = [
    { charId: 'zelda', ox: sideShift - 12, oy: -12 - hopY - idleBob },
    { charId: 'enes', ox: sideShift + 12, oy: -12 - hopY + idleBob * 0.8 },
  ];

  for (const m of members) {
    const cx = base.x + m.ox;
    const cy = base.y + m.oy;


    ctx.save();
    // Minik gölge
    ctx.fillStyle = 'rgba(24, 28, 52, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, base.y + 10, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    seatedShirt(ctx,cx,cy+9,m.charId,time,.51);
    if(m.charId==='zelda') {
      drawGoldStarfishNecklace(ctx,cx,cy+10.2,time,.54,
        isWalking ? -facing*(.7+avatarHop*.9) : 0);
    }

    // Şeffaf kafa sticker'ı (yürürken hafif sevimli eğim!)
    drawCharacterHead(ctx, m.charId, 'mutlu', cx, cy - 1.5, 12.6, facing, {
      showDecor: false,
      mirrorWithFacing: false,
      headTilt: isWalking ? facing * 0.08 : 0,
    });
    ctx.restore();
  }
}
