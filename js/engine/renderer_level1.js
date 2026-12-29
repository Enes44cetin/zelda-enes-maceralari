import {wrapText as messageRows} from './story_card.js';
import { drawCharacterHead } from '../assets.js';

// 1. Bölüm ("İlk Buluşma") — Gelişmiş Bağımsız Oyun Görsel Motoru:
// - Bölgeye özel 4 ayrı zemin dokusu: Düzce taş kaldırımı + çimen (april_road),
//   Boğaz sahil rıhtımı + korkuluk (bosphorus_quay), Mackbear ahşap veranda (cafe_deck),
//   30 Nisan gece yolu (dorm_night_path).
// - Dinamik yaylanan & ✓✓ (görüldü) işaretli kayan Instagram DM platformları.
// - Psikopat Kaz ("VAK!" kanat çırpan sinirli devriye), Ortaköy Kumpir Tezgahı & Esnafı,
//   Boğaz Vapuru & baca buharı yükselme sütunu, Gerçek Marmaray Treni vagonu,
//   Görkemli Yıldız Sarayı + süs havuzu + kamera flaşlı Story noktası,
//   Mackbear verandası, dönüş otobüsü ve 30 Nisan WhatsApp geçidi.

// =========================================================
// 1. PARALLAX ARKA PLANLAR (DÜZCE, IŞIL IŞIL BOĞAZ & GECE)
// =========================================================

export function drawDuzceDormsParallax(ctx, viewW, viewH, camX, time, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Uzak akşam tepeleri (parallax 0.14)
  ctx.fillStyle = '#252652';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 40; x += 40) {
    const wx = x + camX * 0.14;
    const y = viewH - 165 - Math.sin(wx * 0.0038) * 32 - Math.cos(wx * 0.008) * 12;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Orta katman: Düzce yurt binaları & sıcak ışıklı pencereler (parallax 0.25)
  const baseLine = viewH - 72;
  const span = 270;
  const wallTones = ['#2d2f5e', '#353266', '#28315c'];
  const roofTones = ['#483a72', '#523e75', '#3e4273'];

  for (let i = -1; i < Math.ceil(viewW / span) + 2; i++) {
    const seed = Math.floor((camX * 0.25) / span) + i;
    const x = seed * span - camX * 0.25;
    const variant = Math.abs(seed) % 3;
    const bw = 114 + variant * 18;
    const bh = 86 + ((Math.abs(seed * 31) % 3) * 18);

    ctx.fillStyle = wallTones[variant];
    ctx.beginPath();
    ctx.roundRect(x, baseLine - bh, bw, bh + 18, [6, 6, 0, 0]);
    ctx.fill();

    ctx.fillStyle = roofTones[variant];
    ctx.beginPath();
    ctx.moveTo(x - 6, baseLine - bh);
    ctx.lineTo(x + 12, baseLine - bh - 16);
    ctx.lineTo(x + bw - 12, baseLine - bh - 16);
    ctx.lineTo(x + bw + 6, baseLine - bh);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#191c413d';
    ctx.fillRect(x, baseLine - bh, bw, 6);
    ctx.fillRect(x + bw - 8, baseLine - bh, 8, bh);
    ctx.fillStyle = '#675786';
    ctx.fillRect(x + 21, baseLine - bh - 24, 12, 15);
    ctx.fillRect(x + 18, baseLine - bh - 25, 18, 4);
    const cols = Math.floor((bw - 20) / 22);
    const rows = Math.min(4, Math.floor((bh - 18) / 20));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = Math.abs(seed * 17 + r * 7 + c * 13);
        const isLit = hash % 5 !== 0;
        const wx = x + 13 + c * 22;
        const wy = baseLine - bh + 12 + r * 20;
        if (isLit) {
          const glow = 0.72 + 0.18 * Math.sin(time * 1.9 + hash);
          ctx.fillStyle =
            hash % 4 === 0
              ? `rgba(244, 178, 226, ${(glow * 0.82).toFixed(2)})`
              : `rgba(255, 224, 152, ${(glow * 0.88).toFixed(2)})`;
        } else {
          ctx.fillStyle = 'rgba(26, 28, 58, 0.75)';
        }
        ctx.beginPath();
        ctx.roundRect(wx, wy, 12, 13, 2);
        ctx.fill();
        ctx.fillStyle = '#2c224878';
        ctx.fillRect(wx + 5, wy, 1, 13);
        if (hash % 3 === 0) ctx.fillRect(wx, wy, 4, 13);
        ctx.fillStyle = '#827198';
        ctx.fillRect(wx - 2, wy + 13, 16, 1.6);
      }
    }

    // Yurt önü koyu akşam ağacı silüeti
    const tx = x + bw + 34;
    ctx.fillStyle = '#1d2247';
    ctx.fillRect(tx - 4, baseLine - 28, 8, 36);
    ctx.beginPath();
    ctx.arc(tx, baseLine - 40, 22, 0, Math.PI * 2);
    ctx.arc(tx - 14, baseLine - 30, 15, 0, Math.PI * 2);
    ctx.arc(tx + 14, baseLine - 30, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawIstanbulSunsetParallax(ctx, viewW, viewH, camX, time, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // 1. Katman (Uzak — parallax 0.12): Işıl ışıl Boğaziçi Köprüsü!
  const bridgeSpan = 740;
  const bridgeBaseY = viewH - 102;
  const startIdx = Math.floor((camX * 0.12) / bridgeSpan) - 1;

  for (let idx = startIdx; idx <= startIdx + 2; idx++) {
    const bx = idx * bridgeSpan - camX * 0.12 + 60;
    const t1 = bx + 90;
    const t2 = bx + 485;
    const towerTopY = bridgeBaseY - 138;

    // Köprü kuleleri (sıcak mor-lacivert + altın ışık vurgusu)
    for (const tx of [t1, t2]) {
      ctx.fillStyle = 'rgba(72, 42, 88, 0.78)';
      ctx.fillRect(tx - 7, towerTopY, 14, 154);
      ctx.fillStyle = 'rgba(255, 226, 165, 0.45)';
      ctx.fillRect(tx - 2, towerTopY + 6, 4, 122);
      ctx.fillStyle = 'rgba(72, 42, 88, 0.85)';
      ctx.fillRect(tx - 12, towerTopY + 26, 24, 5);
      ctx.fillRect(tx - 12, towerTopY + 66, 24, 5);

      const blink = 0.55 + 0.45 * Math.sin(time * 3.5 + tx);
      ctx.fillStyle = `rgba(255, 118, 128, ${blink.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(tx, towerTopY - 4, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Köprü tabliyesi
    ctx.fillStyle = 'rgba(66, 38, 82, 0.82)';
    ctx.fillRect(bx - 40, bridgeBaseY - 22, 660, 8);

    // Işıl ışıl ana asma kabloları (gün batımı altın-pembe LED parıltılı!)
    ctx.strokeStyle = 'rgba(255, 224, 158, 0.78)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx - 30, bridgeBaseY - 22);
    ctx.quadraticCurveTo(t1 - 45, bridgeBaseY - 58, t1, towerTopY + 4);
    ctx.quadraticCurveTo((t1 + t2) / 2, bridgeBaseY - 18, t2, towerTopY + 4);
    ctx.quadraticCurveTo(t2 + 45, bridgeBaseY - 58, bx + 610, bridgeBaseY - 22);
    ctx.stroke();

    // Dikey askı halatları + parlayan renkli Boğaz köprüsü ışıkları
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = 'rgba(255, 214, 178, 0.44)';
    for (let sx = t1 + 24; sx < t2; sx += 24) {
      const u = (sx - t1) / (t2 - t1);
      const cableY =
        (1 - u) * (1 - u) * (towerTopY + 4) +
        2 * (1 - u) * u * (bridgeBaseY - 18) +
        u * u * (towerTopY + 4);
      ctx.beginPath();
      ctx.moveTo(sx, cableY);
      ctx.lineTo(sx, bridgeBaseY - 22);
      ctx.stroke();

      const shimmer = 0.65 + 0.35 * Math.sin(time * 3.2 + sx * 0.06);
      ctx.fillStyle = `rgba(255, 234, 165, ${shimmer.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, cableY, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Köprü üstünde akan sıcak trafik ışıkları
    for (let lx = t1 - 24; lx <= t2 + 24; lx += 28) {
      ctx.fillStyle = (Math.floor(lx) % 2 === 0) ? 'rgba(255, 244, 188, 0.92)' : 'rgba(255, 138, 154, 0.85)';
      ctx.beginPath();
      ctx.arc(lx, bridgeBaseY - 24, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Katman (Orta — parallax 0.24): Işıklı Galata Kulesi + Cumbalı İstanbul Evleri + Boğaz Köşkleri
  const baseLine = viewH - 68;
  const citySpan = 420;
  const firstBlock = Math.floor((camX * 0.24) / citySpan) - 1;

  for (let b = firstBlock; b <= firstBlock + Math.ceil(viewW / citySpan) + 2; b++) {
    const x = b * citySpan - camX * 0.24;

    const houseColors = ['#8a5272', '#a0607b', '#77496e'];
    for (let hIdx = 0; hIdx < 3; hIdx++) {
      const hx = x + hIdx * 62;
      const hw = 54;
      const hh = 64 + ((Math.abs(b * 7 + hIdx * 11) % 3) * 14);
      ctx.fillStyle = houseColors[(Math.abs(b) + hIdx) % 3];
      ctx.fillRect(hx, baseLine - hh, hw, hh + 12);
      ctx.fillRect(hx - 4, baseLine - hh + 14, hw + 8, 22);
      ctx.fillStyle = '#5e3556';
      ctx.beginPath();
      ctx.moveTo(hx - 5, baseLine - hh);
      ctx.lineTo(hx + hw / 2, baseLine - hh - 18);
      ctx.lineTo(hx + hw + 5, baseLine - hh);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 230, 152, 0.86)';
      ctx.fillRect(hx + 10, baseLine - hh + 19, 10, 12);
      ctx.fillRect(hx + 32, baseLine - hh + 19, 10, 12);
    }

    if (Math.abs(b) % 2 === 0) {
      // Belirgin, sıcak ışıklandırılmış Galata Kulesi!
      const gx = x + 260;
      const towerH = 158;

      // Arka sıcak gün batımı halesi
      const gHalo = ctx.createRadialGradient(gx, baseLine - towerH + 10, 10, gx, baseLine - towerH + 10, 68);
      gHalo.addColorStop(0, 'rgba(255, 222, 152, 0.34)');
      gHalo.addColorStop(1, 'rgba(255, 180, 120, 0)');
      ctx.fillStyle = gHalo;
      ctx.beginPath();
      ctx.arc(gx, baseLine - towerH + 10, 68, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#785272';
      ctx.fillRect(gx - 23, baseLine - towerH, 46, towerH + 14);
      ctx.fillStyle = 'rgba(255, 214, 165, 0.28)';
      ctx.fillRect(gx - 23, baseLine - towerH, 14, towerH + 14);

      ctx.fillStyle = '#58385a';
      ctx.fillRect(gx - 28, baseLine - towerH + 22, 56, 8);
      ctx.fillRect(gx - 26, baseLine - towerH, 52, 6);

      // Parlayan kemerli seyir pencereleri
      ctx.fillStyle = '#fff0b3';
      for (const ox of [-13, 0, 13]) {
        ctx.beginPath();
        ctx.roundRect(gx + ox - 3.8, baseLine - towerH + 7, 7.6, 12, [4, 4, 0, 0]);
        ctx.fill();
      }
      ctx.fillRect(gx - 4.5, baseLine - towerH + 46, 9, 13);
      ctx.fillRect(gx - 4.5, baseLine - towerH + 78, 9, 13);

      // İkonik konik kurşun çatı & altın alem
      ctx.fillStyle = '#472d4d';
      ctx.beginPath();
      ctx.moveTo(gx - 25, baseLine - towerH);
      ctx.lineTo(gx, baseLine - towerH - 56);
      ctx.lineTo(gx + 25, baseLine - towerH);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#ffe082';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(gx, baseLine - towerH - 56);
      ctx.lineTo(gx, baseLine - towerH - 70);
      ctx.stroke();
    } else {
      // Boğaz köşkü & servi ağaçları
      const px = x + 245;
      ctx.fillStyle = '#774e70';
      ctx.fillRect(px - 44, baseLine - 62, 88, 72);
      ctx.fillStyle = '#5a3859';
      ctx.beginPath();
      ctx.arc(px, baseLine - 62, 26, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 228, 154, 0.8)';
      for (let w = -28; w <= 28; w += 18) {
        ctx.beginPath();
        ctx.roundRect(px + w - 4, baseLine - 46, 8, 14, [4, 4, 0, 0]);
        ctx.fill();
      }
      ctx.fillStyle = '#3f2d4d';
      for (const sx of [px - 62, px + 58, px + 76]) {
        ctx.beginPath();
        ctx.ellipse(sx, baseLine - 42, 8, 42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 3. Katman: Gün batımında süzülen İstanbul martıları
  ctx.strokeStyle = 'rgba(255, 248, 240, 0.9)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  for (let m = 0; m < 7; m++) {
    const rawX = m * 155 - time * (28 + (m % 3) * 7) - camX * 0.22;
    const mx = ((rawX % (viewW + 120)) + (viewW + 120)) % (viewW + 120) - 40;
    const my = 62 + (m % 3) * 32 + Math.sin(time * 2.8 + m * 1.4) * 7;
    const flap = Math.sin(time * 6.5 + m * 1.7) * 5;
    const span = 8 + (m % 2) * 3;
    ctx.beginPath();
    ctx.moveTo(mx - span, my + flap);
    ctx.quadraticCurveTo(mx - span * 0.45, my - 5, mx, my);
    ctx.quadraticCurveTo(mx + span * 0.45, my - 5, mx + span, my + flap);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * 2. Bölge (İstanbul): Boşlukların altında ve vapurun altında ışıkları yansıyan hareketli Boğaz denizi!
 */
export function drawBosphorusSea(ctx, viewW, viewH, camX, time, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const waterTop = viewH - 74;
  const seaGrad = ctx.createLinearGradient(0, waterTop, 0, viewH);
  seaGrad.addColorStop(0, '#3a7ca5');
  seaGrad.addColorStop(0.35, '#2b5f8c');
  seaGrad.addColorStop(1, '#1a3b64');

  // Arka hareketli Boğaz dalgası
  ctx.fillStyle = seaGrad;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wave = Math.sin((x + camX * 0.5) * 0.028 + time * 2.1) * 4.5;
    ctx.lineTo(x, waterTop + wave);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Gün ışığı suyun yüzeyinde küçük, kesik çizgiler halinde kırılır.
  for (let i = 0; i < 16; i++) {
    const sx = viewW * 0.74 + Math.sin(i * 37 + time) * (18 + i * 3);
    ctx.fillStyle = i % 2 ? '#ffd59893' : '#ffaea688';
    ctx.fillRect(sx - 22, waterTop + 6 + i * 3.6, 30 + 14 * Math.cos(i + time * 2), 1.6);
  }

  // Suda parlayan sıcak gün batımı ve köprü ışık yansımaları (yakamozlar!)
  for (let i = 0; i < 22; i++) {
    const rawX = i * 64 + Math.sin(time * 2.4 + i * 1.7) * 10 - camX * 0.62;
    const sx = ((rawX % (viewW + 70)) + (viewW + 70)) % (viewW + 70) - 35;
    const sy = waterTop + 8 + (i % 5) * 12;
    const shimmer = 0.32 + 0.36 * (0.5 + 0.5 * Math.sin(time * 4.2 + i * 1.3));
    ctx.fillStyle = i % 3 === 0
      ? `rgba(255, 224, 152, ${shimmer.toFixed(2)})`
      : `rgba(255, 184, 162, ${(shimmer * 0.8).toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(sx, sy, 18 + (i % 3) * 12, 2.5, 2);
    ctx.fill();
  }

  // Ön parlak köpük dalga şeridi
  ctx.fillStyle = 'rgba(28, 72, 118, 0.78)';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 20; x += 20) {
    const wave = Math.sin((x + camX * 0.72) * 0.035 + time * 2.7 + 1.2) * 5;
    ctx.lineTo(x, viewH - 34 + wave);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(230, 248, 255, 0.52)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let x = 0; x <= viewW + 20; x += 20) {
    const wave = Math.sin((x + camX * 0.72) * 0.035 + time * 2.7 + 1.2) * 5;
    const y = viewH - 34 + wave;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.restore();
}

export function drawEveningFireflies(ctx, viewW, viewH, camX, time, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  for (let i = 0; i < 18; i++) {
    const rawX = i * 94 + Math.sin(time * 0.9 + i * 2.1) * 28 - camX * 0.55;
    const fx = ((rawX % (viewW + 60)) + (viewW + 60)) % (viewW + 60) - 30;
    const fy = 120 + ((i * 53) % 210) + Math.cos(time * 1.3 + i) * 14;
    const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * 3.4 + i * 1.9));
    const a = alpha * pulse;

    ctx.fillStyle = i % 3 === 0 ? `rgba(110, 231, 183, ${(a * 0.42).toFixed(2)})` : `rgba(255, 240, 160, ${(a * 0.4).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = i % 3 === 0 ? `rgba(180, 255, 224, ${a.toFixed(2)})` : `rgba(255, 252, 214, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fx, fy, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// =========================================================
// 2. BÖLGEYE ÖZEL 4 FARKLI ZEMİN & DİNAMİK DM PLATFORMLARI
// =========================================================

/**
 * 1. Bölge (Düzce): Sıcak taş kaldırım + yeşil akşam çimen kenarı!
 */
export function drawAprilRoad(ctx, p) {
  // Alt toprak & taş kaldırım gövdesi
  ctx.fillStyle = '#574c54';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  // Taş blok dokusu
  for (let row = 0; row < 2; row++) {
    const ry = p.y + 24 + row * 20;
    const off = row % 2 === 0 ? 10 : 28;
    for (let tx = p.x + off; tx < p.x + p.w - 20; tx += 38) {
      ctx.fillStyle = (Math.floor(tx) + row) % 2 === 0 ? '#695d66' : '#60555e';
      ctx.beginPath();
      ctx.roundRect(tx, ry, 28, 14, 4);
      ctx.fill();
    }
  }

  // Üst sıcak taş kaldırım bordürü (açık krem-taş)
  ctx.fillStyle = '#c8b8a8';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [10, 10, 3, 3]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(72, 60, 56, 0.35)';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 32; bx < p.x + p.w - 8; bx += 32) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 16);
    ctx.stroke();
  }

  // Canlı yeşil bahar çimen şeridi ve tutamları (bordürün hemen altında)
  ctx.fillStyle = '#3d8b6b';
  ctx.fillRect(p.x + 2, p.y + 15, p.w - 4, 6);
  ctx.fillStyle = '#53ad85';
  for (let gx = p.x + 14; gx < p.x + p.w - 14; gx += 46) {
    ctx.beginPath();
    ctx.arc(gx, p.y + 17, 5.5, Math.PI, Math.PI * 2);
    ctx.arc(gx + 7, p.y + 17, 4.2, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  // Sıcak sokak lambası üst parıltısı
  ctx.fillStyle = 'rgba(255, 245, 224, 0.42)';
  ctx.fillRect(p.x + 8, p.y + 2, Math.max(8, p.w - 16), 3);
}

/**
 * 2. Bölge (İstanbul): Açık krem-kumtaşı Boğaz sahil rıhtım taşları + sahil korkuluğu!
 */
export function drawBosphorusQuay(ctx, p) {
  // Arka planda zarif Boğaz ferforje sahil korkuluğu (karakterin arkasından geçer)
  ctx.strokeStyle = 'rgba(54, 48, 72, 0.46)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x + 8, p.y - 22);
  ctx.lineTo(p.x + p.w - 8, p.y - 22);
  ctx.moveTo(p.x + 8, p.y - 10);
  ctx.lineTo(p.x + p.w - 8, p.y - 10);
  for (let rx = p.x + 12; rx < p.x + p.w - 10; rx += 26) {
    ctx.moveTo(rx, p.y - 24);
    ctx.lineTo(rx, p.y);
  }
  ctx.stroke();

  // Rıhtım kesme taş gövdesi (sıcak kumtaşı / traverten)
  ctx.fillStyle = '#c9a17e';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  // Büyük kesme rıhtım taşları
  for (let row = 0; row < 2; row++) {
    const ry = p.y + 20 + row * 22;
    const off = row % 2 === 0 ? 8 : 26;
    for (let tx = p.x + off; tx < p.x + p.w - 22; tx += 44) {
      ctx.fillStyle = (Math.floor(tx) + row) % 2 === 0 ? '#dfb895' : '#d2a884';
      ctx.strokeStyle = 'rgba(122, 82, 54, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(tx, ry, 36, 16, 4);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Parlak krem Boğaz sahil üst taşı
  ctx.fillStyle = '#f6e2c4';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [8, 8, 2, 2]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(136, 94, 64, 0.35)';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 36; bx < p.x + p.w - 8; bx += 36) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 16);
    ctx.stroke();
  }

  // Gün batımı altın sahil parıltısı
  ctx.fillStyle = 'rgba(255, 250, 232, 0.6)';
  ctx.fillRect(p.x + 8, p.y + 2, Math.max(8, p.w - 16), 3.2);
}

/**
 * 3. Bölge A (Mackbear): Sıcak ahşap kafe veranda zemini!
 */
export function drawCafeDeck(ctx, p) {
  // Ahşap veranda alt kirişi
  ctx.fillStyle = '#5a3522';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  // Alt dikey ahşap destekler
  ctx.fillStyle = '#73452c';
  for (let tx = p.x + 14; tx < p.x + p.w - 16; tx += 46) {
    ctx.fillRect(tx, p.y + 22, 10, p.h - 22);
  }

  // Yatay sıcak meşe veranda tahtaları
  ctx.fillStyle = '#a46943';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 22, [8, 8, 3, 3]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(66, 36, 20, 0.42)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(p.x + 4, p.y + 11);
  ctx.lineTo(p.x + p.w - 4, p.y + 11);
  for (let bx = p.x + 42; bx < p.x + p.w - 8; bx += 42) {
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 22);
  }
  ctx.stroke();

  // Sıcak kafe ışığı ahşap cilası
  ctx.fillStyle = 'rgba(255, 232, 184, 0.42)';
  ctx.fillRect(p.x + 6, p.y + 2.5, Math.max(8, p.w - 12), 3);
}

/**
 * 3. Bölge B (Yurt Yolu): Huzurlu, sokak lambalı gece yürüyüş yolu!
 */
export function drawDormNightPath(ctx, p) {
  ctx.fillStyle = '#253152';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  // Gece taş dokusu
  ctx.fillStyle = '#314069';
  for (let tx = p.x + 12; tx < p.x + p.w - 18; tx += 36) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 22, 26, 14, 4);
    ctx.fill();
  }
  for (let tx = p.x + 28; tx < p.x + p.w - 18; tx += 42) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 42, 28, 14, 4);
    ctx.fill();
  }

  // Ay ışıklı mavi-gümüş yürüyüş taşı şeridi
  ctx.fillStyle = '#758cb8';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [10, 10, 3, 3]);
  ctx.fill();

  ctx.strokeStyle = 'rgba(24, 34, 62, 0.38)';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 30; bx < p.x + p.w - 8; bx += 30) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 15);
    ctx.stroke();
  }

  // Yumuşak yıldız ışığı şeridi
  ctx.fillStyle = 'rgba(218, 236, 255, 0.38)';
  ctx.fillRect(p.x + 8, p.y + 2, Math.max(8, p.w - 16), 2.8);
}

// Eski stil adıyla geriye dönük uyumluluk
export function drawIstanbulCobble(ctx, p) {
  drawBosphorusQuay(ctx, p);
}

/**
 * Dinamik & Yaylanan Instagram DM Baloncuğu Platformu!
 * - Üstüne basılınca yaylanır (`bounceOffset`), köşesinde mavi-yeşil ✓✓ (görüldü) yanar.
 * - `slideOnLand` varsa temiz kayma yön oku gösterir ve basıldığında Enes'i taşır!
 */
export function drawDmBubblePlatform(ctx, p, time) {
  ctx.save();
  const bounce = p.bounceOffset || 0;
  const x = p.x;
  const y = p.y + bounce;
  const w = p.w;
  const h = Math.max(25, p.h + 4);
  const isSpecial = p.style === 'dm_special';
  const discovered = Boolean(p.traitTriggered);
  const seen = Boolean(p.seen || discovered);
  const isSlider = Boolean(p.slideOnLand);

  // Keşfedilmemiş özel DM veya hareketli DM için yumuşak parıltı halesi
  if ((isSpecial && !discovered) || (isSlider && !p.sliding)) {
    const pulse = 0.22 + 0.14 * Math.sin(time * 4.5 + x * 0.02);
    ctx.fillStyle = isSpecial
      ? `rgba(255, 214, 130, ${pulse.toFixed(2)})`
      : `rgba(125, 211, 252, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 5, w + 12, h + 10, 16);
    ctx.fill();
  }

  const grad = ctx.createLinearGradient(x, y, x + w, y + h);
  if (isSpecial && !discovered) {
    grad.addColorStop(0, '#c084fc');
    grad.addColorStop(0.55, '#f472b6');
    grad.addColorStop(1, '#fb923c');
  } else if (seen) {
    grad.addColorStop(0, '#a78bfa');
    grad.addColorStop(1, '#ec4899');
  } else {
    grad.addColorStop(0, '#b794f4');
    grad.addColorStop(1, '#f687b3');
  }

  ctx.fillStyle = grad;
  ctx.strokeStyle = isSpecial && !discovered ? '#fef08a' : seen ? '#6ee7b7' : 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = isSpecial && !discovered ? 2.6 : 2.1;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 13);
  ctx.fill();
  ctx.stroke();

  // Konuşma balonu kuyruğu
  const tailRight = p.tailSide === 'right';
  const tx = tailRight ? x + w - 18 : x + 18;
  ctx.fillStyle = tailRight ? '#f472b6' : '#b794f4';
  ctx.beginPath();
  ctx.moveTo(tx - 6, y + h - 1);
  ctx.lineTo(tx + 6, y + h - 1);
  ctx.lineTo(tailRight ? tx + 8 : tx - 8, y + h + 8);
  ctx.closePath();
  ctx.fill();

  // Üst cam parlama şeridi
  ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.beginPath();
  ctx.roundRect(x + 10, y + 3, w - 20, 4.5, 3);
  ctx.fill();

  // İç yazı / yazıyor noktaları
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (isSpecial && discovered) {
    ctx.fillStyle = '#fffdf7';
    ctx.font = '900 10.5px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText(p.shortLabel || 'Ortak Yön', x + w / 2 - 8, y + h / 2 + 0.5);
  } else if (isSpecial) {
    const cx = x + w / 2;
    const cy = y + h / 2 + 1;
    for (let d = 0; d < 3; d++) {
      const dotBob = Math.sin(time * 5.2 - d * 0.9) * 2.2;
      ctx.fillStyle = '#fff9db';
      ctx.beginPath();
      ctx.arc(cx - 12 + d * 12, cy + dotBob, 3.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef08a';
    ctx.font = '900 11px sans-serif';
    ctx.fillText('✦', x + 14, y + h / 2);
  } else {
    const cx = x + w / 2 - (seen ? 6 : 0);
    const cy = y + h / 2 + 1;
    for (let d = 0; d < 3; d++) {
      const dotBob = Math.sin(time * 4.4 - d * 0.85) * 1.8;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(cx - 10 + d * 10, cy + dotBob, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Kayar DM platformu için minik yön oku (temiz Canvas yolu!)
  if (isSlider && !seen) {
    const goUp = Math.abs(p.slideOnLand.dy || 0) > Math.abs(p.slideOnLand.dx || 0);
    const ox = x + w - 16;
    const oy = y + h / 2;
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    if (goUp) {
      ctx.moveTo(ox - 4, oy + 2);
      ctx.lineTo(ox, oy - 3);
      ctx.lineTo(ox + 4, oy + 2);
    } else {
      ctx.moveTo(ox - 2, oy - 4);
      ctx.lineTo(ox + 3, oy);
      ctx.lineTo(ox - 2, oy + 4);
    }
    ctx.stroke();
  }

  // Sağ alt köşede parlayan mavi-yeşil ✓✓ (görüldü!) işareti
  if (seen) {
    const checkX = x + w - 14;
    const checkY = y + h / 2 + 1;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2.1;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    // 1. tik
    ctx.moveTo(checkX - 7, checkY);
    ctx.lineTo(checkX - 4.5, checkY + 3);
    ctx.lineTo(checkX, checkY - 3.5);
    // 2. tik
    ctx.moveTo(checkX - 2, checkY);
    ctx.lineTo(checkX + 0.5, checkY + 3);
    ctx.lineTo(checkX + 5.5, checkY - 3.5);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawCumbaLedgePlatform(ctx, p) {
  ctx.fillStyle = '#5c382e';
  ctx.beginPath();
  ctx.moveTo(p.x + 12, p.y + p.h);
  ctx.lineTo(p.x + 26, p.y + p.h);
  ctx.lineTo(p.x + 12, p.y + p.h + 14);
  ctx.closePath();
  ctx.moveTo(p.x + p.w - 12, p.y + p.h);
  ctx.lineTo(p.x + p.w - 26, p.y + p.h);
  ctx.lineTo(p.x + p.w - 12, p.y + p.h + 14);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#a4644b';
  ctx.strokeStyle = '#522f26';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f6dfc2';
  ctx.fillRect(p.x + 3, p.y + 2, p.w - 6, 4.5);

  ctx.strokeStyle = 'rgba(72, 40, 30, 0.35)';
  ctx.lineWidth = 1.3;
  for (let gx = p.x + 18; gx < p.x + p.w - 12; gx += 18) {
    ctx.beginPath();
    ctx.moveTo(gx, p.y + 7);
    ctx.lineTo(gx, p.y + p.h - 2);
    ctx.stroke();
  }
}

export function drawKumpirAwningPlatform(ctx, p, time) {
  const stripes = Math.max(5, Math.floor(p.w / 20));
  const sw = p.w / stripes;
  const colA = p.tint || '#e76f51';
  const colB = '#fff5e4';

  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colA : colB;
    ctx.beginPath();
    ctx.roundRect(p.x + i * sw, p.y, sw + 0.6, p.h, [4, 4, 8, 8]);
    ctx.fill();
  }
  ctx.strokeStyle = '#7b382c';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.stroke();

  for (let lx = p.x + 14; lx < p.x + p.w - 10; lx += 28) {
    const glow = 0.65 + 0.35 * Math.sin(time * 4 + lx * 0.1);
    ctx.fillStyle = `rgba(255, 224, 130, ${(glow * 0.85).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(lx, p.y + p.h + 3, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

// =========================================================
// 3. LANDMARKLAR & ÇEVRE SÜSLERİ
// =========================================================

export function drawAprilTree(ctx, x, groundY, time) {
  ctx.save();
  ctx.translate(x, groundY);
  const variant = Math.floor(x / 110) % 5;
  const spring = variant === 1 || variant === 3;
  const tall = variant === 2 || variant === 4;
  ctx.scale(tall ? 0.86 : 1, tall ? 1.22 : spring ? 1.06 : 0.95);
  ctx.fillStyle = '#1c163951';
  ctx.beginPath();
  ctx.ellipse(1, 0, 39, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#493046';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(0, -5);
  ctx.quadraticCurveTo(-5, -37, 4, -88);
  ctx.stroke();
  ctx.strokeStyle = '#805056';
  ctx.lineWidth = 3;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(1, -34);
    ctx.quadraticCurveTo(18 * side, -50, 25 * side, -70);
    ctx.stroke();
  }
  ctx.translate(Math.sin(time * 1.3 + x) * 1.6, 0);
  const tones = spring ? ['#773f69', '#b96386', '#e08da3'] : ['#1c414b', '#25605f', '#45927c'];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    const bx = Math.cos(a) * 28;
    const by = -82 + Math.sin(a) * 24;
    const r = 17 + (i * 7 + x) % 8;
    for (let j = 0; j < 3; j++) {
      ctx.fillStyle = tones[j];
      ctx.beginPath();
      ctx.ellipse(bx - j * 2, by - j * 4, r - j * 3, r - j * 4, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = spring ? '#ffd3c9' : '#b4c986';
    ctx.fillRect(bx - 6, by - 8, 4, 2);
    ctx.fillRect(bx - 2, by - 13, 2, 3);
  }
  for (let i = 0; i < 4; i++) {
    const p = (time * 0.25 + i * 0.27 + x) % 1;
    ctx.fillStyle = spring ? '#ffbecc' : '#a1ca8c';
    ctx.beginPath();
    ctx.ellipse(i * 19 - 34 + Math.sin(p * 9) * 11, -78 + p * 75, 3, 1.5, p * 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawBoluDuzceSign(ctx, x, groundY) {
  ctx.save();
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(x - 36, groundY - 96, 5, 96);
  ctx.fillRect(x + 31, groundY - 96, 5, 96);

  const w = 136;
  const h = 44;
  const bx = x - w / 2;
  const by = groundY - 122;

  ctx.fillStyle = '#1d4ed8';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(bx, by, w, h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10.5px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('← DÜZCE  |  BOLU →', x, by + 15);
  ctx.fillStyle = '#fde68a';
  ctx.font = '800 9.5px "Nunito", "Segoe UI", sans-serif';
  ctx.fillText('Yaka • 21 Nisan', x, by + 31);
  ctx.restore();
}

/**
 * Canlı Ortaköy Kumpir Tezgahı (dumanı tüten kumpirler, sarı ampuller & renkli garnitürler!)
 */
export function drawKumpirStall(ctx, x, groundY, time) {
  ctx.save();
  const w = 132;
  const h = 92;
  const topY = groundY - h;

  // Arka tezgah ahşap direkleri
  ctx.fillStyle = '#6b422e';
  ctx.fillRect(x + 8, topY + 20, 6, h - 20);
  ctx.fillRect(x + w - 14, topY + 20, 6, h - 20);

  // Alt kırmızı-krem tezgah gövdesi
  ctx.fillStyle = '#fff5e4';
  ctx.strokeStyle = '#a44a3f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x + 4, groundY - 46, w - 8, 46, [6, 6, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Tezgah önü "ORTAKÖY KUMPİR" bandı
  ctx.fillStyle = '#d94e41';
  ctx.fillRect(x + 6, groundY - 36, w - 12, 16);
  ctx.fillStyle = '#fff7e6';
  ctx.font = '900 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ORTAKÖY KUMPİR', x + w / 2, groundY - 27.5);

  // Tezgah üstü renkli garnitür kapları & sıcak kumpir tepsisi
  const bowls = ['#fde047', '#22c55e', '#ef4444', '#fb923c', '#a855f7'];
  bowls.forEach((col, i) => {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x + 14 + i * 21, groundY - 52, 17, 7);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x + 22.5 + i * 21, groundY - 52, 7, 3.2, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#ccf6ff30';
  ctx.fillRect(x + 12, groundY - 65, w - 24, 19);
  ctx.strokeStyle = '#fff4d5ab';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 12, groundY - 65, w - 24, 19);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#bc7745' : '#da9f56';
    ctx.beginPath();
    ctx.ellipse(x + 19 + i * 18, groundY - 10, 8, 5, i * 0.33, 0, Math.PI * 2);
    ctx.fill();
  }
  // Yükselen kumpir buharı
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 1.4;
  for (const ox of [34, 66, 98]) {
    const rise = (time * 16 + ox) % 16;
    ctx.beginPath();
    ctx.moveTo(x + ox, groundY - 56 - rise);
    ctx.quadraticCurveTo(x + ox + 4, groundY - 62 - rise, x + ox - 2, groundY - 68 - rise);
    ctx.stroke();
  }

  // Çizgili tezgah tentesi + sıcak sarı ampuller
  const stripes = 6;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#e76f51' : '#fff5e4';
    ctx.beginPath();
    ctx.roundRect(x + i * sw, topY, sw + 0.5, 24, [5, 5, 8, 8]);
    ctx.fill();
  }
  for (let lx = x + 16; lx < x + w - 10; lx += 25) {
    const glow = 0.72 + 0.28 * Math.sin(time * 4.5 + lx * 0.1);
    ctx.fillStyle = `rgba(255, 224, 130, ${(glow * 0.42).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(lx, topY + 26, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5b8';
    ctx.beginPath();
    ctx.arc(lx, topY + 26, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Görkemli Yıldız Sarayı — Osmanlı köşkü kubbesi, mermer sütunlu giriş, sıcak ışıklı kemerli
 * pencereler, bahçe ağaçları ve önünde fıskiyeli taş süs havuzu!
 */
export function drawYildizPalace(ctx, x, groundY, time) {
  ctx.save();
  const w = 310;
  const h = 196;
  const topY = groundY - h;
  const cx = x + w / 2;

  // Sıcak saray ışık halesi
  const aura = ctx.createRadialGradient(cx, groundY - 96, 30, cx, groundY - 96, 230);
  aura.addColorStop(0, 'rgba(255, 224, 152, 0.34)');
  aura.addColorStop(1, 'rgba(255, 196, 132, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(x - 60, topY - 60, w + 120, h + 80);

  // Yan bahçe ağaçları & pembe bahar erguvanları
  for (const [tx, col] of [[x + 14, '#f472b6'], [x + w - 14, '#fb923c']]) {
    ctx.fillStyle = '#3c6e5c';
    ctx.beginPath();
    ctx.arc(tx, groundY - 82, 34, 0, Math.PI * 2);
    ctx.arc(tx + (tx < cx ? -16 : 16), groundY - 64, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(tx - 10, groundY - 92, 8, 0, Math.PI * 2);
    ctx.arc(tx + 12, groundY - 76, 7, 0, Math.PI * 2);
    ctx.arc(tx, groundY - 68, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sol ve sağ saray kanatları (krem mermer + sıcak taş gölge)
  ctx.fillStyle = '#f8ecd9';
  ctx.strokeStyle = '#9b7b5c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x + 22, topY + 56, w - 44, h - 56, [10, 10, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Yan kanatların süslü eğimli Osmanlı çatıları
  ctx.fillStyle = '#6c7a89';
  ctx.beginPath();
  ctx.moveTo(x + 14, topY + 58);
  ctx.lineTo(x + 34, topY + 34);
  ctx.lineTo(x + w - 34, topY + 34);
  ctx.lineTo(x + w - 14, topY + 58);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // Orta yükselen köşk bölümü + görkemli kubbe & altın alem
  ctx.fillStyle = '#fff5e4';
  ctx.strokeStyle = '#9b7b5c';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(cx - 64, topY + 28, 128, h - 28, [10, 10, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Kubbe
  ctx.fillStyle = '#5a6d7e';
  ctx.beginPath();
  ctx.arc(cx, topY + 30, 44, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e6c27a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Altın alem
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx, topY - 14);
  ctx.lineTo(cx, topY - 30);
  ctx.stroke();
  ctx.fillStyle = '#ffd55a';
  ctx.beginPath();
  ctx.arc(cx, topY - 22, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Sıcak sarı ışık sızan kemerli saray pencereleri (sol, sağ ve üst kat)
  const winGlow = 0.88 + 0.08 * Math.sin(time * 2.5);
  const drawArchedWindow = (wx, wy, ww, wh) => {
    ctx.fillStyle = `rgba(255, 214, 122, ${winGlow.toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 2, 2]);
    ctx.fill();
    // İçeride sıcak avize parıltısı
    ctx.fillStyle = 'rgba(255, 250, 224, 0.78)';
    ctx.beginPath();
    ctx.arc(wx + ww / 2, wy + wh * 0.34, ww * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8b6a4e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 2, 2]);
    ctx.stroke();
  };

  drawArchedWindow(x + 38, topY + 74, 24, 42);
  drawArchedWindow(x + 70, topY + 74, 24, 42);
  drawArchedWindow(x + w - 94, topY + 74, 24, 42);
  drawArchedWindow(x + w - 62, topY + 74, 24, 42);
  drawArchedWindow(cx - 46, topY + 46, 22, 36);
  drawArchedWindow(cx + 24, topY + 46, 22, 36);

  // Mermer sütunlu görkemli orta giriş kapısı
  ctx.fillStyle = '#5c3c2e';
  ctx.beginPath();
  ctx.roundRect(cx - 26, groundY - 76, 52, 76, [26, 26, 0, 0]);
  ctx.fill();
  ctx.fillStyle = `rgba(255, 224, 142, ${(winGlow * 0.92).toFixed(2)})`;
  ctx.beginPath();
  ctx.roundRect(cx - 19, groundY - 68, 38, 68, [20, 20, 0, 0]);
  ctx.fill();

  // 4 Mermer sütun
  ctx.fillStyle = '#fff9f0';
  ctx.strokeStyle = '#bfa284';
  ctx.lineWidth = 1.6;
  for (const sx of [cx - 46, cx - 32, cx + 24, cx + 38]) {
    ctx.fillRect(sx, groundY - 82, 8, 82);
    ctx.strokeRect(sx, groundY - 82, 8, 82);
    ctx.fillRect(sx - 2, groundY - 86, 12, 5);
  }

  // Altın çerçeveli "YILDIZ SARAYI" tabelası
  ctx.fillStyle = '#3b2634';
  ctx.strokeStyle = '#f3cd7a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(cx - 64, topY + 88, 128, 22, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fff5d6';
  ctx.font = '900 10.5px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('YILDIZ SARAYI', cx, topY + 99.5);

  // Saray önünde fıskiyeli taş süs havuzu (sol ön tarafta)
  const poolX = x + 64;
  ctx.fillStyle = '#e5d4be';
  ctx.strokeStyle = '#9c7e62';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(poolX - 38, groundY - 14, 76, 14, [6, 6, 0, 0]);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#7dd3fc';
  ctx.fillRect(poolX - 33, groundY - 13, 66, 4.5);

  // Süs havuzu su fıskiyesi arkı
  const jetH = 18 + Math.sin(time * 5) * 3;
  ctx.strokeStyle = 'rgba(224, 246, 255, 0.85)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(poolX, groundY - 12);
  ctx.quadraticCurveTo(poolX - 10, groundY - 12 - jetH, poolX - 18, groundY - 12);
  ctx.moveTo(poolX, groundY - 12);
  ctx.quadraticCurveTo(poolX + 10, groundY - 12 - jetH, poolX + 18, groundY - 12);
  ctx.stroke();

  for (const edge of [x + 14, x + w - 70]) {
    ctx.fillStyle = '#386451';
    ctx.beginPath();
    ctx.roundRect(edge, groundY - 17, 56, 17, [12, 12, 0, 0]);
    ctx.fill();
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? '#ffafab' : '#ffdf94';
      ctx.fillRect(edge + 5 + 6 * i, groundY - 10 + Math.sin(i * 4) * 4, 4, 4);
    }
  }
  ctx.restore();
}

/**
 * Yıldız Sarayı bahçe önü "İlk Story" parlayan fotoğraf noktası (📸)!
 */
export function drawStorySpot(ctx, obj, time) {
  ctx.save();
  const cx = obj.x;
  const groundY = obj.y;
  const pulse = 0.65 + 0.35 * Math.sin(time * 4.2);

  // Yerde yumuşak pembe-altın ışık halkası
  ctx.fillStyle = obj.triggered
    ? 'rgba(134, 239, 172, 0.25)'
    : `rgba(255, 182, 210, ${(0.34 * pulse).toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(cx, groundY - 2, 30 + pulse * 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (!obj.triggered) {
    // Havada nazikçe süzülen 📸 Story rozeti
    const bob = Math.sin(time * 3.8) * 4;
    const by = groundY - 96 + bob;
    ctx.fillStyle = 'rgba(255, 250, 245, 0.94)';
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cx - 22, by - 14, 44, 26, 13);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3b2436';
    ctx.font = '900 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('📸', cx, by - 0.5);
  }
  ctx.restore();
}

/**
 * Zenginleştirilmiş 28 Nisan "MACKBEAR" Kafe — sıcak pencere ışıkları, birden fazla
 * kahve masası, çiçekli saksılar ve davetkar veranda!
 */
export function drawMackbearCafe(ctx, x, groundY, time) {
  ctx.save();
  const w = 320;
  const h = 208;
  const topY = groundY - h;

  const aura = ctx.createRadialGradient(x + w / 2, groundY - 88, 34, x + w / 2, groundY - 88, 285);
  aura.addColorStop(0, 'rgba(255, 204, 128, 0.48)');
  aura.addColorStop(1, 'rgba(255, 170, 95, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(x - 110, topY - 75, w + 220, h + 110);

  ctx.fillStyle = '#f5e4d0';
  ctx.strokeStyle = '#472c21';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [12, 12, 0, 0]);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#bf886943';
  for (let i = 54; i < 165; i += 10) ctx.fillRect(x + 2, topY + i, w - 4, 1.5);
  ctx.fillStyle = '#61382461';
  ctx.fillRect(x, topY + 49, w, 7);
  // Koyu espresso üst alınlık
  ctx.fillStyle = '#2d1c16';
  ctx.beginPath();
  ctx.roundRect(x - 8, topY - 4, w + 16, 54, [10, 10, 4, 4]);
  ctx.fill();
  ctx.strokeStyle = '#d4a373';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#fff5e0';
  ctx.font = '900 22px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MACKBEAR', x + w / 2 + 8, topY + 20);

  ctx.fillStyle = '#f2c17d';
  ctx.font = '800 9.5px "Nunito", "Segoe UI", sans-serif';
  ctx.fillText('COFFEE CO. • 28 NİSAN', x + w / 2 + 8, topY + 38);

  // Minik sevimli ayı ikonu
  const bx = x + w / 2 - 74;
  const by = topY + 24;
  ctx.fillStyle = '#d4a373';
  ctx.beginPath();
  ctx.arc(bx - 8, by - 8, 4.5, 0, Math.PI * 2);
  ctx.arc(bx + 8, by - 8, 4.5, 0, Math.PI * 2);
  ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2d1c16';
  ctx.beginPath();
  ctx.arc(bx - 3.5, by - 1, 1.5, 0, Math.PI * 2);
  ctx.arc(bx + 3.5, by - 1, 1.5, 0, Math.PI * 2);
  ctx.arc(bx, by + 2.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Sıcak iç mekan pencereleri + sarkıt lambalar + cam yansıması
  const winGlow = 0.9 + 0.08 * Math.sin(time * 2.4);
  const windows = [
    { wx: x + 18, wy: topY + 64, ww: 112, wh: 82 },
    { wx: x + w - 130, wy: topY + 64, ww: 112, wh: 82 },
  ];
  for (const win of windows) {
    const interior = ctx.createLinearGradient(0, win.wy, 0, win.wy + win.wh);
    interior.addColorStop(0, '#995137');
    interior.addColorStop(0.4, '#ffc374');
    interior.addColorStop(1, '#8b4837');
    ctx.fillStyle = interior;
    ctx.beginPath();
    ctx.roundRect(win.wx, win.wy, win.ww, win.wh, 8);
    ctx.fill();
    ctx.save();
    ctx.translate(win.wx, win.wy);
    ctx.fillStyle = '#743f32';
    ctx.fillRect(4, 53, 104, 4);
    ctx.fillRect(0, 69, 112, 13);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = ['#965039', '#ffe0a4', '#af703e'][i % 3];
      ctx.fillRect(10 + 14 * i, 43 - (i % 3) * 2, 9, 10 + (i % 3) * 2);
      ctx.fillStyle = '#65362b';
      ctx.fillRect(9 + 14 * i, 42 - (i % 3) * 2, 11, 2);
    }
    ctx.fillStyle = '#523236';
    ctx.fillRect(53, 0, 5, 82);
    ctx.fillStyle = '#fff9d52e';
    ctx.beginPath();
    ctx.moveTo(71, 0);
    ctx.lineTo(96, 0);
    ctx.lineTo(64, 82);
    ctx.lineTo(39, 82);
    ctx.fill();
    ctx.restore();
    for (const lx of [win.wx + 32, win.wx + win.ww - 32]) {
      ctx.strokeStyle = '#472c21';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(lx, win.wy);
      ctx.lineTo(lx, win.wy + 18);
      ctx.stroke();
      const lamp = ctx.createRadialGradient(lx, win.wy + 23, 2, lx, win.wy + 23, 24);
      lamp.addColorStop(0, 'rgba(255,245,164,' + winGlow + ')');
      lamp.addColorStop(1, '#ffda7800');
      ctx.fillStyle = lamp;
      ctx.fillRect(lx - 24, win.wy, 48, 48);
      ctx.fillStyle = '#633934';
      ctx.beginPath();
      ctx.ellipse(lx, win.wy + 19, 11, 7, 0, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = '#fff9d6';
      ctx.beginPath();
      ctx.arc(lx, win.wy + 21, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#472c21';
    ctx.lineWidth = 3;
    ctx.strokeRect(win.wx, win.wy, win.ww, win.wh);
  }

  // Kafe ahşap kapısı
  const doorX = x + w / 2 - 24;
  ctx.fillStyle = '#4f3023';
  ctx.beginPath();
  ctx.roundRect(doorX, topY + 68, 48, groundY - (topY + 68), [8, 8, 0, 0]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 224, 152, 0.88)';
  ctx.beginPath();
  ctx.roundRect(doorX + 8, topY + 78, 32, 48, 5);
  ctx.fill();

  // Alt ahşap lambri
  ctx.fillStyle = '#6f4533';
  ctx.fillRect(x + 2, groundY - 40, w - 4, 40);
  ctx.fillStyle = '#42251f77';
  for (let i = 8; i < w; i += 14) ctx.fillRect(x + i, groundY - 40, 2, 40);
  ctx.fillStyle = '#ffc779';
  ctx.fillRect(doorX + 37, groundY - 61, 3, 13);
  // Veranda masaları: ortada ana buluşma masası + solda ek küçük kafe masası + 3 saksı çiçek!
  const drawMiniTable = (tx) => {
    ctx.fillStyle = '#5a3625';
    ctx.fillRect(tx - 38, groundY - 26, 4, 26);
    ctx.fillRect(tx - 38, groundY - 15, 14, 3.8);
    ctx.fillRect(tx + 34, groundY - 26, 4, 26);
    ctx.fillRect(tx + 24, groundY - 15, 14, 3.8);
    ctx.fillRect(tx - 3, groundY - 26, 6, 26);
    ctx.fillRect(tx - 15, groundY - 3, 30, 3);
    ctx.fillStyle = '#a06947';
    ctx.beginPath();
    ctx.roundRect(tx - 24, groundY - 29, 48, 6, 3);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(tx - 12, groundY - 36, 6.5, 7);
    ctx.fillRect(tx + 6, groundY - 36, 6.5, 7);
    for (const offset of [-10, 9]) {
      ctx.strokeStyle = '#fff6df99';
      ctx.lineWidth = 1.4;
      const steamX = tx + offset;
      ctx.beginPath();
      ctx.moveTo(steamX, groundY - 37);
      ctx.bezierCurveTo(steamX - 7, groundY - 42, steamX + 6, groundY - 46,
        steamX + 3 * Math.sin(time * 3 + offset), groundY - 51);
      ctx.stroke();
    }
  };

  drawMiniTable(x + 62);
  drawMiniTable(x + w / 2);

  // Çiçekli veranda saksıları
  const drawPot = (px, bloomCol) => {
    ctx.fillStyle = '#b96548';
    ctx.beginPath();
    ctx.moveTo(px - 9, groundY - 17);
    ctx.lineTo(px + 9, groundY - 17);
    ctx.lineTo(px + 7, groundY);
    ctx.lineTo(px - 7, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3f8a62';
    ctx.beginPath();
    ctx.arc(px, groundY - 23, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = bloomCol;
    ctx.beginPath();
    ctx.arc(px - 5, groundY - 26, 3.2, 0, Math.PI * 2);
    ctx.arc(px + 5, groundY - 27, 3.2, 0, Math.PI * 2);
    ctx.arc(px, groundY - 20, 2.8, 0, Math.PI * 2);
    ctx.fill();
  };

  drawPot(x + 12, '#60a5fa');
  drawPot(x + w - 12, '#ff85a1');
  drawPot(x + w - 58, '#ffd166');

  ctx.restore();
}

// Son mesaj platformları ile geçit arasında, 30 Nisan gecesi.
export function drawAprilPost(ctx, x, y, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#302342';
  ctx.fillRect(-5, -110, 10, 110);
  ctx.fillStyle = '#3b4163';
  ctx.strokeStyle = '#f9c291';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-51, -126, 102, 36, 8);
  ctx.fill();
  ctx.stroke();
  ctx.font = 'bold 14px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffefd6';
  ctx.textAlign = 'center';
  ctx.fillText('30 Nisan  →', 0, -103);
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? '#427373' : '#365367';
    ctx.beginPath();
    ctx.ellipse(i * 7 - 38, -8, 9, 11 + 4 * Math.sin(i), 0.4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#ffc0cd';
    ctx.fillRect(i * 7 - 37, -16 + 4 * Math.sin(i + time), 3, 3);
  }
  ctx.restore();
}


export function drawWhatsappPortal(ctx, x, groundY, time) {
  ctx.save();
  const cx = x;
  const archW = 104;
  const archH = 148;
  const topY = groundY - archH;
  const pulse = 0.85 + 0.15 * Math.sin(time * 3.4);

  const aura = ctx.createRadialGradient(cx, groundY - 72, 16, cx, groundY - 72, 128);
  aura.addColorStop(0, `rgba(74, 222, 128, ${(0.42 * pulse).toFixed(2)})`);
  aura.addColorStop(0.55, `rgba(37, 211, 102, ${(0.18 * pulse).toFixed(2)})`);
  aura.addColorStop(1, 'rgba(37, 211, 102, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, groundY - 72, 130, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#134e4a';
  ctx.strokeStyle = '#6ee7b7';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.roundRect(cx - archW / 2, topY, archW, archH, [24, 24, 4, 4]);
  ctx.fill();
  ctx.stroke();

  const innerGrad = ctx.createLinearGradient(cx, topY + 18, cx, groundY);
  innerGrad.addColorStop(0, 'rgba(110, 231, 183, 0.85)');
  innerGrad.addColorStop(0.5, 'rgba(37, 211, 102, 0.52)');
  innerGrad.addColorStop(1, 'rgba(16, 185, 129, 0.28)');
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.roundRect(cx - archW / 2 + 10, topY + 24, archW - 20, archH - 26, [16, 16, 0, 0]);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.font = '900 12px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  for (let i = 0; i < 4; i++) {
    const cycle = (time * 0.55 + i * 0.25) % 1;
    const py = groundY - 12 - cycle * (archH - 42);
    const px = cx + Math.sin(time * 2.5 + i * 2) * 20;
    ctx.globalAlpha = Math.sin(cycle * Math.PI) * 0.9;
    ctx.fillStyle = '#c3ffdf55';
    ctx.beginPath();
    ctx.roundRect(px - 16, py - 13, 32, 17, [8, 8, 8, 1]);
    ctx.fill();
    ctx.fillStyle = '#eafff8';
    ctx.fillText(i % 2 === 0 ? '✓✓' : '✦', px, py);
  }
  ctx.globalAlpha = 1;

  const badgeW = 136;
  const badgeH = 26;
  ctx.fillStyle = '#0f5132';
  ctx.strokeStyle = '#86efac';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - badgeW / 2, topY - 18, badgeW, badgeH, 13);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ecfdf5';
  ctx.font = '900 10.5px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('30 NİSAN • WHATSAPP', cx, topY - 4.5);

  ctx.restore();
}

export function drawIstanbulLamp(ctx, x, groundY, time) {
  ctx.save();
  const h = 134;
  const topY = groundY - h;
  ctx.fillStyle = '#2c2538';
  ctx.fillRect(x - 3.5, topY + 18, 7, h - 18);
  ctx.fillRect(x - 9, groundY - 9, 18, 9);

  const glow = 0.85 + 0.15 * Math.sin(time * 3 + x);
  const halo = ctx.createRadialGradient(x, topY + 12, 4, x, topY + 16, 68);
  halo.addColorStop(0, `rgba(255, 224, 146, ${(0.4 * glow).toFixed(2)})`);
  halo.addColorStop(1, 'rgba(255, 190, 108, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, topY + 12, 68, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff2c2';
  ctx.strokeStyle = '#2c2538';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 8, topY + 4, 16, 16, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#2c2538';
  ctx.beginPath();
  ctx.moveTo(x - 11, topY + 4);
  ctx.lineTo(x, topY - 7);
  ctx.lineTo(x + 11, topY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// =========================================================
// 4. 1. BÖLÜM ÖZEL MEKANİKLERİ & ENGELLERİ
// =========================================================

/**
 * Boğaz Vapuru & Ritmik Baca Buharı Zıplaması!
 * - Sarı-beyaz şirin İstanbul vapuru hafifçe dalgalanır, güvertesi yürünebilir.
 * - Sarı bacasından ritmik olarak (önce duman halkası uyarısıyla) sıcak buhar sütunu yükselir!
 */
export function drawBosphorusFerry(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const deckY = obj.y; // yürünebilir güverte çizgisi (~344)
  const w = obj.w || 295;
  const bob = Math.sin(time * 2.4 + x * 0.01) * 2.6;
  const chimneyX = x + w * 0.5;
  const chimneyTopY = deckY - 64 + bob;
  const state = obj.state || 'idle';

  // 1. Vapurun sarı bacasından yükselen ritmik sıcak buhar bulutları!
  if (state === 'warn') {
    // Kısa görsel uyarı: bacanın ağzında titreşen küçük duman halkaları
    for (let i = 0; i < 3; i++) {
      const p = (time * 2.8 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(255, 255, 255, ${((1 - p) * 0.7).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(chimneyX + Math.sin(time * 12 + i) * 5, chimneyTopY - 6 - p * 26, 7 + p * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (state === 'active') {
    const steamH = obj.steamHeight || 175;
    // Yumuşak parlak buhar hava akımı sütunu
    const colGrad = ctx.createLinearGradient(chimneyX, chimneyTopY, chimneyX, chimneyTopY - steamH);
    colGrad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    colGrad.addColorStop(0.65, 'rgba(240, 249, 255, 0.45)');
    colGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = colGrad;
    ctx.beginPath();
    ctx.moveTo(chimneyX - 18, chimneyTopY);
    ctx.lineTo(chimneyX - 38, chimneyTopY - steamH);
    ctx.lineTo(chimneyX + 38, chimneyTopY - steamH);
    ctx.lineTo(chimneyX + 18, chimneyTopY);
    ctx.closePath();
    ctx.fill();

    // Yukarı süzülen kabarık buhar bulutları
    for (let i = 0; i < 8; i++) {
      const cycle = (time * 1.45 + i * 0.125) % 1;
      const py = chimneyTopY - 4 - cycle * steamH;
      const px = chimneyX + Math.sin(time * 4 + i * 1.7) * (8 + cycle * 16);
      const r = 11 + cycle * 14;
      const a = Math.sin(cycle * Math.PI) * 0.78;
      ctx.fillStyle = `rgba(255, 253, 248, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Temiz yukarı yükselme okları
    ctx.strokeStyle = 'rgba(255, 244, 180, 0.85)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let a = 0; a < 2; a++) {
      const ay = chimneyTopY - 30 - ((time * 75 + a * 68) % (steamH - 40));
      ctx.beginPath();
      ctx.moveTo(chimneyX - 8, ay + 6);
      ctx.lineTo(chimneyX, ay - 2);
      ctx.lineTo(chimneyX + 8, ay + 6);
      ctx.stroke();
    }
  }

  // Vapurun üstünde, Mavi Bileklik civarında süzülen sevimli beyaz Boğaz martıları!
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let g = 0; g < 3; g++) {
    const gx = chimneyX + Math.sin(time * (1.2 + g * 0.25) + g * 2.1) * (58 + g * 24);
    const gy = deckY - 165 - g * 26 + Math.cos(time * 2.3 + g) * 9;
    const flap = Math.sin(time * 7.2 + g * 1.9) * 5;
    ctx.beginPath();
    ctx.moveTo(gx - 10, gy + flap);
    ctx.quadraticCurveTo(gx - 4, gy - 5, gx, gy);
    ctx.quadraticCurveTo(gx + 4, gy - 5, gx + 10, gy + flap);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(0, bob);

  // 2. Üst kaptan köşkü & klasik sarı-siyah Şehir Hatları bacası (arka dekor — Enes önünden yürür)
  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x + 62, deckY - 38, w - 124, 38, [10, 10, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Kabin pencereleri (sıcak sarı ışık)
  ctx.fillStyle = '#ffe599';
  for (let wx = x + 78; wx < x + w - 92; wx += 26) {
    ctx.beginPath();
    ctx.roundRect(wx, deckY - 28, 17, 16, 4);
    ctx.fill();
  }

  // Klasik sarı vapur bacası + üst siyah şerit
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#713f12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(chimneyX - 15, deckY - 64, 30, 32, [6, 6, 2, 2]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(chimneyX - 15, deckY - 64, 30, 9);

  // 3. Yürünebilir ahşap/beyaz ana güverte kenarı (net platform çizgisi!)
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x + 4, deckY, w - 8, 12, 5);
  ctx.fill();
  ctx.stroke();

  // Alt lacivert-beyaz vapur gövdesi & kırmızı su hattı
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.moveTo(x - 6, deckY + 10);
  ctx.lineTo(x + w + 6, deckY + 10);
  ctx.lineTo(x + w - 20, deckY + 52);
  ctx.lineTo(x + 20, deckY + 52);
  ctx.closePath();
  ctx.fill();

  // Beyaz orta şerit + sıcak lomboz camları + turuncu can simitleri
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 10, deckY + 12, w - 20, 16);

  ctx.fillStyle = '#ffe082';
  for (let px = x + 36; px < x + w - 32; px += 32) {
    ctx.beginPath();
    ctx.arc(px, deckY + 20, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  // İki turuncu can simidi
  for (const lx of [x + 24, x + w - 24]) {
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(lx, deckY + 8, 6.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Kırmızı su hattı + "BOĞAZ VAPURU" yazısı
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(x + 16, deckY + 42, w - 32, 8);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ŞEHİR HATLARI • BOĞAZ VAPURU', chimneyX, deckY + 35);

  // Vapur etrafı beyaz köpük dalgası
  ctx.fillStyle = 'rgba(235, 250, 255, 0.72)';
  ctx.beginPath();
  ctx.ellipse(chimneyX, deckY + 54, w * 0.48, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#f8fcff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (const edge of [x + 8, x + w - 60]) {
    ctx.moveTo(edge, deckY - 13);
    ctx.lineTo(edge + 52, deckY - 13);
    for (let i = 0; i <= 52; i += 13) {
      ctx.moveTo(edge + i, deckY - 13);
      ctx.lineTo(edge + i, deckY);
    }
  }
  ctx.moveTo(x + 45, deckY);
  ctx.lineTo(x + 45, deckY - 50);
  ctx.stroke();
  ctx.fillStyle = '#e3414e';
  ctx.beginPath();
  ctx.moveTo(x + 44, deckY - 50);
  ctx.lineTo(x + 17, deckY - 47 + Math.sin(time * 6) * 3);
  ctx.lineTo(x + 44, deckY - 36);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

/**
 * Gerçek Marmaray Treni: İstasyon saçağı + mavi-kırmızı şeritli pencereli vagon +
 * ritmik açılıp kapanan vagon kapıları!
 */
export function drawMarmarayTrain(ctx, obj, time) {
  ctx.save();
  const doorX = obj.x;
  const groundY = obj.y;
  const doorW = obj.w || 66;
  const doorH = obj.h || 106;
  const trainW = 236;
  const trainH = 114;
  const trainX = doorX + doorW / 2 - trainW / 2;
  const trainTopY = groundY - trainH;
  const state = obj.state || 'open';

  // 1. Üst modern Marmaray istasyon saçağı & tavan ışıkları
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(trainX - 18, trainTopY - 34, trainW + 36, 12, 5);
  ctx.fill();
  ctx.fillStyle = '#64748b';
  ctx.fillRect(trainX - 10, trainTopY - 22, 6, trainH + 22);
  ctx.fillRect(trainX + trainW + 4, trainTopY - 22, 6, trainH + 22);

  // İstasyon mavi "MARMARAY" tabelası
  ctx.fillStyle = '#1d4ed8';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(doorX + doorW / 2 - 58, trainTopY - 46, 116, 22, 7);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MARMARAY', doorX + doorW / 2, trainTopY - 34.5);

  // 2. Gerçek Marmaray tren vagonu gövdesi (gümüş-beyaz + karakteristik mavi & kırmızı şeritler!)
  const metal = ctx.createLinearGradient(0, trainTopY, 0, groundY);
  metal.addColorStop(0, '#bbc8d8');
  metal.addColorStop(0.35, '#fffdf8');
  metal.addColorStop(1, '#a3b6cc');
  ctx.fillStyle = metal;
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(trainX, trainTopY, trainW, trainH, [14, 14, 4, 4]);
  ctx.fill();
  ctx.stroke();

  // Üst koyu lacivert şerit & alt karakteristik kırmızı Marmaray şeridi
  ctx.fillStyle = '#1e3a8a';
  ctx.fillRect(trainX + 2, trainTopY + 10, trainW - 4, 10);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(trainX + 2, trainTopY + 72, trainW - 4, 11);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(trainX + 2, trainTopY + 83, trainW - 4, 6);

  // Sol ve sağ vagon yolcu camları (içeriden sıcak ışık sızar)
  for (const wx of [trainX + 14, trainX + trainW - 68]) {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(wx, trainTopY + 28, 54, 36, 7);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 232, 168, 0.82)';
    ctx.beginPath();
    ctx.roundRect(wx + 3, trainTopY + 31, 48, 30, 5);
    ctx.fill();
    ctx.fillStyle = '#584764ab';
    for (const offset of [15, 34]) {
      ctx.beginPath();
      ctx.arc(wx + offset, trainTopY + 45, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(wx + offset - 8, trainTopY + 50, 16, 11, [6, 6, 0, 0]);
      ctx.fill();
    }
    // Cam içi yansıma
    ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.beginPath();
    ctx.moveTo(wx + 6, trainTopY + 31);
    ctx.lineTo(wx + 22, trainTopY + 31);
    ctx.lineTo(wx + 8, trainTopY + 56);
    ctx.closePath();
    ctx.fill();
  }

  // 3. Ortadaki ritmik açılıp kapanan Marmaray vagon kapıları!
  const doorTopY = groundY - doorH;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.beginPath();
  ctx.roundRect(doorX, doorTopY + 6, doorW, doorH - 6, [6, 6, 0, 0]);
  ctx.fill();

  const closeAmt = obj.closeAmount ?? (state === 'closed' ? 1 : state === 'warn' ? 0.18 : 0);
  const leafW = ((doorW - 4) / 2) * closeAmt;
  if (leafW > 1) {
    for (const side of ['left', 'right']) {
      const lx = side === 'left' ? doorX + 2 : doorX + doorW - 2 - leafW;
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.6;
      ctx.fillRect(lx, doorTopY + 6, leafW, doorH - 6);
      ctx.strokeRect(lx, doorTopY + 6, leafW, doorH - 6);
      if (leafW > 10) {
        ctx.fillStyle = '#93c5fd';
        ctx.fillRect(lx + 3, doorTopY + 18, Math.max(2, leafW - 6), 34);
      }
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(lx + 1, doorTopY + 64, Math.max(1, leafW - 2), 8);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(lx + 1, doorTopY + 73, Math.max(1, leafW - 2), 4);
    }
  }

  // Kapı üstü uyarı LED ışığı & "DIT DIT!" göstergesi
  let ledColor = '#4ade80';
  if (state === 'warn') {
    ledColor = Math.floor(time * 12) % 2 === 0 ? '#f59e0b' : '#fef08a';
  } else if (state === 'closed') {
    ledColor = '#ef4444';
  }
  ctx.fillStyle = ledColor;
  ctx.beginPath();
  ctx.arc(doorX + doorW / 2, trainTopY + 15, 5, 0, Math.PI * 2);
  ctx.fill();

  if (state === 'warn') {
    const pulse = 0.9 + 0.1 * Math.sin(time * 18);
    ctx.save();
    ctx.translate(doorX + doorW / 2, trainTopY - 12);
    ctx.scale(pulse, pulse);
    ctx.fillStyle = '#fef08a';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-26, -10, 52, 20, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.font = '900 10px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DIT DIT!', 0, 0.5);
    ctx.restore();
  }

  ctx.restore();
}

// Eski isimle yönlendirme (geriye dönük güvence)
export function drawMarmarayDoor(ctx, obj, time) {
  drawMarmarayTrain(ctx, obj, time);
}

/**
 * 1. Bölge Yeni Engeli: PSİKOPAT KAZ!
 * - Paytak paytak ama çatık kaşla sinirli devriye gezer; Enes yaklaşınca kanat çırpıp "VAK!" der!
 */
export function drawPsychoGooseHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const bottomY = h.y + h.h;
  const dir = (h.vx || 1) >= 0 ? 1 : -1;
  const aggro = Boolean(h.aggro);
  const waddleSpeed = aggro ? 15 : 8.5;
  const waddle = Math.sin(time * waddleSpeed + h.startX);
  const bob = Math.abs(waddle) * (aggro ? 3.2 : 1.8);

  ctx.translate(cx, bottomY);

  // Ayak gölgesi
  ctx.fillStyle = 'rgba(20, 22, 42, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.scale(dir, 1);
  if (aggro) {
    for (let i = 0; i < 4; i++) {
      const p = (time * 2.6 + i / 4) % 1;
      ctx.fillStyle = 'rgba(255,240,215,' + (0.62 * (1 - p)) + ')';
      ctx.beginPath();
      ctx.ellipse(-10 - p * 29, -p * (8 + i * 4), 5, 2.5, p, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  // Turuncu paytak perdeli ayaklar
  ctx.strokeStyle = '#f97316';
  ctx.fillStyle = '#f97316';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  const fL = -5 - waddle * 5;
  const fR = 5 + waddle * 5;
  ctx.beginPath();
  ctx.moveTo(-4, -12 - bob);
  ctx.lineTo(fL, -2);
  ctx.moveTo(4, -12 - bob);
  ctx.lineTo(fR, -2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(fL + 3, -1.5, 5, 2.2, 0, 0, Math.PI * 2);
  ctx.ellipse(fR + 3, -1.5, 5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tombul beyaz kaz gövdesi & kalkık kuyruk
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(-2, -18 - bob, 16, 11.5, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Kuyruk tüyü
  ctx.beginPath();
  ctx.moveTo(-16, -21 - bob);
  ctx.lineTo(-23, -27 - bob);
  ctx.lineTo(-15, -14 - bob);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Çırpan kanatlar (aggro olunca çılgınca havaya kalkar!)
  const wingFlap = aggro ? Math.sin(time * 26) * 0.65 - 0.55 : Math.sin(time * 6) * 0.12;
  ctx.save();
  ctx.translate(-3, -22 - bob);
  ctx.rotate(wingFlap);
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-2, -3, 11, 6, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Uzun eğri kaz boynu & sinirli kafa (aggro olunca ileri uzanır!)
  const neckReach = aggro ? 6 : 0;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(9, -22 - bob);
  ctx.quadraticCurveTo(13 + neckReach * 0.5, -34 - bob, 14 + neckReach, -38 - bob);
  ctx.stroke();

  const hx = 15 + neckReach;
  const hy = -40 - bob;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(hx, hy, 8.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Turuncu açık gaga (bağırırken açılır!)
  const beakOpen = aggro ? 2.5 + Math.abs(Math.sin(time * 18)) * 2.2 : 0.8;
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.moveTo(hx + 6, hy - 2);
  ctx.lineTo(hx + 16, hy - 1 - beakOpen * 0.5);
  ctx.lineTo(hx + 7, hy + 1);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx + 6, hy + 1);
  ctx.lineTo(hx + 15, hy + 2 + beakOpen * 0.7);
  ctx.lineTo(hx + 6, hy + 3.5);
  ctx.closePath();
  ctx.fill();

  // Göz & PSİKOPAT ÇATIK KAŞ!
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(hx + 2.5, hy - 1.5, 1.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(hx - 2, hy - 6.5);
  ctx.lineTo(hx + 6, hy - 3.8);
  ctx.stroke();

  ctx.restore();

  // Enes yaklaşınca tepesinde çıkan komik "VAK!" balonu
  if (aggro) {
    const pop = 0.92 + 0.1 * Math.sin(time * 18);
    ctx.save();
    ctx.translate(dir * 8, -62 - bob);
    ctx.scale(pop, pop);
    ctx.fillStyle = '#fff9db';
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-22, -11, 44, 21, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c2410c';
    ctx.font = '900 11px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VAK!', 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Canlı Ortaköy Kumpircisi — dumanı tüten kumpirle sağa sola koşan enerjik esnaf!
 */
export function drawKumpirciHazard(ctx, h, time) {
  ctx.save();
  const alpha = h.defeated ? Math.max(0, h.fadeTimer || 0) : 1;
  ctx.globalAlpha = alpha;

  const cx = h.x + h.w / 2;
  const bottomY = h.y + h.h;
  const dir = (h.vx || 1) >= 0 ? 1 : -1;
  const run = Math.sin(time * 10 + h.startX);
  const bob = Math.abs(run) * 3;

  ctx.translate(cx, bottomY);

  ctx.fillStyle = 'rgba(20, 18, 36, 0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, -16 - bob);
  ctx.lineTo(-7 - run * 6, -2);
  ctx.moveTo(5, -16 - bob);
  ctx.lineTo(7 + run * 6, -2);
  ctx.stroke();

  // Gövde: çizgili tişört + fular + beyaz esnaf önlüğü
  ctx.fillStyle = '#e76f51';
  ctx.beginPath();
  ctx.roundRect(-13, -39 - bob, 26, 25, 7);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(-10, -34 - bob, 20, 22, 4);
  ctx.fill();
  ctx.stroke();

  // Kırmızı fular detayı
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(-6, -38 - bob);
  ctx.lineTo(6, -38 - bob);
  ctx.lineTo(0, -32 - bob);
  ctx.closePath();
  ctx.fill();

  // Kafa + neşeli bıyıklı yüz
  ctx.fillStyle = '#f8d2b4';
  ctx.beginPath();
  ctx.arc(0, -49 - bob, 11.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(dir * 3 - 3, -50 - bob, 1.7, 0, Math.PI * 2);
  ctx.arc(dir * 3 + 3.5, -50 - bob, 1.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#472d22';
  ctx.beginPath();
  ctx.ellipse(dir * 2.5 - 2.5, -45.5 - bob, 3.8, 1.7, -0.2, 0, Math.PI * 2);
  ctx.ellipse(dir * 2.5 + 3.2, -45.5 - bob, 3.8, 1.7, 0.2, 0, Math.PI * 2);
  ctx.fill();

  const hatLift = h.defeated ? (1 - alpha) * 26 : 0;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#e76f51';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-10, -64 - bob - hatLift, 20, 7, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e76f51';
  ctx.fillRect(-11, -58 - bob - hatLift, 22, 3);

  // Dumanı tüten dev KUMPİR tepsisi
  const trayX = dir * 18;
  const trayY = -28 - bob;
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.ellipse(trayX, trayY + 4, 12.5, 3.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.ellipse(trayX, trayY, 9.8, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.ellipse(trayX, trayY - 2, 7.6, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(trayX - 4, trayY - 4, 3, 2);
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(trayX + 1, trayY - 4.5, 3, 2);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.lineWidth = 1.5;
  for (const ox of [-3, 3]) {
    const sy = ((time * 18 + ox * 5) % 13);
    ctx.beginPath();
    ctx.moveTo(trayX + ox, trayY - 6 - sy);
    ctx.quadraticCurveTo(trayX + ox + 3, trayY - 10 - sy, trayX + ox - 1, trayY - 15 - sy);
    ctx.stroke();
  }

  if (!h.defeated) {
    const callCycle = (time + (h.callOffset || 0)) % 4.6;
    if (callCycle < 1.55) {
      const a = Math.min(1, callCycle * 4, (1.55 - callCycle) * 4);
      ctx.globalAlpha = a * 0.94;
      const label = 'Gel bakalım!';
      ctx.font = '800 10.5px "Nunito", "Segoe UI", sans-serif';
      const bw = ctx.measureText(label).width + 14;
      ctx.fillStyle = '#fff9eb';
      ctx.strokeStyle = '#e76f51';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -88 - bob, bw, 20, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7c2d12';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 0, -77.5 - bob);
    }
  }

  ctx.restore();
}

export function drawNotifBellHazard() {
  // 1. Bölgede kırmızı bildirim zili kaldırıldı; yerine Psikopat Kaz eklendi.
}

// =========================================================
// 5. 3 ÖZEL HİKAYE OBJESİ YEDEK ÇİZİMLERİ (objeler/ yoksa)
// =========================================================

export function drawSinopMantisiFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 2);

  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = '#4a90d9';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 5, 17, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f3d19c';
  ctx.strokeStyle = '#c58b4e';
  ctx.lineWidth = 1.2;
  for (const [mx, my] of [[-7, 3], [0, 5], [7, 3], [-4, -1], [4, -1]]) {
    ctx.beginPath();
    ctx.ellipse(mx, my, 5, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 8.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#e63946';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, 0);
  ctx.quadraticCurveTo(0, -3, 5, 1);
  ctx.stroke();

  const sBob = Math.sin(time * 4) * 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-3, -7 + sBob);
  ctx.quadraticCurveTo(-1, -12 + sBob, -3, -15 + sBob);
  ctx.moveTo(4, -6 - sBob * 0.6);
  ctx.quadraticCurveTo(6, -11 - sBob * 0.6, 4, -14 - sBob * 0.6);
  ctx.stroke();

  ctx.restore();
}

export function drawMaviBileklikFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.sin(time * 3) * 0.08);

  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 10, 0, 0, Math.PI * 2);
  ctx.stroke();

  const colors = ['#3b82f6', '#1e3a8a', '#7dd3fc', '#e2e8f0', '#2563eb'];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 13, Math.sin(a) * 10, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(0, 13.5, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawMaviCicekFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 2);
  ctx.rotate(Math.sin(time * 3.2) * 0.07);

  ctx.strokeStyle = '#38a169';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.quadraticCurveTo(-2, 10, 0, 16);
  ctx.stroke();

  ctx.fillStyle = '#48bb78';
  ctx.beginPath();
  ctx.ellipse(-6, 10, 5.5, 2.6, -0.45, 0, Math.PI * 2);
  ctx.ellipse(6, 11, 5.5, 2.6, 0.45, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ctx.fillStyle = i % 2 === 0 ? '#60a5fa' : '#3b82f6';
    ctx.strokeStyle = '#eff6ff';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 8.5, Math.sin(a) * 8.5 - 3, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -3, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

// =========================================================
// 6. DM, Story ve ilerleme sayaçları
// =========================================================

/**
 * Yıldız Sarayı ilk story anlık yumuşak kamera flaşı (gözü yormaz).
 */
export function drawCameraFlash(ctx, viewW, viewH, alpha, subjectX) {
  if (!alpha || alpha <= 0.01) return;
  ctx.save();
  ctx.fillStyle = `rgba(255, 252, 245, ${Math.min(0.68, alpha).toFixed(3)})`;
  ctx.fillRect(0, 0, viewW, viewH);
  if (Number.isFinite(subjectX)) {
    ctx.strokeStyle = '#fff8dd';
    ctx.globalAlpha = Math.min(1, alpha * 5);
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (const side of [-1, 1]) {
      for (const top of [-1, 1]) {
        const x = subjectX + side * (110 + 34 * alpha);
        const y = 286 + top * 100;
        ctx.moveTo(x - side * 20, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y - top * 20);
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Zelda DM veya Yıldız Sarayı "İlk Story" yanıt kartı (ekran üst ortada, HUD altında).
 */
export function drawZeldaDmNotification(ctx, notif, viewW, time, top = 58) {
  if (!notif || notif.timer <= 0) return;
  ctx.save();

  const fadeIn = Math.min(1, (notif.duration - notif.timer) * 5 + 0.1);
  const fadeOut = Math.min(1, notif.timer * 3.5);
  const alpha = Math.max(0, Math.min(1, fadeIn, fadeOut));
  const slideY = (1 - fadeIn) * -14;

  ctx.globalAlpha = alpha;
  const isStory = Boolean(notif.storyMode);
  const sender = notif.sender || (isStory ? 'Zelda • Hikayeni Beğendi' : 'Zelda • DM');
  const text = notif.text || '';

  ctx.font = '800 15.5px "Nunito", "Segoe UI", sans-serif';
  const rows=messageRows(ctx,text,viewW-128);
  const textW=Math.max(0,...rows.map(row=>ctx.measureText(row).width));
  ctx.font = '900 12px "Nunito", "Segoe UI", sans-serif';
  const senderW = ctx.measureText(sender).width;

  const extraRight = isStory ? 50 : 24;
  const cardW = Math.max(210, Math.min(viewW - 32, Math.max(textW, senderW) + 64 + extraRight));
  const cardH = (isStory ? 58 : 54) + Math.max(0,rows.length-1)*19;
  const cx = viewW / 2;
  const bx = cx - cardW / 2;
  const by = top + slideY;

  ctx.fillStyle = 'rgba(30, 20, 48, 0.24)';
  ctx.beginPath();
  ctx.roundRect(bx, by + 3, cardW, cardH, 27);
  ctx.fill();

  const bg = ctx.createLinearGradient(bx, by, bx + cardW, by);
  bg.addColorStop(0, 'rgba(255, 245, 250, 0.98)');
  bg.addColorStop(1, 'rgba(246, 238, 255, 0.98)');
  ctx.fillStyle = bg;
  ctx.strokeStyle = isStory ? '#fb7185' : '#f472b6';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, cardW, cardH, 27);
  ctx.fill();
  ctx.stroke();

  // Zelda'nın gerçek yüz fotoğrafı (Story modunda renkli Instagram hikaye halkası!)
  if (isStory) {
    const ringGrad = ctx.createLinearGradient(bx + 8, by + 8, bx + 46, by + 46);
    ringGrad.addColorStop(0, '#f59e0b');
    ringGrad.addColorStop(0.5, '#ec4899');
    ringGrad.addColorStop(1, '#8b5cf6');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(bx + 29, by + cardH / 2, 21.5, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawCharacterHead(ctx, 'zelda', notif.expression || 'mutlu', bx + 29, by + cardH / 2 + 1, 18, 1, {
    showDecor: false,
    mirrorWithFacing: false,
    framed: !isStory,
    noShadow: true,
  });

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#be185d';
  ctx.font = '900 12px "Nunito", "Segoe UI", sans-serif';
  ctx.fillText(sender, bx + 58, by + 18);

  ctx.fillStyle = '#2d2240';
  ctx.font = '800 15.5px "Nunito", "Segoe UI", sans-serif';
  rows.forEach((row,i)=>ctx.fillText(row,bx+58,by+37+19*i));

  // Story modunda sağda minik hikaye kartı önizlemesi + atan ❤️
  if (isStory) {
    const tx = bx + cardW - 36;
    const ty = by + 8;
    ctx.fillStyle = '#f8d7a8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(tx, ty, 24, 34, 5);
    ctx.fill();
    ctx.stroke();
    // Minik saray kubbesi ikonu
    ctx.fillStyle = '#7c4d66';
    ctx.beginPath();
    ctx.arc(tx + 12, ty + 18, 6, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(tx + 5, ty + 18, 14, 10);

    const beat = 1 + Math.sin(time * 9) * 0.16;
    ctx.save();
    ctx.translate(tx + 22, ty + 30);
    ctx.scale(beat, beat);
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❤️', 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

export function drawLevel1CornerPill(ctx, playerX, commonFound, commonTotal, stepProgress, time, celebration, viewW) {
  ctx.save();
  if (time < 2.65 && playerX < 1910) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, time * 3, (2.65 - time) * 2);
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(18, 14, 34, 0.72)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#fff3da';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('21 Nisan 2026', viewW * 0.5, 162);
    ctx.font = '700 15.5px "Nunito", "Segoe UI", sans-serif';
    ctx.fillText('Düzce  ·  İlk mesaj', viewW * 0.5, 186);
    ctx.restore();
  }
  let label = '';
  let border = '#d8b4fe';
  let textCol = '#4c1d95';
  let bgCol = 'rgba(252, 245, 255, 0.9)';

  if (playerX < 1910 && commonTotal > 0) {
    label = commonFound >= commonTotal
      ? `✨ Ortak Yön: ${commonFound}/${commonTotal} Tamam!`
      : `✨ Ortak Yön: ${commonFound} / ${commonTotal}`;
    border = commonFound >= commonTotal ? '#f59e0b' : '#e879f9';
    textCol = commonFound >= commonTotal ? '#92400e' : '#581c87';
  } else if (playerX < 4115 || celebration > 0) {
    const steps = Math.round(Math.max(0, Math.min(1, stepProgress)) * 80000);
    const formatted = steps.toLocaleString('tr-TR');
    label = stepProgress >= 1 ? '✓ 80.000 adım tamam!' : '👟 ' + formatted + ' / 80.000 adım';
    border = '#fb923c';
    textCol = '#7c2d12';
    bgCol = 'rgba(255, 248, 238, 0.92)';
  } else {
    ctx.restore();
    return;
  }

  ctx.font = '800 14px "Nunito", "Segoe UI", sans-serif';
  const pw = ctx.measureText(label).width + 26;
  const ph = 30;
  const px = 14;
  const py = 72 + Math.sin(time * 2.2) * 0.8;

  ctx.fillStyle = bgCol;
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 15);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textCol;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, px + pw / 2, py + ph / 2 + 0.5);

  ctx.restore();
}
