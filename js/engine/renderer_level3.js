import { getNpcPhoto } from '../assets.js';

// 3. Bölüm ("DÜFEST & 4 Haziran") için indie oyun seviyesinde zengin görsel bileşenler:
// - 1. Bölge: Düzce'yi saran katmanlı dağlar, gölgeli bulutlar, detaylı fakülte binaları,
//   katmanlı ağaçlar, "DÜZCE ÜNİVERSİTESİ" giriş kemeri, papatyalı kampüs yolu, ahşap pergola platformları
// - 2. Bölge: Taranan konser spot ışıkları, zıplayan festival kalabalığı silüetleri,
//   dolu & yaşayan KAHVE / DÜFEST stantları, çelik sahne iskeleleri & ışık truss'ları
// - 3. Bölge: Estetik Bolu Dağı Tüneli & detaylı sportif otobüs çizimi
// - Final: Modern eğimli çatılı, sıcak ışıklı, banklı, saksılı, park etmiş otobüslü Düzce Otogarı

export function drawDaySun(ctx, viewW, viewH, camX, time, atmo) {
  if (!atmo.sunAlpha || atmo.sunAlpha <= 0.02) return;
  ctx.save();
  const sunX = viewW * 0.78 - (camX * 0.015) % 220;
  const sunY = viewH * (atmo.sunYRatio ?? 0.2);
  const pulse = Math.sin(time * 1.6) * 4;

  // Çok katmanlı sıcak güneş halesi
  const outerGlow = ctx.createRadialGradient(sunX, sunY, 18, sunX, sunY, 128 + pulse);
  outerGlow.addColorStop(0, `rgba(255, 248, 200, ${(atmo.sunAlpha * 0.55).toFixed(2)})`);
  outerGlow.addColorStop(0.4, `rgba(255, 214, 138, ${(atmo.sunAlpha * 0.26).toFixed(2)})`);
  outerGlow.addColorStop(1, 'rgba(255, 195, 110, 0)');
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 132, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = `rgba(255, 250, 214, ${(atmo.sunAlpha * 0.96).toFixed(2)})`;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Gölgeli, estetik katmanlı bulut çizimi (gündüz ve gün batımı için).
 */
export function drawShadedCloud(ctx, x, y, scale = 1, tint = '#ffffff', shadowTint = 'rgba(182, 212, 238, 0.55)') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Alt yumuşak gölge
  ctx.fillStyle = shadowTint;
  ctx.beginPath();
  ctx.arc(2, 6, 20, 0, Math.PI * 2);
  ctx.arc(24, 3, 25, 0, Math.PI * 2);
  ctx.arc(48, 6, 18, 0, Math.PI * 2);
  ctx.fill();

  // Üst parlak bulut gövdesi
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.arc(0, 2, 20, 0, Math.PI * 2);
  ctx.arc(22, -5, 26, 0, Math.PI * 2);
  ctx.arc(46, 2, 18, 0, Math.PI * 2);
  ctx.arc(22, 6, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * 1. Bölge — Düzce'yi saran uzak katmanlı dağlar + detaylı fakülte binaları & katmanlı ağaçlar!
 */
export function drawCampusSilhouette(ctx, viewW, viewH, camX, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // En arkada Düzce'yi saran katmanlı uzak yeşil-mavi dağ silüetleri (parallax 0.12)
  ctx.fillStyle = '#6da9b8';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 40; x += 40) {
    const wx = x + camX * 0.12;
    const y = viewH - 180 - Math.abs(Math.sin(wx * 0.0028)) * 62 - Math.cos(wx * 0.006) * 14;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Orta yeşil tepe sırtı (parallax 0.18)
  ctx.fillStyle = '#6db891';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 36; x += 36) {
    const wx = x + camX * 0.18;
    const y = viewH - 134 - Math.sin(wx * 0.0046 + 0.8) * 26;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Detaylı fakülte binaları (parallax 0.25) — ton farkı, eğimli çatı, giriş kapısı, cam yansıması
  const baseLine = viewH - 72;
  const span = 290;
  const wallTones = ['#eef3f8', '#f6efe6', '#e6eff5'];
  const roofTones = ['#c76c58', '#b95d4c', '#d17c60'];

  for (let i = -1; i < Math.ceil(viewW / span) + 2; i++) {
    const seed = Math.floor((camX * 0.25) / span) + i;
    const x = seed * span - camX * 0.25;
    const variant = Math.abs(seed) % 3;
    const bw = 126 + variant * 16;
    const bh = 74 + ((Math.abs(seed * 29) % 3) * 14);

    // Bina ana gövde
    ctx.fillStyle = wallTones[variant];
    ctx.fillRect(x, baseLine - bh, bw, bh + 18);

    // Yan gölge şeridi (derinlik hissi)
    ctx.fillStyle = 'rgba(52, 74, 102, 0.1)';
    ctx.fillRect(x + bw - 18, baseLine - bh, 18, bh + 18);

    // Eğimli kiremit çatı
    ctx.fillStyle = roofTones[variant];
    ctx.beginPath();
    ctx.moveTo(x - 7, baseLine - bh);
    ctx.lineTo(x + 12, baseLine - bh - 18);
    ctx.lineTo(x + bw - 12, baseLine - bh - 18);
    ctx.lineTo(x + bw + 7, baseLine - bh);
    ctx.closePath();
    ctx.fill();

    // Pencereler + çapraz gökyüzü yansıması
    const cols = Math.floor((bw - 24) / 24);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = x + 14 + c * 24;
        const wy = baseLine - bh + 14 + r * 24;
        // Giriş kapısı boşluğunu koru
        if (r === 1 && c === Math.floor(cols / 2)) continue;
        ctx.fillStyle = '#7bb0d4';
        ctx.fillRect(wx, wy, 14, 15);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + 9, wy);
        ctx.lineTo(wx, wy + 10);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Sütunlu fakülte giriş kapısı
    const doorX = x + bw / 2 - 12;
    ctx.fillStyle = '#5c728a';
    ctx.beginPath();
    ctx.roundRect(doorX, baseLine - 26, 24, 30, [5, 5, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#b9dcf0';
    ctx.fillRect(doorX + 4, baseLine - 21, 16, 20);
    // Küçük giriş saçağı
    ctx.fillStyle = '#475569';
    ctx.fillRect(doorX - 5, baseLine - 30, 34, 4.5);

    // Arka katmanlı bahar ağacı
    drawLayeredTree(ctx, x + bw + 34, baseLine + 8, 0.85);
  }
  ctx.restore();
}

export function drawBoluMountains(ctx, viewW, viewH, camX, alpha) {
  if (!alpha || alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Uzak puslu mavi-yeşil Bolu Dağı zirveleri
  ctx.fillStyle = '#5a9e91';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 40; x += 40) {
    const wx = x + camX * 0.14;
    const y = viewH - 178 - Math.abs(Math.sin(wx * 0.0029)) * 78 - Math.sin(wx * 0.007) * 16;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Yakın koyu yeşil çam tepeleri
  ctx.fillStyle = '#3b7e63';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 30; x += 30) {
    const wx = x + camX * 0.28;
    const y = viewH - 112 - Math.sin(wx * 0.006 + 1) * 28 - Math.cos(wx * 0.012) * 12;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// =========================================================
// DÜNYA YAPILARI (LANDMARKS)
// =========================================================

/**
 * 1. Bölge Başlangıcı — Şık "DÜZCE ÜNİVERSİTESİ" Kampüs Giriş Kemeri!
 */
export function drawUniversityGate(ctx, x, groundY) {
  ctx.save();
  const w = 188;
  const h = 136;
  const topY = groundY - h;

  // Sol ve sağ taş kapı sütunları
  for (const sx of [x, x + w - 20]) {
    ctx.fillStyle = '#e7dfd4';
    ctx.strokeStyle = '#7c6f64';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(sx, topY + 24, 20, h - 24, 4);
    ctx.fill();
    ctx.stroke();

    // Sütun tepesi küre başlık
    ctx.fillStyle = '#d4c6b4';
    ctx.beginPath();
    ctx.arc(sx + 10, topY + 20, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Lacivert-altın şık giriş kemeri alınlığı
  ctx.fillStyle = '#1e3a5f';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x - 10, topY + 2, w + 20, 32, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 13px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎓 DÜZCE ÜNİVERSİTESİ', x + w / 2, topY + 18.5);
  ctx.restore();
}

/**
 * 2. Bölge — DÜFEST Sahnesi + Gökyüzüne Taranan Konser Spot Işıkları + Zıplayan Kalabalık Silüetleri!
 */
export function drawDufestStage(ctx, x, groundY, time) {
  ctx.save();
  const w = 330;
  const h = 198;
  const topY = groundY - h;

  // Gökyüzüne doğru yavaşça sağa-sola taranan yarı saydam konser spot ışığı hüzmeleri
  const beamColors = [
    'rgba(255, 118, 178, 0.24)',
    'rgba(255, 224, 108, 0.24)',
    'rgba(104, 214, 255, 0.24)',
    'rgba(199, 125, 255, 0.22)',
  ];
  for (let i = 0; i < 4; i++) {
    const bx = x + 42 + i * 82;
    const angle = Math.sin(time * (1.2 + i * 0.25) + i * 1.5) * 0.44;
    ctx.save();
    ctx.translate(bx, topY + 24);
    ctx.rotate(angle);
    ctx.fillStyle = beamColors[i];
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(10, 0);
    ctx.lineTo(68, -260);
    ctx.lineTo(-68, -260);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sahne arka duvarı (derin mor-lacivert gradyan)
  const bg = ctx.createLinearGradient(0, topY + 34, 0, groundY - 22);
  bg.addColorStop(0, '#2a1f47');
  bg.addColorStop(1, '#463268');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x + 22, topY + 34, w - 44, h - 54, [8, 8, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Arka dijital LED ekolayzer çubukları
  for (let b = 0; b < 11; b++) {
    const barH = 14 + Math.abs(Math.sin(time * 5.5 + b * 0.7)) * 34;
    ctx.fillStyle = b % 2 === 0 ? 'rgba(255, 128, 176, 0.35)' : 'rgba(125, 211, 252, 0.35)';
    ctx.fillRect(x + 56 + b * 20, groundY - 28 - barH, 12, barH);
  }

  // Truss / üst sahne çatısı
  ctx.fillStyle = '#3b3260';
  ctx.beginPath();
  ctx.roundRect(x, topY, w, 38, 10);
  ctx.fill();
  ctx.strokeStyle = '#ff9eb5';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = '#fff3b8';
  ctx.font = '900 26px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✨ DÜFEST ✨', x + w / 2, topY + 20);

  // Renkli parlayan sahne ampulleri
  const colors = ['#ff6b8b', '#ffd55a', '#7dd3fc', '#86efac'];
  for (let i = 0; i < 10; i++) {
    const lx = x + 28 + i * 30;
    const pulse = 0.65 + 0.35 * Math.sin(time * 6 + i);
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(lx, topY + 42, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Yan dev hoparlörler
  for (const sx of [x + 8, x + w - 34]) {
    ctx.fillStyle = '#1f1d30';
    ctx.fillRect(sx, groundY - 96, 26, 76);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sx, groundY - 96, 26, 76);
    const beat = 1 + Math.sin(time * 12) * 0.08;
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(sx + 13, groundY - 72, 8 * beat, 0, Math.PI * 2);
    ctx.arc(sx + 13, groundY - 42, 9 * beat, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sahne platformu
  ctx.fillStyle = '#4f4673';
  ctx.fillRect(x, groundY - 22, w, 22);
  ctx.fillStyle = '#ffd55a';
  ctx.fillRect(x, groundY - 22, w, 4);

  // Uzakta ritimle hafifçe zıplayan festival kalabalığı silüetleri!
  ctx.fillStyle = 'rgba(34, 24, 58, 0.72)';
  for (let c = 0; c < 13; c++) {
    const cx = x + 24 + c * 23;
    const jump = Math.abs(Math.sin(time * 6.2 + c * 0.9)) * 7;
    ctx.beginPath();
    ctx.arc(cx, groundY - 24 - jump, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, groundY - 8 - jump * 0.7, 9, 12, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // Havaya kalkan coşkulu kollar (bazı kişilerde)
    if (c % 2 === 0) {
      ctx.strokeStyle = 'rgba(34, 24, 58, 0.72)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 5, groundY - 16 - jump);
      ctx.lineTo(cx - 10, groundY - 30 - jump);
      ctx.moveTo(cx + 5, groundY - 16 - jump);
      ctx.lineTo(cx + 10, groundY - 30 - jump);
      ctx.stroke();
    }
  }

  ctx.restore();
}

export function drawBuntingFlags(ctx, x1, y1, x2, y2, time) {
  ctx.save();
  const sway = Math.sin(time * 2.2 + x1 * 0.01) * 5;
  const midX = (x1 + x2) / 2;
  const sagY = Math.max(y1, y2) + 34 + sway;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, sagY, x2, y2);
  ctx.stroke();

  const colors = ['#ff6b8b', '#ffd55a', '#5fb4f2', '#7ae582', '#ff9f68', '#c77dff'];
  const count = Math.max(6, Math.floor((x2 - x1) / 34));
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * sagY + t * t * y2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(bx - 8, by);
    ctx.lineTo(bx + 8, by);
    ctx.lineTo(bx + Math.sin(time * 4 + i) * 2, by + 18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/**
 * 2. Bölge — Dolu & Yaşayan KAHVE / DÜFEST Stantları!
 * (Kahve makinesi, karton bardaklar, kara tahta menü, sıcak sarı stant ışıkları, minik bayraklar!)
 */
export function drawFestivalBooth(ctx, x, groundY, color = '#ff8e7e', label = 'KAHVE', time = 0) {
  ctx.save();
  const w = 116;
  const h = 92;
  const topY = groundY - h;

  // Arka sıcak stant içi ışık halesi
  const aura = ctx.createRadialGradient(x + w / 2, groundY - 52, 8, x + w / 2, groundY - 52, 76);
  aura.addColorStop(0, 'rgba(255, 218, 134, 0.36)');
  aura.addColorStop(1, 'rgba(255, 200, 120, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x + w / 2, groundY - 52, 76, 0, Math.PI * 2);
  ctx.fill();

  // Arka koyu ahşap tezgah içi
  ctx.fillStyle = '#4a3230';
  ctx.fillRect(x + 8, topY + 22, w - 16, h - 54);

  // Kara tahta minik menü panosu (arka duvarda)
  ctx.fillStyle = '#1f2937';
  ctx.strokeStyle = '#d4a373';
  ctx.lineWidth = 1.6;
  ctx.fillRect(x + 18, topY + 30, 34, 22);
  ctx.strokeRect(x + 18, topY + 30, 34, 22);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x + 22, topY + 36);
  ctx.lineTo(x + 46, topY + 36);
  ctx.moveTo(x + 22, topY + 41);
  ctx.lineTo(x + 42, topY + 41);
  ctx.moveTo(x + 22, topY + 46);
  ctx.lineTo(x + 45, topY + 46);
  ctx.stroke();

  // Ahşap direkler
  ctx.fillStyle = '#7c523b';
  ctx.fillRect(x + 6, topY + 20, 6, h - 20);
  ctx.fillRect(x + w - 12, topY + 20, 6, h - 20);

  // Tezgah üstü objeler (Kahve makinesi + karton bardaklar / hediyelikler)
  const counterY = groundY - 36;
  if (label === 'KAHVE') {
    // Espresso / kahve makinesi
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(x + 22, counterY - 20, 22, 20);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 25, counterY - 14, 16, 10);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(x + 28, counterY - 17, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // Dizili karton kahve bardakları
    for (const cx of [x + 58, x + 70, x + 82]) {
      ctx.fillStyle = '#fff5e6';
      ctx.fillRect(cx, counterY - 11, 8, 11);
      ctx.fillStyle = '#c87758';
      ctx.fillRect(cx, counterY - 7, 8, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 1, counterY - 13, 10, 2.5);
    }
  } else {
    // DÜFEST bileklik / ikram bardakları & minik süsler
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = ['#ff6b8b', '#ffd55a', '#7dd3fc', '#86efac'][i];
      ctx.beginPath();
      ctx.roundRect(x + 24 + i * 18, counterY - 13, 12, 13, 3);
      ctx.fill();
    }
  }

  // Ön ahşap/krem tezgah gövdesi
  ctx.fillStyle = '#fff4e3';
  ctx.strokeStyle = '#966b52';
  ctx.lineWidth = 2;
  ctx.fillRect(x + 6, counterY, w - 12, 36);
  ctx.strokeRect(x + 6, counterY, w - 12, 36);

  // Tezgah üst ahşap rafı
  ctx.fillStyle = '#a06a4a';
  ctx.fillRect(x + 3, counterY - 2, w - 6, 5);

  // Çizgili tente
  const stripes = 6;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? color : '#fff9f0';
    ctx.beginPath();
    ctx.roundRect(x + i * sw, topY, sw + 0.6, 24, [4, 4, 8, 8]);
    ctx.fill();
  }

  // Tente altında sıcak sarı parlayan mini stant ışıkları & minik üçgen bayraklar
  for (let i = 0; i < 5; i++) {
    const lx = x + 16 + i * 21;
    const pulse = 0.72 + 0.28 * Math.sin(time * 4.5 + i);
    ctx.fillStyle = `rgba(255, 224, 128, ${pulse.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(lx, topY + 25, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ön stant etiketi
  ctx.fillStyle = '#4b3730';
  ctx.font = '900 11px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, groundY - 14);
  ctx.restore();
}

export function drawProposalSpot(ctx, cx, groundY, time) {
  ctx.save();
  const aura = ctx.createRadialGradient(cx, groundY - 95, 16, cx, groundY - 95, 145);
  aura.addColorStop(0, 'rgba(255, 120, 152, 0.34)');
  aura.addColorStop(0.55, 'rgba(255, 200, 130, 0.16)');
  aura.addColorStop(1, 'rgba(255, 120, 152, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(cx, groundY - 95, 145, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 6; i++) {
    const cycle = (time * 0.22 + i * 0.18) % 1;
    const bx = cx + (i - 2.5) * 32 + Math.sin(time * 2 + i * 1.4) * 10;
    const by = groundY - 25 - cycle * 270;
    const alpha = cycle < 0.12 ? cycle / 0.12 : cycle > 0.85 ? (1 - cycle) / 0.15 : 0.92;
    drawMiniHeartBalloon(ctx, bx, by, 10 + (i % 2) * 2.5, alpha);
  }
  ctx.restore();
}

export function drawMiniHeartBalloon(ctx, x, y, size = 11, alpha = 0.95) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.8);
  ctx.quadraticCurveTo(x - 3, y + size * 1.6, x + 2, y + size * 2.4);
  ctx.stroke();

  ctx.translate(x, y);
  const s = size / 10;
  ctx.scale(s, s);
  ctx.fillStyle = '#ef3e5b';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-11, 1, -11, -9, -4.8, -9);
  ctx.bezierCurveTo(-1.4, -9, 0, -6, 0, -4.2);
  ctx.bezierCurveTo(0, -6, 1.4, -9, 4.8, -9);
  ctx.bezierCurveTo(11, -9, 11, 1, 0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.ellipse(-4, -4, 2.2, 1.3, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBoluTunnel(ctx, x, groundY, w = 520, time = 0) {
  ctx.save();
  const h = 185;
  const topY = groundY - h;

  ctx.fillStyle = '#336e55';
  ctx.beginPath();
  ctx.moveTo(x - 60, groundY);
  ctx.quadraticCurveTo(x + w * 0.28, topY - 96, x + w * 0.5, topY - 78);
  ctx.quadraticCurveTo(x + w * 0.78, topY - 98, x + w + 60, groundY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#5e6e82';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [28, 28, 0, 0]);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#181e2e';
  ctx.beginPath();
  ctx.roundRect(x + 18, topY + 34, w - 36, h - 34, [42, 42, 0, 0]);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let cx = x + 65; cx < x + w - 55; cx += 72) {
    ctx.fillRect(cx, topY + 38, 12, h - 38);
  }
  ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
  ctx.fillRect(x + 22, groundY - 22, w - 44, 5);

  for (let lx = x + 52; lx <= x + w - 52; lx += 62) {
    const pulse = 0.82 + 0.18 * Math.sin(time * 4 + lx * 0.05);
    ctx.fillStyle = `rgba(255, 216, 124, ${(0.28 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(lx, topY + 54, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3b8';
    ctx.fillRect(lx - 10, topY + 42, 20, 5);
  }

  ctx.fillStyle = '#15803d';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x + w / 2 - 104, topY - 14, 208, 32, 7);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 13px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BOLU DAĞI TÜNELİ • 2950 m', x + w / 2, topY + 2);
  ctx.restore();
}

/**
 * 4. Final — Sıcak, Modern ve Özenli Düzce Otogarı!
 * - Eğimli modern saçak/çatı, gökyüzü yansımalı + içi sıcak sarı ışıklı camlar, otomatik giriş kapısı
 * - Üst saçağa asılı PERON 1 • PERON 2 • PERON 3 tabelaları (Zelda/Enes asla üstüne binmez!)
 * - Duvarda detaylı saat, peron önünde ahşap bekleme bankları, saksılı süs ağaçları ve uzakta parkedilmiş otobüs silüeti
 */
export function drawDuzceTerminal(ctx, x, groundY, time) {
  ctx.save();
  const w = 408;
  const h = 238;
  const topY = groundY - h;

  // Uzakta sağ/arka tarafta park etmiş yolcu otobüsü silüeti (otogar derinliği)
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(x + w - 24, groundY - 58, 108, 48, [8, 12, 4, 4]);
  ctx.fill();
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(x + w - 14, groundY - 50, 88, 16);
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.arc(x + w + 2, groundY - 8, 9, 0, Math.PI * 2);
  ctx.arc(x + w + 64, groundY - 8, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ana bina cephesi (sıcak modern taş-krem gradyan)
  const facade = ctx.createLinearGradient(0, topY + 34, 0, groundY);
  facade.addColorStop(0, '#f7f2ea');
  facade.addColorStop(1, '#e6ded2');
  ctx.fillStyle = facade;
  ctx.strokeStyle = '#5c6675';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x, topY + 36, w, h - 36, [10, 10, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Alt granit kaide
  ctx.fillStyle = '#9aa5b4';
  ctx.fillRect(x + 2, groundY - 26, w - 4, 26);

  // Modern eğimli otogar çatısı & saçağı
  ctx.fillStyle = '#1e3a5f';
  ctx.beginPath();
  ctx.moveTo(x - 18, topY + 46);
  ctx.lineTo(x + 6, topY + 2);
  ctx.lineTo(x + w - 6, topY - 4);
  ctx.lineTo(x + w + 18, topY + 42);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Alt sıcak saçak şeridi
  ctx.fillStyle = '#d99b43';
  ctx.fillRect(x - 14, topY + 42, w + 28, 5);

  // "DÜZCE OTOGARI" ana tabelası (en üstte, konuşma balonları asla önüne geçmez!)
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 22px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DÜZCE OTOGARI', x + w / 2 - 14, topY + 21);

  // Duvarda detaylı terminal saati (sağ üstte)
  const clockX = x + w - 34;
  const clockY = topY + 20;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(clockX, clockY, 13.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Saat imleri
  ctx.fillStyle = '#334155';
  for (let m = 0; m < 12; m++) {
    const a = (m / 12) * Math.PI * 2;
    ctx.fillRect(clockX + Math.cos(a) * 10 - 0.8, clockY + Math.sin(a) * 10 - 0.8, 1.6, 1.6);
  }
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(clockX, clockY);
  ctx.lineTo(clockX, clockY - 7.5);
  ctx.moveTo(clockX, clockY);
  ctx.lineTo(clockX + Math.cos(time * 0.6) * 6.5, clockY + Math.sin(time * 0.6) * 6.5);
  ctx.stroke();

  // Üst saçağa temizce ASILI PERON 1 - 2 - 3 tabelaları (karakter kafalarının üstünde, hiç çakışmaz!)
  const peronSpecs = [
    { label: 'PERON 1', px: x + 68 },
    { label: 'PERON 2', px: x + 196 },
    { label: 'PERON 3', px: x + 324 },
  ];
  peronSpecs.forEach(({ label, px }) => {
    // İnce askı çubukları
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(px - 22, topY + 47);
    ctx.lineTo(px - 22, topY + 56);
    ctx.moveTo(px + 22, topY + 47);
    ctx.lineTo(px + 22, topY + 56);
    ctx.stroke();

    ctx.fillStyle = '#2563eb';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(px - 34, topY + 55, 68, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 10px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px, topY + 65.5);
  });

  // Sol ve sağ geniş camlar (gökyüzü yansıması + içeride sıcak sarı terminal ışıkları)
  const winY = topY + 84;
  const winH = 82;
  const drawTerminalWindow = (wx, ww) => {
    const wg = ctx.createLinearGradient(0, winY, 0, winY + winH);
    wg.addColorStop(0, '#9bd6f2');
    wg.addColorStop(0.55, '#d2edf8');
    wg.addColorStop(1, '#ffe5b4');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.roundRect(wx, winY, ww, winH, 6);
    ctx.fill();

    // İçeride sıcak sarı tavan avize ışıkları
    for (let lx = wx + 24; lx < wx + ww - 16; lx += 44) {
      ctx.fillStyle = 'rgba(255, 224, 134, 0.52)';
      ctx.beginPath();
      ctx.arc(lx, winY + 18, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff8d4';
      ctx.fillRect(lx - 7, winY + 8, 14, 4);
    }

    // Çapraz gökyüzü yansıması
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.moveTo(wx + 8, winY);
    ctx.lineTo(wx + 36, winY);
    ctx.lineTo(wx + 12, winY + winH);
    ctx.lineTo(wx, winY + winH);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(wx, winY, ww, winH);
  };

  drawTerminalWindow(x + 18, 128);
  drawTerminalWindow(x + w - 146, 128);

  // Orta cam otomatik terminal giriş kapısı
  const doorX = x + w / 2 - 42;
  const doorY = topY + 88;
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, 84, groundY - doorY, [8, 8, 0, 0]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 232, 168, 0.85)';
  ctx.fillRect(doorX + 8, doorY + 10, 32, groundY - doorY - 12);
  ctx.fillRect(doorX + 44, doorY + 10, 32, groundY - doorY - 12);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(doorX + 22, doorY + 2, 40, 5);

  // Peron önünde ahşap bekleme bankı (sol taraf) & saksılı süs ağaçları
  drawWaitingBench(ctx, x + 48, groundY);
  drawTerminalPlanter(ctx, x + 14, groundY);
  drawTerminalPlanter(ctx, x + w - 14, groundY);

  // Sarı peron güvenlik çizgileri
  ctx.fillStyle = '#facc15';
  for (let sx = x + 12; sx < x + w - 18; sx += 28) {
    ctx.fillRect(sx, groundY - 5, 16, 4);
  }

  ctx.restore();
}

function drawWaitingBench(ctx, x, groundY) {
  ctx.save();
  ctx.fillStyle = '#334155';
  ctx.fillRect(x + 6, groundY - 14, 4, 14);
  ctx.fillRect(x + 56, groundY - 14, 4, 14);
  ctx.fillStyle = '#a46c48';
  ctx.beginPath();
  ctx.roundRect(x, groundY - 26, 66, 7, 2);
  ctx.roundRect(x - 2, groundY - 16, 70, 5.5, 2);
  ctx.fill();
  ctx.restore();
}

function drawTerminalPlanter(ctx, cx, groundY) {
  ctx.save();
  ctx.fillStyle = '#b4654a';
  ctx.beginPath();
  ctx.roundRect(cx - 12, groundY - 18, 24, 18, [3, 3, 2, 2]);
  ctx.fill();
  ctx.fillStyle = '#3b8c5e';
  ctx.beginPath();
  ctx.arc(cx, groundY - 28, 12, 0, Math.PI * 2);
  ctx.arc(cx - 6, groundY - 22, 8, 0, Math.PI * 2);
  ctx.arc(cx + 6, groundY - 22, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5eb87e';
  ctx.beginPath();
  ctx.arc(cx - 3, groundY - 31, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// =========================================================
// ÇEVRE DETAYLARI & YAN KARAKTER (PRENSES SALİH)
// =========================================================

/**
 * Katmanlı yaprak kümeli bahar ağacı (tek düz daire yerine derinlikli çizim).
 */
export function drawLayeredTree(ctx, x, groundY, scale = 1) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  // Gövde & dallar
  ctx.fillStyle = '#734d37';
  ctx.fillRect(-6, -58, 12, 58);
  ctx.fillStyle = '#5b3b29';
  ctx.fillRect(1, -58, 5, 58);

  // Koyu arka yaprak kümesi
  ctx.fillStyle = '#378254';
  ctx.beginPath();
  ctx.arc(-18, -58, 22, 0, Math.PI * 2);
  ctx.arc(18, -56, 21, 0, Math.PI * 2);
  ctx.arc(0, -76, 26, 0, Math.PI * 2);
  ctx.fill();

  // Orta canlı yeşil yaprak kümesi
  ctx.fillStyle = '#4ea86d';
  ctx.beginPath();
  ctx.arc(-12, -66, 20, 0, Math.PI * 2);
  ctx.arc(14, -64, 18, 0, Math.PI * 2);
  ctx.arc(0, -82, 22, 0, Math.PI * 2);
  ctx.fill();

  // Güneş ışığı alan üst yaprak vurgusu
  ctx.fillStyle = '#7cd196';
  ctx.beginPath();
  ctx.arc(-6, -86, 13, 0, Math.PI * 2);
  ctx.arc(10, -74, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawCampusTree(ctx, x, groundY) {
  drawLayeredTree(ctx, x, groundY, 1.05);
}

export function drawHighwaySign(ctx, x, groundY, lines) {
  ctx.save();
  ctx.fillStyle = '#64748b';
  ctx.fillRect(x - 3, groundY - 82, 6, 82);

  ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
  let maxW = 86;
  for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width + 18);
  const bh = lines.length * 16 + 12;
  const bx = x - maxW / 2;
  const by = groundY - 82 - bh + 16;

  ctx.fillStyle = '#15803d';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(bx, by, maxW, bh, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((l, i) => ctx.fillText(l, x, by + 14 + i * 16));
  ctx.restore();
}

export function drawSalihNpc(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const bob = Math.sin(time * 3.2) * 1.6;

  for (let i = 0; i < 6; i++) {
    const ang = time * 1.4 + i * 1.1;
    const dx = Math.cos(ang) * (20 + (i % 2) * 10);
    const dy = -26 - (i * 8) + Math.sin(time * 2.5 + i) * 5;
    ctx.fillStyle = 'rgba(216, 198, 170, 0.45)';
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 7 + (i % 3) * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(20, 24, 42, 0.22)';
  ctx.beginPath();
  ctx.ellipse(x, y, 17, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 19 - bob);
  ctx.lineTo(x - 6, y - 3);
  ctx.moveTo(x + 5, y - 19 - bob);
  ctx.lineTo(x + 6, y - 3);
  ctx.stroke();

  ctx.fillStyle = '#a89f91';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x - 13, y - 42 - bob, 26, 25, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#d8c5a8';
  ctx.beginPath();
  ctx.arc(x - 5, y - 32 - bob, 4.5, 0, Math.PI * 2);
  ctx.arc(x + 6, y - 26 - bob, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // El sallayan kol (festivalde neşeyle el sallayan Prenses Salih!)
  const waveSwing = Math.sin(time * 9.5) * 4.5;
  ctx.strokeStyle = '#a89f91';
  ctx.lineWidth = 5.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 36 - bob);
  ctx.lineTo(x - 22 + waveSwing * 0.6, y - 51 - bob + Math.abs(waveSwing) * 0.25);
  ctx.moveTo(x + 12, y - 36 - bob);
  ctx.lineTo(x + 20, y - 26 - bob);
  ctx.stroke();

  ctx.fillStyle = '#f6d5bc';
  ctx.beginPath();
  ctx.arc(x - 22 + waveSwing * 0.6, y - 51 - bob + Math.abs(waveSwing) * 0.25, 3.4, 0, Math.PI * 2);
  ctx.arc(x + 20, y - 26 - bob, 3.3, 0, Math.PI * 2);
  ctx.fill();

  // Boyun bağlantısı
  ctx.fillStyle = '#f6d5bc';
  ctx.beginPath();
  ctx.roundRect(x - 4.2, y - 47 - bob, 8.4, 6.5, 3);
  ctx.fill();

  const salihPhoto = getNpcPhoto('salih');
  const headY = y - 64 - bob;

  if (salihPhoto) {
    // Gerçek şeffaf sticker kafa (fotolar/salih_kafa.png)
    const size = 56;
    ctx.save();
    ctx.translate(x, headY);
    ctx.rotate(Math.sin(time * 2.6) * 0.045);
    ctx.fillStyle = 'rgba(20, 22, 40, 0.2)';
    ctx.beginPath();
    ctx.ellipse(0, 21, 13, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(salihPhoto, -size / 2, -size * 0.54, size, size);

    // Minik altın Prenses Salih tacı (gerçek saçının üstüne şıkça oturur!)
    ctx.fillStyle = '#ffd55a';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.25;
    const crownBaseY = -size * 0.45;
    ctx.beginPath();
    ctx.moveTo(-9.5, crownBaseY);
    ctx.lineTo(-11, crownBaseY - 11);
    ctx.lineTo(-4.5, crownBaseY - 5);
    ctx.lineTo(0, crownBaseY - 13);
    ctx.lineTo(4.5, crownBaseY - 5);
    ctx.lineTo(11, crownBaseY - 11);
    ctx.lineTo(9.5, crownBaseY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else {
    // Yedek çizim kafa
    ctx.fillStyle = '#f6d5bc';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x, headY + 6, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3d3430';
    ctx.beginPath();
    ctx.arc(x, headY + 2, 15.5, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#2d2d42';
    ctx.beginPath();
    ctx.arc(x - 5, headY + 6, 2, 0, Math.PI * 2);
    ctx.arc(x + 5, headY + 6, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffd55a';
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 9, headY - 9);
    ctx.lineTo(x - 10, headY - 19);
    ctx.lineTo(x - 4, headY - 13);
    ctx.lineTo(x, headY - 21);
    ctx.lineTo(x + 4, headY - 13);
    ctx.lineTo(x + 10, headY - 19);
    ctx.lineTo(x + 9, headY - 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x - 24, y + 6, 48, 15, 7);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.font = '800 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Salih 👑', x, y + 13.5);

  ctx.restore();
}

// =========================================================
// KAMPÜS & DÜFEST & OTOYOL PLATFORM STİLLERİ
// =========================================================

/**
 * Taş bordürlü, çimen tutamlı, minik papatyalı ve çalılı kampüs yürüyüş yolu!
 */
export function drawCampusRoad(ctx, p) {
  // Alt toprak/parke dolgu
  ctx.fillStyle = '#b4987e';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  // Taş bordür & parke taşları
  ctx.fillStyle = '#c8ae94';
  for (let tx = p.x + 10; tx < p.x + p.w - 18; tx += 36) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 24, 26, 13, 4);
    ctx.fill();
  }
  ctx.fillStyle = '#d4cdc4';
  ctx.fillRect(p.x + 2, p.y + 15, p.w - 4, 6);
  ctx.strokeStyle = 'rgba(92, 82, 74, 0.3)';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 28; bx < p.x + p.w - 10; bx += 28) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 15);
    ctx.lineTo(bx, p.y + 21);
    ctx.stroke();
  }

  // Canlı bahar çimi üst şeridi
  ctx.fillStyle = '#58c076';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [10, 10, 3, 3]);
  ctx.fill();

  ctx.fillStyle = '#89e09f';
  ctx.fillRect(p.x + 6, p.y + 2.5, Math.max(8, p.w - 12), 3.5);

  // Çimen tutamları, küçük yeşil çalılar ve minik papatyalar!
  for (let gx = p.x + 26; gx < p.x + p.w - 28; gx += 62) {
    // Çimen tutamı
    ctx.fillStyle = '#45a862';
    ctx.beginPath();
    ctx.moveTo(gx - 5, p.y + 1);
    ctx.lineTo(gx - 2, p.y - 6);
    ctx.lineTo(gx + 1, p.y + 1);
    ctx.lineTo(gx + 4, p.y - 5);
    ctx.lineTo(gx + 7, p.y + 1);
    ctx.fill();

    // Minik papatya (her ikinci noktada)
    if (Math.floor(gx / 62) % 2 === 0) {
      const fx = gx + 18;
      const fy = p.y - 2;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(fx - 2.4, fy, 2.2, 0, Math.PI * 2);
      ctx.arc(fx + 2.4, fy, 2.2, 0, Math.PI * 2);
      ctx.arc(fx, fy - 2.4, 2.2, 0, Math.PI * 2);
      ctx.arc(fx, fy + 2.2, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffd55a';
      ctx.beginPath();
      ctx.arc(fx, fy, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawFestivalGround(ctx, p) {
  ctx.fillStyle = '#6b5368';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#7e627a';
  for (let tx = p.x + 10; tx < p.x + p.w - 20; tx += 38) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 22, 28, 15, 4);
    ctx.fill();
  }

  ctx.fillStyle = '#e8a87c';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [10, 10, 4, 4]);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 245, 224, 0.35)';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 3);
}

export function drawHighwayRoad(ctx, p) {
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 14, [8, 8, 3, 3]);
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  for (let sx = p.x + 18; sx < p.x + p.w - 24; sx += 46) {
    ctx.fillRect(sx, p.y + 24, 24, 4.5);
  }
}

export function drawCampusBenchPlatform(ctx, p) {
  ctx.fillStyle = '#334155';
  ctx.fillRect(p.x + 12, p.y + p.h - 2, 6, 12);
  ctx.fillRect(p.x + p.w - 18, p.y + p.h - 2, 6, 12);

  ctx.fillStyle = '#b4784d';
  ctx.strokeStyle = '#5c3b28';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 244, 224, 0.35)';
  ctx.fillRect(p.x + 5, p.y + 2.5, p.w - 10, 3);
}

/**
 * Kampüse yakışan ahşap pergola / çardak çatısı platformu!
 * (Eski mavi-beyaz çizgili hap platform tamamen kaldırıldı.)
 */
export function drawCampusCanopyPlatform(ctx, p) {
  ctx.save();
  // Yan ahşap destek dirsekleri
  ctx.fillStyle = '#6b442a';
  ctx.fillRect(p.x + 12, p.y + p.h - 2, 7, 13);
  ctx.fillRect(p.x + p.w - 19, p.y + p.h - 2, 7, 13);

  // Üst ahşap pergola kirişi
  ctx.fillStyle = '#a46c44';
  ctx.strokeStyle = '#54331e';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h - 2, 5);
  ctx.fill();
  ctx.stroke();

  // Ahşap çıta aralıkları
  ctx.fillStyle = '#c48a5c';
  for (let rx = p.x + 8; rx < p.x + p.w - 14; rx += 18) {
    ctx.fillRect(rx, p.y + 3, 11, p.h - 9);
  }

  // Kenarlardan sarkan minik yeşil sarmaşık yaprakları (bahar kampüsü dokunuşu!)
  ctx.fillStyle = '#4ea86d';
  ctx.beginPath();
  ctx.arc(p.x + 8, p.y + p.h, 5, 0, Math.PI * 2);
  ctx.arc(p.x + 16, p.y + p.h + 3, 4, 0, Math.PI * 2);
  ctx.arc(p.x + p.w - 10, p.y + p.h, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Detaylı Sportif "BOLU • DÜZCE" Yarış Otobüsü (beklerken ve otogarda dururken).
 * Eğimli ön cam, cam yansıması, parlayan farlar & kırmızı stop lambası, dönen jant detaylı tekerlekler, şoför silüeti!
 */
export function drawVerstappenBus(ctx, p, time) {
  const x = p.x;
  const roofY = p.y;
  const w = p.w;
  const bodyH = 56;
  const bounce = Math.sin(time * 10) * 0.6;

  ctx.save();
  ctx.translate(0, bounce);

  // Tavan çıtası
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.roundRect(x + 6, roofY, w - 16, 6, 3);
  ctx.fill();

  // Aerodinamik eğimli ön camlı otobüs gövdesi
  ctx.fillStyle = '#1e2952';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x + 8, roofY + 4);
  ctx.lineTo(x + w - 18, roofY + 4);
  ctx.quadraticCurveTo(x + w - 4, roofY + 6, x + w, roofY + 26);
  ctx.lineTo(x + w, roofY + bodyH - 4);
  ctx.quadraticCurveTo(x + w, roofY + bodyH + 4, x + w - 8, roofY + bodyH + 4);
  ctx.lineTo(x + 8, roofY + bodyH + 4);
  ctx.quadraticCurveTo(x, roofY + bodyH + 4, x, roofY + bodyH - 4);
  ctx.lineTo(x, roofY + 12);
  ctx.quadraticCurveTo(x, roofY + 4, x + 8, roofY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kırmızı sportif yan şerit + altın ince çizgi
  ctx.fillStyle = '#ef233c';
  ctx.fillRect(x + 2, roofY + 32, w - 5, 14);
  ctx.fillStyle = '#ffd55a';
  ctx.fillRect(x + 2, roofY + 31, w - 5, 2);

  // Damalı bayrak deseni
  const sq = 5;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#111827';
      ctx.fillRect(x + 8 + c * sq, roofY + 47 + r * sq, sq, sq);
      ctx.fillRect(x + w - 34 + c * sq, roofY + 47 + r * sq, sq, sq);
    }
  }

  // Yolcu camları + çapraz gökyüzü yansıması
  const winCount = 4;
  const winGap = 6;
  const winW = (w - 44 - winGap * (winCount - 1)) / winCount;
  for (let i = 0; i < winCount; i++) {
    const wx = x + 12 + i * (winW + winGap);
    ctx.fillStyle = '#a5dcf8';
    ctx.beginPath();
    ctx.roundRect(wx, roofY + 10, winW, 18, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.beginPath();
    ctx.moveTo(wx + 2, roofY + 10);
    ctx.lineTo(wx + 12, roofY + 10);
    ctx.lineTo(wx + 4, roofY + 28);
    ctx.lineTo(wx, roofY + 28);
    ctx.closePath();
    ctx.fill();
  }

  // Eğimli ön cam & şoför silüeti
  ctx.fillStyle = '#bae6fd';
  ctx.beginPath();
  ctx.moveTo(x + w - 26, roofY + 10);
  ctx.lineTo(x + w - 12, roofY + 10);
  ctx.lineTo(x + w - 5, roofY + 28);
  ctx.lineTo(x + w - 26, roofY + 28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(x + w - 16, roofY + 18, 4, 0, Math.PI * 2);
  ctx.fill();

  // Parlayan sarı ön far & kırmızı arka stop lambası
  ctx.fillStyle = '#fff59d';
  ctx.beginPath();
  ctx.roundRect(x + w - 7, roofY + 42, 6, 8, 2);
  ctx.fill();
  ctx.fillStyle = '#ff4d4f';
  ctx.beginPath();
  ctx.roundRect(x + 1, roofY + 42, 5, 8, 2);
  ctx.fill();

  // "BOLU • DÜZCE" yazısı
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(p.label || 'BOLU • DÜZCE', x + w / 2 - 4, roofY + 39.5);

  // Jant detaylı tekerlekler
  for (const wx of [x + 36, x + w - 38]) {
    const wy = roofY + bodyH + 4;
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(wx, wy, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(wx, wy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(wx, wy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// =========================================================
// ZORB TOPLARI, MUAVİN, NOTA, ÖZEL OBJE YEDEKLERİ & YENİ 3. BÖLÜM MEKANİKLERİ
// =========================================================

export function drawZorbBall(ctx, cx, cy, r, time, compress = 0, rollAngle = 0) {
  ctx.save();
  ctx.translate(cx, cy + compress * r * 0.28);
  ctx.scale(1 + compress * 0.22, 1 - compress * 0.28);

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
  grad.addColorStop(0.45, 'rgba(135, 215, 255, 0.42)');
  grad.addColorStop(0.85, 'rgba(255, 148, 198, 0.45)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.88)');

  ctx.fillStyle = grad;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.rotate(rollAngle);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.moveTo(-r * 0.56, 0);
  ctx.lineTo(r * 0.56, 0);
  ctx.moveTo(0, -r * 0.56);
  ctx.lineTo(0, r * 0.56);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.35, r * 0.24, r * 0.13, -0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawMuavinHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const bottomY = h.y + h.h;
  const dir = (h.vx || 1) >= 0 ? 1 : -1;
  const step = Math.sin(time * 9 + h.startX) * 4;

  if (h.defeated) {
    ctx.globalAlpha = Math.max(0, h.fadeTimer ?? 0);
  }

  ctx.translate(cx, bottomY);
  ctx.fillStyle = 'rgba(20, 24, 42, 0.22)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 5.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, -16);
  ctx.lineTo(-5 - step, -2);
  ctx.moveTo(5, -16);
  ctx.lineTo(5 + step, -2);
  ctx.stroke();

  ctx.fillStyle = '#1e3a5f';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-12, -38, 24, 24, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(-3, -36);
  ctx.lineTo(3, -36);
  ctx.lineTo(0, -23);
  ctx.closePath();
  ctx.fill();

  const headY = -49;
  ctx.fillStyle = '#f8d5b8';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, headY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-4.2 + dir * 1.2, headY - 1, 1.9, 0, Math.PI * 2);
  ctx.arc(4.2 + dir * 1.2, headY - 1, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMusicNote(ctx, cx, cy, color = '#c77dff') {
  ctx.fillStyle = 'rgba(200, 140, 255, 0.32)';
  ctx.beginPath();
  ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(-3, 5, 5.2, 3.8, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(1.5, 4);
  ctx.lineTo(1.5, -8);
  ctx.lineTo(8, -5);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1.5, 4);
  ctx.lineTo(1.5, -8);
  ctx.lineTo(8, -5);
  ctx.stroke();
  ctx.restore();
}

export function drawThermosFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 2);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  for (const dx of [-4, 4]) {
    const wave = Math.sin(time * 5 + dx) * 2;
    ctx.beginPath();
    ctx.moveTo(dx, -15);
    ctx.quadraticCurveTo(dx + wave, -20, dx - wave * 0.6, -24);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffe5cc';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-9, -11, 18, 24, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ff8e7e';
  ctx.fillRect(-8, -3, 16, 9);
  ctx.fillStyle = '#5da9c9';
  ctx.beginPath();
  ctx.roundRect(-8, -15, 16, 6, 3);
  ctx.fill();
  ctx.restore();
}

export function drawHeartBalloonFallback(ctx, cx, cy) {
  drawMiniHeartBalloon(ctx, cx, cy - 3, 13.5, 1);
}

export function drawSealFallback(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy + 2);
  ctx.fillStyle = '#a5bdcf';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 14, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#eaf3fa';
  ctx.beginPath();
  ctx.ellipse(0, 3, 8.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1f2937';
  ctx.beginPath();
  ctx.arc(-4.5, -2.5, 2.1, 0, Math.PI * 2);
  ctx.arc(4.5, -2.5, 2.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, 1, 2.4, 1.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFestivalScaffoldPlatform(ctx, p, time) {
  ctx.save();
  ctx.fillStyle = '#3b335c';
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 12, 4);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  const cageH = 14;
  ctx.strokeRect(p.x + 4, p.y + 11, p.w - 8, cageH);
  const segs = Math.max(3, Math.floor((p.w - 8) / 22));
  const sw = (p.w - 8) / segs;
  for (let i = 0; i < segs; i++) {
    const sx = p.x + 4 + i * sw;
    ctx.beginPath();
    ctx.moveTo(sx, p.y + 11);
    ctx.lineTo(sx + sw, p.y + 11 + cageH);
    ctx.moveTo(sx + sw, p.y + 11);
    ctx.lineTo(sx, p.y + 11 + cageH);
    ctx.stroke();
  }

  const glow = 0.7 + 0.3 * Math.sin(time * 5 + p.x * 0.05);
  ctx.fillStyle = `rgba(255, 130, 175, ${glow.toFixed(2)})`;
  ctx.fillRect(p.x + 6, p.y + 3, p.w - 12, 3);
  ctx.restore();
}

export function drawLightTrussPlatform(ctx, p, time) {
  ctx.save();
  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, 5);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = p.x + 8; x < p.x + p.w - 12; x += 16) {
    ctx.moveTo(x, p.y + 14);
    ctx.lineTo(x + 8, p.y + 2);
    ctx.lineTo(x + 16, p.y + 14);
  }
  ctx.stroke();

  const spotColors = ['#ff6b8b', '#ffd55a', '#7dd3fc'];
  const spots = Math.max(2, Math.floor(p.w / 46));
  for (let i = 0; i < spots; i++) {
    const sx = p.x + ((i + 0.5) / spots) * p.w;
    const pulse = 0.65 + 0.35 * Math.sin(time * 5.5 + i * 1.6);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(sx - 5, p.y + 16, 10, 7);
    ctx.fillStyle = spotColors[i % spotColors.length];
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(sx, p.y + 25, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

export function drawFountain(ctx, obj, time) {
  ctx.save();
  const cx = obj.x + obj.w / 2;
  const baseY = obj.y;
  const state = obj.state || 'idle';

  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - 12, baseY - 8, 24, 9, 3);
  ctx.fill();
  ctx.stroke();

  if (state === 'warn') {
    for (let i = 0; i < 4; i++) {
      const dy = -12 - ((time * 55 + i * 9) % 24);
      const dx = (i - 1.5) * 6 + Math.sin(time * 24 + i) * 2;
      ctx.fillStyle = 'rgba(125, 211, 252, 0.9)';
      ctx.beginPath();
      ctx.arc(cx + dx, baseY + dy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (state === 'active') {
    const jetH = obj.jetHeight || 108;
    const jetW = obj.w - 4;
    const wave = Math.sin(time * 28) * 2;

    const grad = ctx.createLinearGradient(cx, baseY, cx, baseY - jetH);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.92)');
    grad.addColorStop(0.7, 'rgba(125, 211, 252, 0.85)');
    grad.addColorStop(1, 'rgba(240, 249, 255, 0.95)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(cx - jetW / 2 + wave * 0.25, baseY - jetH, jetW, jetH - 6, [12, 12, 3, 3]);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 3, baseY - 10);
    ctx.lineTo(cx - 3 + wave * 0.4, baseY - jetH + 10);
    ctx.moveTo(cx + 4, baseY - 14);
    ctx.lineTo(cx + 4 - wave * 0.4, baseY - jetH + 12);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.arc(cx - 8, baseY - jetH + 3, 6 + Math.sin(time * 20) * 1.5, 0, Math.PI * 2);
    ctx.arc(cx + 8, baseY - jetH + 3, 6 - Math.sin(time * 20) * 1.5, 0, Math.PI * 2);
    ctx.arc(cx, baseY - jetH - 2, 7.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawSleepingCat(ctx, obj, time) {
  ctx.save();
  const cx = obj.x + obj.w / 2;
  const baseY = obj.y;
  const hop = obj.jumpTimer > 0 ? Math.sin((obj.jumpTimer / 0.55) * Math.PI) * 26 : 0;
  const breath = Math.sin(time * 2.8 + obj.x) * 1.2;
  const fur = obj.color || '#f4a261';
  const stripe = obj.stripeColor || '#d47a38';

  ctx.translate(cx, baseY - hop);

  ctx.fillStyle = 'rgba(20, 24, 42, 0.2)';
  ctx.beginPath();
  ctx.ellipse(0, hop, 19, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = fur;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(14, -7, 7, -Math.PI * 0.4, Math.PI * 0.7);
  ctx.stroke();

  ctx.fillStyle = fur;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, -10 - breath * 0.4, 17, 10.5 + breath * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = stripe;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, -18);
  ctx.lineTo(-2, -11);
  ctx.moveTo(3, -19);
  ctx.lineTo(5, -11);
  ctx.stroke();

  const hx = -11;
  const hy = -12;
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.moveTo(hx - 7, hy - 5);
  ctx.lineTo(hx - 9, hy - 14);
  ctx.lineTo(hx - 1, hy - 8);
  ctx.moveTo(hx + 2, hy - 8);
  ctx.lineTo(hx + 7, hy - 14);
  ctx.lineTo(hx + 8, hy - 5);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(hx, hy, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (obj.jumpTimer > 0) {
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(hx - 3.5, hy - 1, 2, 0, Math.PI * 2);
    ctx.arc(hx + 3, hy - 1, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff6b8b';
    ctx.beginPath();
    ctx.arc(hx, hy + 3.5, 2.3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#3d2c24';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(hx - 3.5, hy, 2.4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(hx + 3, hy, 2.4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    const zCycle = (time * 0.9 + obj.x * 0.01) % 1;
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - zCycle).toFixed(2)})`;
    ctx.font = '800 10px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('zZz', hx - 4 + zCycle * 10, hy - 16 - zCycle * 14);
  }
  ctx.restore();
}

/**
 * 2. Bölge — Kırmızı Kalpli Süzülme Balonu (ip ucu Enes'in eline/kafa üstüne tam hizalı!).
 */
export function drawGlideBalloon(ctx, obj, time) {
  ctx.save();
  const bob = obj.held ? 0 : Math.sin(time * 3.2 + obj.startX * 0.02) * 5;
  const cx = obj.x;
  const cy = obj.y + bob;

  // Parlak hale
  ctx.fillStyle = obj.held ? 'rgba(255, 130, 165, 0.42)' : 'rgba(255, 180, 200, 0.28)';
  ctx.beginPath();
  ctx.arc(cx, cy - 34, 26 + Math.sin(time * 5) * 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Uzun beyaz tutunma ipi (balondan aşağı Enes'in eline/omzuna doğru!)
  const sway = obj.held ? Math.sin(time * 8) * 2 : Math.sin(time * 4) * 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 16);
  ctx.quadraticCurveTo(cx + sway, cy + 12, cx, cy + 40);
  ctx.stroke();

  // Tutunma halkası (ip ucunda)
  ctx.strokeStyle = '#ffd55a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, cy + 42, 5.5, 0, Math.PI * 2);
  ctx.stroke();

  // Büyük kırmızı kalpli balon (kafanın üstünde tertemiz uçar)
  drawMiniHeartBalloon(ctx, cx, cy - 34, 17, 1);
  ctx.restore();
}

export function drawBassSpeaker(ctx, obj, time) {
  ctx.save();
  const cx = obj.x + obj.w / 2;
  const bottomY = obj.y + obj.h;
  const beatCycle = (time * 2.2 + (obj.phase || 0)) % 1;
  const beatPulse = beatCycle < 0.22 ? 1 - beatCycle / 0.22 : 0;
  const compress = obj.compress || 0;

  if (beatCycle < 0.65) {
    const t = beatCycle / 0.65;
    ctx.strokeStyle = `rgba(255, 160, 205, ${((1 - t) * 0.78).toFixed(2)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, obj.y + 8, 18 + t * 44, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 224, 110, ${((1 - t) * 0.65).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, obj.y + 8, 10 + t * 32, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  ctx.translate(cx, bottomY);
  const scaleX = 1 + beatPulse * 0.08 + compress * 0.16;
  const scaleY = 1 + beatPulse * 0.08 - compress * 0.24;
  ctx.scale(scaleX, scaleY);

  ctx.fillStyle = '#231f3a';
  ctx.strokeStyle = beatPulse > 0.25 ? '#ffd55a' : '#a78bfa';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-obj.w / 2, -obj.h, obj.w, obj.h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ff6b8b';
  ctx.beginPath();
  ctx.roundRect(-obj.w / 2 + 5, -obj.h - 4, obj.w - 10, 7, 3);
  ctx.fill();

  const wooferR = 14 + beatPulse * 3.2;
  ctx.fillStyle = '#383059';
  ctx.beginPath();
  ctx.arc(0, -obj.h * 0.46, wooferR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ff9eb5';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ffd55a';
  ctx.beginPath();
  ctx.arc(0, -obj.h * 0.46, 5 + beatPulse * 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
