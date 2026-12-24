import { drawCharacterHead, getNpcPhoto } from '../assets.js';

// 4. Bölüm ("Denizkızı'nın Yazı" — Temmuz 2026, Sinop) Özel Çizim Motoru:
// - 3 katmanlı Sinop sahil parallax (yeşil tepeler, beyaz deniz feneri, yelkenliler, ay ışıklı yakamoz)
// - Canlı sinüs dalgalı Turkuaz Kano denizi (fizik ile piksel-birebir uyumlu)
// - Pastel mavi sahil bisikleti & turkuaz-mercan kano araç çizimleri
// - Balon sektiren küçük kardeş Aydın NPC'si, sinirli yaz arıları, şamandıralar, kayalıklar, martılar ve "Hoşt!" yarasaları
// - Kova Waffle, Kano ve Kumpir için özenli yedek çizimler + Enes'ten gelen mini mesaj kartı

/**
 * 2. Bölge (Turkuaz Kano Etabı) dalgalı su yüzeyi yüksekliği — fizik ve çizim aynı fonksiyonu kullanır!
 */
export function getSinopWaveY(worldX, time) {
  // Her zaman y = 326..366 aralığında (372 kumsalından yüksek -> pürüzsüz karaya çıkış!)
  return (
    346 +
    Math.sin(worldX * 0.0085 - time * 2.35) * 15.5 +
    Math.sin(worldX * 0.0175 - time * 1.45) * 4.5
  );
}

/**
 * Kano dalga eğimi (radyan) — kano dalgayla birlikte yumuşakça yatıp kalkar!
 */
export function getSinopWaveSlope(worldX, time) {
  const dy =
    Math.cos(worldX * 0.0085 - time * 2.35) * 15.5 * 0.0085 +
    Math.cos(worldX * 0.0175 - time * 1.45) * 4.5 * 0.0175;
  return Math.max(-0.24, Math.min(0.24, dy * 0.9));
}

// =========================================================
// 1. SİNOP PARALLAX: YEŞİL TEPELER, BEYAZ DENİZ FENERİ & YAKAMOZ
// =========================================================

export function drawSinopHillsAndLighthouse(ctx, viewW, viewH, camX, time, hillsAlpha, lighthouseAlpha) {
  if (hillsAlpha <= 0.02 && lighthouseAlpha <= 0.02) return;

  // Katman A: Sinop'un yemyeşil yarımada tepeleri (parallax 0.22)
  if (hillsAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha;

    // Arka yeşil tepeler
    ctx.fillStyle = '#3c8f78';
    ctx.beginPath();
    ctx.moveTo(0, viewH);
    for (let x = 0; x <= viewW + 32; x += 32) {
      const wx = x + camX * 0.2;
      const y = viewH - 138 - Math.sin(wx * 0.0038) * 34 - Math.cos(wx * 0.0085) * 14;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fill();

    // Uzak Karadeniz ufuk şeridi + minik beyaz yelkenliler
    const horizonY = viewH - 102;
    ctx.fillStyle = 'rgba(28, 152, 206, 0.45)';
    ctx.fillRect(0, horizonY, viewW, 38);

    for (let i = 0; i < 4; i++) {
      const rawX = i * 320 + 110 + time * (6 + i * 2) - camX * 0.16;
      const bx = ((rawX % (viewW + 220)) + (viewW + 220)) % (viewW + 220) - 80;
      const by = horizonY + 8 + (i % 2) * 10;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + 2, by - 14);
      ctx.lineTo(bx + 11, by - 1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(bx - 5, by);
      ctx.lineTo(bx + 14, by);
      ctx.lineTo(bx + 10, by + 4);
      ctx.lineTo(bx - 2, by + 4);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  // Katman B: İkonik beyaz Sinop Deniz Feneri (yarımada burnunda, parallax 0.24)
  if (lighthouseAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = lighthouseAlpha;
    const span = 980;
    const baseSeed = Math.floor((camX * 0.24) / span);
    for (let i = 0; i <= 1; i++) {
      const lx = (baseSeed + i) * span + 540 - camX * 0.24;
      if (lx < -140 || lx > viewW + 140) continue;
      const ly = viewH - 134;

      // Yarımada yeşil burnu
      ctx.fillStyle = '#2d7a63';
      ctx.beginPath();
      ctx.ellipse(lx, ly + 18, 72, 24, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      // Fener gövdesi (klasik beyaz + kırmızı şeritli deniz feneri)
      ctx.fillStyle = '#fffdf8';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx - 11, ly + 6);
      ctx.lineTo(lx - 7, ly - 54);
      ctx.lineTo(lx + 7, ly - 54);
      ctx.lineTo(lx + 11, ly + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Kırmızı fener şeridi & kubbe
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(lx - 9.2, ly - 28, 18.4, 9);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(lx - 9.5, ly - 56, 19, 3);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(lx - 5.5, ly - 66, 11, 10);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(lx, ly - 66, 6.5, Math.PI, Math.PI * 2);
      ctx.fill();

      // Hafif parlayan fener ışığı
      const sweep = 0.28 + 0.2 * Math.sin(time * 2.2);
      ctx.fillStyle = `rgba(255, 248, 196, ${sweep.toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(lx + 5, ly - 61);
      ctx.lineTo(lx + 96, ly - 78);
      ctx.lineTo(lx + 96, ly - 44);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

/**
 * 2. Bölge Turkuaz Sularda Kano Etabı: Canlı, parlayan, dalga tepeleri köpüklü Karadeniz!
 */
export function drawKayakTurquoiseSea(ctx, viewW, viewH, camX, time, kayakZone, alpha) {
  if (!kayakZone || alpha <= 0.02) return;
  const startScreen = kayakZone.startX - camX;
  const endScreen = kayakZone.endX - camX;
  if (endScreen < -40 || startScreen > viewW + 40) return;

  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);

  const left = Math.max(-20, startScreen - 26);
  const right = Math.min(viewW + 20, endScreen + 26);

  // Arka dalga katmanı (derin turkuaz)
  ctx.fillStyle = 'rgba(14, 152, 188, 0.78)';
  ctx.beginPath();
  ctx.moveTo(left, viewH);
  for (let sx = left; sx <= right + 18; sx += 18) {
    const wx = sx + camX;
    const wy = getSinopWaveY(wx + 75, time * 0.85) - 9;
    ctx.lineTo(sx, wy);
  }
  ctx.lineTo(right, viewH);
  ctx.closePath();
  ctx.fill();

  // Ana canlı turkuaz dalga (Zelda'nın kanosu tam bunun üstünde yüzer!)
  const seaGrad = ctx.createLinearGradient(0, 325, 0, viewH);
  seaGrad.addColorStop(0, '#2dd4bf');
  seaGrad.addColorStop(0.28, '#0ea5c6');
  seaGrad.addColorStop(0.75, '#0369a1');
  seaGrad.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = seaGrad;
  ctx.beginPath();
  ctx.moveTo(left, viewH);
  for (let sx = left; sx <= right + 12; sx += 12) {
    const wx = sx + camX;
    const wy = getSinopWaveY(wx, time);
    ctx.lineTo(sx, wy);
  }
  ctx.lineTo(right, viewH);
  ctx.closePath();
  ctx.fill();

  // Köpüklü beyaz-açık mavi dalga sırtı şeridi
  ctx.strokeStyle = 'rgba(232, 253, 255, 0.86)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  for (let sx = left; sx <= right + 12; sx += 12) {
    const wx = sx + camX;
    const wy = getSinopWaveY(wx, time) + 1.5;
    if (sx === left) ctx.moveTo(sx, wy);
    else ctx.lineTo(sx, wy);
  }
  ctx.stroke();

  // Su içi güneş parıltı şeritleri
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 2;
  for (let sx = left + 24; sx < right - 24; sx += 95) {
    const wx = sx + camX;
    const wy = getSinopWaveY(wx, time) + 28 + Math.sin(time * 2 + sx) * 4;
    ctx.beginPath();
    ctx.moveTo(sx, wy);
    ctx.lineTo(sx + 34, wy);
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Final Sahnesi — Zelda'nın Sahildeki Kendi Yeri:
 * Tek Dolunayla tam hizalı kıpır kıpır yakamozlu & dalgalanan gece Sinop denizi!
 */
export function drawMoonYakamozOverlay(ctx, viewW, viewH, camX, time, alpha) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  // renderer.js'teki tek Dolunay koordinatıyla birebir hizalı -> asla çift daire/iz oluşmaz!
  const moonX = viewW * 0.78 - (camX * 0.025) % 240;
  const seaTop = viewH - 102;

  // Sakin kıpır kıpır gece Sinop denizi dalga katmanları
  const seaGrad = ctx.createLinearGradient(0, seaTop, 0, viewH);
  seaGrad.addColorStop(0, 'rgba(18, 42, 88, 0.92)');
  seaGrad.addColorStop(0.55, 'rgba(12, 30, 68, 0.96)');
  seaGrad.addColorStop(1, 'rgba(8, 20, 48, 1)');
  ctx.fillStyle = seaGrad;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let sx = 0; sx <= viewW + 24; sx += 24) {
    const wy = seaTop + Math.sin(sx * 0.022 - time * 1.9) * 3.8 + Math.cos(sx * 0.045 + time * 1.3) * 1.6;
    ctx.lineTo(sx, wy);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // İnce ay ışığı vurmuş dalga köpüğü çizgileri
  ctx.strokeStyle = 'rgba(198, 228, 255, 0.24)';
  ctx.lineWidth = 1.6;
  for (let row = 0; row < 3; row++) {
    const baseY = seaTop + 14 + row * 24;
    ctx.beginPath();
    for (let sx = 0; sx <= viewW + 28; sx += 28) {
      const wy = baseY + Math.sin(sx * 0.026 - time * (1.7 + row * 0.35) + row * 2) * 2.8;
      if (sx === 0) ctx.moveTo(sx, wy);
      else ctx.lineTo(sx, wy);
    }
    ctx.stroke();
  }

  // Tek Dolunay'ın tam altında kıpır kıpır parlayan altın-gümüş yakamoz şeritleri!
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const rw = 18 + t * 72 + Math.sin(time * 2.8 + i * 1.15) * 10;
    const rx = moonX + Math.sin(time * 1.8 + i * 0.85) * (5 + t * 9);
    const ry = seaTop + 6 + i * 7.6;
    const shimmer = 0.26 + 0.42 * (0.5 + 0.5 * Math.sin(time * 4.0 + i * 1.45));
    ctx.fillStyle = `rgba(255, 249, 218, ${shimmer.toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(rx - rw / 2, ry, rw, 2.7, 2);
    ctx.fill();
  }

  ctx.restore();
}

// =========================================================
// 2. BÖLGEYE ÖZEL ZEMİNLER & PLATFORMLAR
// =========================================================

export function drawSinopPromenade(ctx, p) {
  // Alt sıcak sahil kumu-taşı gövde
  ctx.fillStyle = '#c9a982';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [9, 9, 0, 0]);
  ctx.fill();

  // Alt desenli taş bloklar
  ctx.fillStyle = '#d7ba95';
  for (let tx = p.x + 10; tx < p.x + p.w - 22; tx += 44) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 24, 34, 16, 4);
    ctx.fill();
  }

  // Üst güneşli sahil yürüyüş yolu bordürü
  ctx.fillStyle = '#fff5e2';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [9, 9, 3, 3]);
  ctx.fill();

  // İnce turkuaz Sinop sahil şeridi
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(p.x + 6, p.y + 13, Math.max(8, p.w - 12), 4.5);

  // Taş derz çizgileri
  ctx.strokeStyle = 'rgba(130, 102, 74, 0.3)';
  ctx.lineWidth = 1.4;
  for (let bx = p.x + 32; bx < p.x + p.w - 8; bx += 32) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 13);
    ctx.stroke();
  }
}

export function drawSinopPier(ctx, p) {
  // Suya inen kalın ahşap iskele direkleri
  ctx.fillStyle = '#5c3c28';
  for (let px = p.x + 20; px < p.x + p.w - 14; px += 52) {
    ctx.fillRect(px, p.y + 14, 12, p.h);
    ctx.fillStyle = '#7c5339';
    ctx.fillRect(px + 2, p.y + 14, 3, p.h);
    ctx.fillStyle = '#5c3c28';
  }

  // Yatay destek kirişi
  ctx.fillStyle = '#6f4831';
  ctx.fillRect(p.x, p.y + 12, p.w, 10);

  // Güneşli ahşap iskele tahtaları
  const planks = Math.max(4, Math.floor(p.w / 24));
  const pw = p.w / planks;
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#c48d5e' : '#b27a4d';
    ctx.strokeStyle = '#5e3c26';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(p.x + i * pw, p.y, pw - 1, 15, 3);
    ctx.fill();
    ctx.stroke();
  }

  // Küçük halat bağlama babaları
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.roundRect(p.x + 14, p.y - 8, 9, 9, 2);
  ctx.roundRect(p.x + p.w - 26, p.y - 8, 9, 9, 2);
  ctx.fill();
}

export function drawBeachUmbrellaPlatform(ctx, p) {
  const cx = p.x + p.w / 2;
  const col = p.umbrellaColor || '#ff7b89';

  // Şemsiye ahşap direği (zemine doğru ince uzanır)
  ctx.fillStyle = '#9a6b48';
  ctx.fillRect(cx - 3, p.y + 12, 6, 86);

  // Çizgili yazlık şemsiye tentesi (üzerine rahatça zıplanan düz üst yay!)
  const stripes = 5;
  const sw = p.w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? col : '#fffaf2';
    ctx.beginPath();
    ctx.roundRect(p.x + i * sw, p.y, sw + 0.8, p.h, [6, 6, 9, 9]);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(72, 46, 56, 0.45)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [8, 8, 9, 9]);
  ctx.stroke();

  // Üst tepe topuzu
  ctx.fillStyle = '#ffd55a';
  ctx.beginPath();
  ctx.arc(cx, p.y - 2, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSunsetSand(ctx, p) {
  // Gün batımı altın-kayısı kumsal gövdesi
  const grad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  grad.addColorStop(0, '#f4c089');
  grad.addColorStop(0.24, '#da9766');
  grad.addColorStop(1, '#9f6147');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [12, 12, 0, 0]);
  ctx.fill();

  // Üst sıcak gün batımı parıltısı
  ctx.fillStyle = 'rgba(255, 238, 198, 0.5)';
  ctx.beginPath();
  ctx.roundRect(p.x + 4, p.y + 2, Math.max(10, p.w - 8), 5.5, 4);
  ctx.fill();

  // Kumsalda minik çakıl & deniz kabuğu noktacıkları
  ctx.fillStyle = 'rgba(255, 245, 224, 0.55)';
  for (let sx = p.x + 22; sx < p.x + p.w - 22; sx += 58) {
    ctx.beginPath();
    ctx.arc(sx, p.y + 18 + (sx % 11), 2.2, 0, Math.PI * 2);
    ctx.arc(sx + 18, p.y + 24, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBeachDeckPlatform(ctx, p, time) {
  // Ahşap sahil terası
  ctx.fillStyle = '#a4694a';
  ctx.strokeStyle = '#5c3726';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#d49a6f';
  ctx.fillRect(p.x + 4, p.y + 2, p.w - 8, 4.5);

  // Altında sıcak gün batımı ampul dizisi
  const bulbs = Math.max(3, Math.floor(p.w / 28));
  for (let i = 0; i < bulbs; i++) {
    const bx = p.x + 14 + (i * (p.w - 28)) / Math.max(1, bulbs - 1);
    const by = p.y + p.h + 3;
    const glow = 0.65 + 0.35 * Math.sin(time * 4 + i * 1.2);
    ctx.fillStyle = `rgba(255, 226, 140, ${(glow * 0.35).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(bx, by, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff5bd';
    ctx.beginPath();
    ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBeachCratePlatform(ctx, p) {
  // Bisiklet etabında üstünden zıplanıp çıkılabilen ahşap sahil kasası!
  ctx.fillStyle = '#c0824c';
  ctx.strokeStyle = '#6c4223';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 5);
  ctx.fill();
  ctx.stroke();

  // İç ahşap panel & çapraz destek çıtası
  ctx.fillStyle = '#d69b63';
  ctx.fillRect(p.x + 5, p.y + 5, p.w - 10, p.h - 10);

  ctx.strokeStyle = '#8b572c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(p.x + 6, p.y + p.h - 6);
  ctx.lineTo(p.x + p.w - 6, p.y + 6);
  ctx.stroke();

  ctx.strokeStyle = '#6c4223';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(p.x + 5, p.y + 5, p.w - 10, p.h - 10);

  // Köşe çivileri & üst güneş parıltısı
  ctx.fillStyle = '#475569';
  for (const [nx, ny] of [
    [p.x + 7, p.y + 7],
    [p.x + p.w - 7, p.y + 7],
    [p.x + 7, p.y + p.h - 7],
    [p.x + p.w - 7, p.y + p.h - 7],
  ]) {
    ctx.beginPath();
    ctx.arc(nx, ny, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255, 245, 224, 0.35)';
  ctx.fillRect(p.x + 4, p.y + 1.5, p.w - 8, 3);
}

export function drawKayakRack(ctx, x, y) {
  // İskele girişinde şık ahşap Kano Askısı / Rafı (objeler/kano.png bunun üstünde parlar!)
  ctx.save();
  // Arka A-çerçeve ahşap ayaklar
  ctx.strokeStyle = '#6b4226';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 28, y);
  ctx.lineTo(x - 20, y - 54);
  ctx.moveTo(x + 28, y);
  ctx.lineTo(x + 20, y - 54);
  ctx.stroke();

  // Yatay raf çıtaları
  ctx.fillStyle = '#b47a4c';
  ctx.strokeStyle = '#5c3720';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x - 32, y - 48, 64, 8, 3);
  ctx.roundRect(x - 30, y - 24, 60, 7, 3);
  ctx.fill();
  ctx.stroke();

  // Raf üstü küçük yön etiketi
  ctx.fillStyle = '#0f766e';
  ctx.strokeStyle = '#fef3c7';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - 30, y - 18, 60, 15, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fffbeb';
  ctx.font = '900 8.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KANO RAFI', x, y - 10);
  ctx.restore();
}

export function drawQuietRockGround(ctx, p) {
  // Doğal, katmanlı, ay ışığı kenarlı Sinop kıyı kayalıkları (düz gri benekli blok kaldırıldı!)
  ctx.save();

  // Alt derin kıyı kayası tabanı
  const baseGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
  baseGrad.addColorStop(0, '#364769');
  baseGrad.addColorStop(0.42, '#24314c');
  baseGrad.addColorStop(1, '#141d32');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + p.h);
  ctx.lineTo(p.x, p.y + 8);
  for (let rx = p.x; rx <= p.x + p.w; rx += 54) {
    const crest = Math.sin(rx * 0.045) * 4.5 + Math.cos(rx * 0.11) * 2;
    ctx.lineTo(rx, p.y + Math.max(0, crest));
  }
  ctx.lineTo(p.x + p.w, p.y + 6);
  ctx.lineTo(p.x + p.w, p.y + p.h);
  ctx.closePath();
  ctx.fill();

  // Katmanlı doğal kaya blokları & fasetli gölgeler
  let seed = 0;
  for (let rx = p.x + 24; rx < p.x + p.w - 30; rx += 76) {
    seed += 1;
    const rw = 62 + (seed % 3) * 14;
    const rh = 24 + (seed % 2) * 10;
    const ry = p.y + 4 + (seed % 3) * 3;

    // Kaya gövdesi
    ctx.fillStyle = seed % 2 === 0 ? '#43557a' : '#3a4b6d';
    ctx.beginPath();
    ctx.moveTo(rx - rw * 0.48, ry + rh);
    ctx.lineTo(rx - rw * 0.36, ry + 4);
    ctx.lineTo(rx - rw * 0.08, ry);
    ctx.lineTo(rx + rw * 0.32, ry + 3);
    ctx.lineTo(rx + rw * 0.5, ry + rh);
    ctx.closePath();
    ctx.fill();

    // Kaya alt/yan gölge faseti
    ctx.fillStyle = 'rgba(15, 23, 42, 0.36)';
    ctx.beginPath();
    ctx.moveTo(rx + rw * 0.06, ry + 2);
    ctx.lineTo(rx + rw * 0.32, ry + 3);
    ctx.lineTo(rx + rw * 0.5, ry + rh);
    ctx.lineTo(rx + rw * 0.1, ry + rh);
    ctx.closePath();
    ctx.fill();

    // Üst kenarda yumuşak gümüş-mavi ay ışığı kenarı
    ctx.strokeStyle = 'rgba(216, 236, 255, 0.42)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rx - rw * 0.34, ry + 4);
    ctx.lineTo(rx - rw * 0.08, ry + 0.5);
    ctx.lineTo(rx + rw * 0.28, ry + 3);
    ctx.stroke();
  }

  // Ön katman küçük kıyı taşları
  ctx.fillStyle = '#2b3957';
  for (let px = p.x + 18; px < p.x + p.w - 20; px += 46) {
    ctx.beginPath();
    ctx.ellipse(px, p.y + 38 + (px % 14), 14, 6, -0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

// =========================================================
// 3. SÜSLER, SAHİL STANTLARI & ZELDA'NIN KENDİ YERİ
// =========================================================

export function drawSinopSign(ctx, x, y, lines) {
  ctx.save();
  ctx.fillStyle = '#7c5338';
  ctx.fillRect(x - 3.5, y - 66, 7, 66);

  ctx.font = '800 11px "Nunito", "Segoe UI", sans-serif';
  let maxW = 96;
  for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width + 20);
  const bh = lines.length * 15 + 14;
  const bx = x - maxW / 2;
  const by = y - 66 - bh + 12;

  ctx.fillStyle = '#f0f9ff';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, maxW, bh, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0c4a6e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => {
    ctx.fillText(line, x, by + 14 + i * 15);
  });
  ctx.restore();
}

export function drawBeachPalm(ctx, x, y, time) {
  ctx.save();
  const sway = Math.sin(time * 1.9 + x * 0.02) * 4.5;

  // Hafif eğik sahil ağacı gövdesi
  ctx.strokeStyle = '#8b5e3c';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 8, y - 54, x + 14 + sway * 0.4, y - 102);
  ctx.stroke();

  // Katmanlı yaz yaprakları
  const topX = x + 14 + sway * 0.5;
  const topY = y - 104;
  const fronds = [-2.5, -1.7, -0.7, 0.35, 1.15];
  for (const ang of fronds) {
    ctx.save();
    ctx.translate(topX, topY);
    ctx.rotate(ang + sway * 0.015);
    ctx.fillStyle = '#2ea06f';
    ctx.beginPath();
    ctx.ellipse(22, 0, 24, 7.5, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#52c48c';
    ctx.beginPath();
    ctx.ellipse(19, -2, 17, 4, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawBeachChair(ctx, x, y, color = '#38bdf8') {
  ctx.save();
  ctx.strokeStyle = '#9a6b48';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16, y);
  ctx.lineTo(x + 16, y - 16);
  ctx.moveTo(x + 14, y);
  ctx.lineTo(x - 8, y - 12);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(x - 18, y - 15);
  ctx.lineTo(x + 4, y - 8);
  ctx.lineTo(x + 20, y - 2);
  ctx.stroke();
  ctx.restore();
}

export function drawBeachLantern(ctx, x, y, time) {
  ctx.save();
  ctx.fillStyle = '#47363e';
  ctx.fillRect(x - 3, y - 82, 6, 82);

  const pulse = 0.86 + 0.14 * Math.sin(time * 3.6 + x * 0.05);
  const ly = y - 82;

  const glow = ctx.createRadialGradient(x, ly, 3, x, ly, 52);
  glow.addColorStop(0, `rgba(255, 224, 146, ${(0.52 * pulse).toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 180, 100, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, ly, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff3b8';
  ctx.strokeStyle = '#6b4c3b';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x - 7, ly - 10, 14, 18, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawBeachedKayak(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y - 7);
  ctx.rotate(-0.08);
  ctx.fillStyle = '#14b8a6';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-36, 0);
  ctx.quadraticCurveTo(0, 14, 36, 0);
  ctx.quadraticCurveTo(0, -10, -36, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fb7185';
  ctx.fillRect(-16, -2, 32, 4);
  ctx.restore();
}

export function drawSinopWaffleStand(ctx, x, y, time) {
  ctx.save();
  const w = 132;
  const h = 86;
  const topY = y - h;

  ctx.fillStyle = '#fff5e4';
  ctx.strokeStyle = '#d97757';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x, topY + 20, w, h - 20, [6, 6, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Tezgah penceresi
  ctx.fillStyle = '#fde6c4';
  ctx.fillRect(x + 14, topY + 34, w - 28, 28);

  // Tezgah üstü renkli kova waffle bardakları
  for (let i = 0; i < 3; i++) {
    const cx = x + 32 + i * 32;
    ctx.fillStyle = i === 1 ? '#fb7185' : '#38bdf8';
    ctx.fillRect(cx - 6, topY + 48, 12, 13);
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.arc(cx, topY + 48, 6.5, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  // Çizgili yaz tentesi
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#fb7185' : '#fffdf9';
    ctx.beginPath();
    ctx.roundRect(x - 6 + i * 24, topY + 8, 24, 18, [4, 4, 7, 7]);
    ctx.fill();
  }

  // Tabela
  ctx.fillStyle = '#9f1239';
  ctx.beginPath();
  ctx.roundRect(x + 12, topY - 12, w - 24, 20, 7);
  ctx.fill();
  ctx.fillStyle = '#fff5d6';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('KOVA WAFFLE 🧇', x + w / 2, topY - 1.5);
  ctx.restore();
}

export function drawSinopKumpirHut(ctx, x, y, time) {
  ctx.save();
  const w = 136;
  const h = 88;
  const topY = y - h;

  ctx.fillStyle = '#8b5a3c';
  ctx.strokeStyle = '#4a2e1f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x, topY + 18, w, h - 18, [6, 6, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Sıcak ışıklı kumpir vitrini
  const glow = 0.85 + 0.15 * Math.sin(time * 4);
  ctx.fillStyle = `rgba(255, 224, 152, ${glow.toFixed(2)})`;
  ctx.fillRect(x + 14, topY + 34, w - 28, 30);

  // Folyo içinde kumpirler
  for (let i = 0; i < 3; i++) {
    const kx = x + 34 + i * 34;
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.ellipse(kx, topY + 58, 10, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(kx, topY + 54, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tabela
  ctx.fillStyle = '#431407';
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(x + 10, topY - 10, w - 20, 22, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef3c7';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAHİL KUMPİR 🥔', x + w / 2, topY + 1.5);
  ctx.restore();
}

export function drawZeldaSeasideSpot(ctx, x, y, time) {
  ctx.save();
  // Zelda'nın kalabalıktan uzak, denize sıfır doğal katmanlı kayalık oturma köşesi
  const lx = x + 90;
  const ly = y - 16;
  const pulse = 0.85 + 0.15 * Math.sin(time * 3);

  // Arka tarafta kıyıya vuran hafif parlayan gece köpüğü şeridi
  ctx.strokeStyle = 'rgba(206, 234, 255, 0.34)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let sx = x + 190; sx <= x + 430; sx += 20) {
    const sy = y + 3 + Math.sin(sx * 0.045 - time * 2.2) * 2.5;
    if (sx === x + 190) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();

  // Sol tarafta sıcak loş yer feneri
  const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 46);
  glow.addColorStop(0, `rgba(255, 226, 150, ${(0.44 * pulse).toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 210, 120, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, ly, 46, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(lx - 6, ly - 8, 12, 16, 3);
  ctx.fill();
  ctx.stroke();

  // Katmanlı doğal deniz kayalıkları (arka destek kayası -> ana pürüzsüz oturma kayası -> ön kıyı taşları)
  const rx = x + 168;

  // Arka büyük koyu sahil kayası
  ctx.fillStyle = '#2d3d5e';
  ctx.beginPath();
  ctx.moveTo(rx - 62, y + 3);
  ctx.lineTo(rx - 48, y - 34);
  ctx.lineTo(rx - 18, y - 42);
  ctx.lineTo(rx + 6, y - 24);
  ctx.lineTo(rx + 12, y + 3);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(206, 228, 255, 0.3)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(rx - 48, y - 34);
  ctx.lineTo(rx - 18, y - 42);
  ctx.lineTo(rx + 4, y - 26);
  ctx.stroke();

  // Ana düzleştirilmiş doğal oturma kayası (Zelda buraya oturur!)
  const rockGrad = ctx.createLinearGradient(rx - 36, y - 28, rx + 44, y + 4);
  rockGrad.addColorStop(0, '#546890');
  rockGrad.addColorStop(0.55, '#3b4d70');
  rockGrad.addColorStop(1, '#23304b');
  ctx.fillStyle = rockGrad;
  ctx.beginPath();
  ctx.moveTo(rx - 42, y + 3);
  ctx.lineTo(rx - 32, y - 23);
  ctx.lineTo(rx - 8, y - 27);
  ctx.lineTo(rx + 26, y - 25);
  ctx.lineTo(rx + 46, y - 14);
  ctx.lineTo(rx + 50, y + 3);
  ctx.closePath();
  ctx.fill();

  // Kaya faset gölgesi & üst ay ışığı kenarı
  ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.beginPath();
  ctx.moveTo(rx + 12, y - 25);
  ctx.lineTo(rx + 26, y - 25);
  ctx.lineTo(rx + 46, y - 14);
  ctx.lineTo(rx + 50, y + 3);
  ctx.lineTo(rx + 18, y + 3);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(224, 242, 254, 0.52)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rx - 31, y - 23);
  ctx.lineTo(rx - 8, y - 27);
  ctx.lineTo(rx + 26, y - 25);
  ctx.stroke();

  // Ön kıyı taşları & minik çakıllar
  ctx.fillStyle = '#334466';
  ctx.beginPath();
  ctx.moveTo(rx + 42, y + 3);
  ctx.lineTo(rx + 54, y - 11);
  ctx.lineTo(rx + 74, y - 9);
  ctx.lineTo(rx + 84, y + 3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#47597d';
  ctx.beginPath();
  ctx.ellipse(rx - 52, y - 2, 13, 6, -0.1, 0, Math.PI * 2);
  ctx.ellipse(rx + 94, y - 1, 10, 4.5, 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// =========================================================
// 4. ETKİLEŞİMLİ OBJELER & AYDIN NPC'Sİ
// =========================================================

export function drawAydinNpc(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const bounce = Math.abs(Math.sin(time * 5.2)) * 5;
  const balloonY = y - 62 - Math.abs(Math.sin(time * 5.2)) * 30;
  const balloonX = x + 22 + Math.sin(time * 3.1) * 5;

  // Ayak gölgesi
  ctx.fillStyle = 'rgba(20, 32, 52, 0.22)';
  ctx.beginPath();
  ctx.ellipse(x, y, 14, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Küçük kardeş Aydın (sevimli kısa çizgi film çocuk karakteri!)
  // Bacaklar & şort
  ctx.strokeStyle = '#f9d5b8';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 14 - bounce * 0.4);
  ctx.lineTo(x - 6, y - 2);
  ctx.moveTo(x + 5, y - 14 - bounce * 0.4);
  ctx.lineTo(x + 6, y - 2);
  ctx.stroke();

  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.roundRect(x - 9, y - 21 - bounce * 0.5, 18, 9, 3);
  ctx.fill();

  // Yazlık sarı-turuncu çizgili tişört
  ctx.fillStyle = '#fb923c';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 36 - bounce * 0.6, 20, 17, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(x - 9, y - 29 - bounce * 0.6, 18, 4);

  // Balonu sektiren neşeli kol
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 31 - bounce * 0.6);
  ctx.lineTo(x + 18, y - 42 - bounce * 1.1);
  ctx.stroke();
  ctx.fillStyle = '#f9d5b8';
  ctx.beginPath();
  ctx.arc(x + 18, y - 42 - bounce * 1.1, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Boyun & Gerçek Aydın Sticker Kafası (fotolar/aydin_kafa.png)
  const aydinPhoto = getNpcPhoto('aydin');
  const hy = y - 54 - bounce * 0.75;

  ctx.fillStyle = '#f9d5b8';
  ctx.beginPath();
  ctx.roundRect(x - 3.6, y - 40 - bounce * 0.6, 7.2, 5.5, 2.5);
  ctx.fill();

  if (aydinPhoto) {
    const size = 46;
    ctx.save();
    ctx.translate(x, hy);
    ctx.rotate(Math.sin(time * 5.2) * 0.06);
    ctx.fillStyle = 'rgba(20, 24, 42, 0.18)';
    ctx.beginPath();
    ctx.ellipse(0, 17, 11, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(aydinPhoto, -size / 2, -size * 0.56, size, size);
    ctx.restore();
  } else {
    ctx.fillStyle = '#f9d5b8';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, hy + 6, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#3b2416';
    ctx.beginPath();
    ctx.arc(x, hy + 1, 12.2, Math.PI * 1.02, Math.PI * 1.98);
    ctx.fill();

    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(x - 4, hy + 5, 1.7, 0, Math.PI * 2);
    ctx.arc(x + 4, hy + 5, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Aydın isim etiketi
  ctx.fillStyle = 'rgba(30, 41, 82, 0.8)';
  ctx.beginPath();
  ctx.roundRect(x - 20, y + 5, 40, 14, 7);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.font = '800 9px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Aydın', x, y + 12.5);

  // Sektirdiği renkli balon!
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 42 - bounce * 1.1);
  ctx.quadraticCurveTo(x + 22, (y - 42 + balloonY) * 0.5, balloonX, balloonY + 13);
  ctx.stroke();

  ctx.fillStyle = '#ec4899';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(balloonX, balloonY, 12.5, 14.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Balon renkli şerit & parlama
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.ellipse(balloonX - 1, balloonY, 4.5, 13.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.ellipse(balloonX - 5, balloonY - 5, 2.6, 4.2, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Sürekli değişen konuşma baloncuğu (gerçek sticker kafanın tam üstünde, çakışmadan!)
  const lines = obj.lines || ['Abla bak!', 'Abla şuna bak!', 'Abla nereye gidiyon?!'];
  const lineText = lines[Math.floor(time / 2.2) % lines.length];
  ctx.font = '800 11.5px "Nunito", "Segoe UI", sans-serif';
  const tw = ctx.measureText(lineText).width + 18;
  const bx = x - tw / 2;
  const by = y - 114;
  ctx.fillStyle = 'rgba(255, 252, 238, 0.96)';
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(bx, by, tw, 24, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#7c2d12';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(lineText, x, by + 12.5);

  ctx.restore();
}

export function drawBikePickup(ctx, obj, time) {
  if (obj.activated) return;
  ctx.save();
  const cx = obj.x + (obj.w || 62) / 2;
  const y = obj.y;
  drawCoastalBikeFrame(ctx, cx, y, 1, 0, time);

  // Üstte sevimli "🚲 BİN!" kapsülü
  const bob = Math.sin(time * 5.2) * 3.5;
  ctx.fillStyle = 'rgba(14, 116, 144, 0.92)';
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(cx - 34, y - 74 + bob, 68, 21, 11);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fffbeb';
  ctx.font = '900 10.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🚲 BİN!', cx, y - 63 + bob);
  ctx.restore();
}

export function drawBeachBump(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;
  const w = obj.w || 58;
  const h = obj.h || 18;
  const comp = (obj.compress || 0) * 4;
  const isSand = obj.variant === 'sand_ramp';

  if (isSand) {
    // Atlanabilir küçük altın sahil kum rampası
    const grad = ctx.createLinearGradient(x, y - h, x, y);
    grad.addColorStop(0, '#fde68a');
    grad.addColorStop(0.55, '#eab364');
    grad.addColorStop(1, '#c88b45');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#925e28';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x - 4, y);
    ctx.quadraticCurveTo(x + w * 0.45, y - h * 0.4 + comp, x + w * 0.88, y - h + comp);
    ctx.quadraticCurveTo(x + w + 2, y - h * 0.9 + comp, x + w + 2, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Kum üstü parlama & çakıllar
    ctx.fillStyle = 'rgba(255, 250, 224, 0.7)';
    ctx.beginPath();
    ctx.arc(x + w * 0.42, y - 6, 1.8, 0, Math.PI * 2);
    ctx.arc(x + w * 0.68, y - 10, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Ahşap sahil engel tümseği / rampası
    ctx.fillStyle = '#c87d46';
    ctx.strokeStyle = '#6c3e20';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y - h + comp);
    ctx.lineTo(x + w, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Üst parlak sarı-beyaz rampa çıtası
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 1.5);
    ctx.lineTo(x + w - 1, y - h + comp + 1);
    ctx.stroke();
  }

  // Parlak zıplama oku
  const pulse = 0.65 + 0.35 * Math.sin(time * 6);
  ctx.fillStyle = `rgba(255, 255, 235, ${pulse.toFixed(2)})`;
  ctx.font = '900 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▲', x + w * 0.74, y - h - 6 + comp);
  ctx.restore();
}

export function drawKayakDock(ctx, obj, time) {
  ctx.save();
  const cx = obj.x + 28;
  const waterY = getSinopWaveY(cx + 38, time);

  // Eğer Zelda henüz kanoya binmediyse iskelenin dibinde bekleyen turkuaz kano!
  if (!obj.activated) {
    drawKayakHull(ctx, cx + 44, waterY, 1, 0, time, false);
    const bob = Math.sin(time * 5) * 3.5;
    ctx.fillStyle = 'rgba(13, 148, 136, 0.94)';
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(cx + 4, waterY - 62 + bob, 80, 21, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 10.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🛶 KANOYA!', cx + 44, waterY - 51 + bob);
  }
  ctx.restore();
}

// =========================================================
// 5. ZELDA'NIN SAHİL BİSİKLETİ & TURKUAZ KANOSU (CANLI ARAÇLAR)
// =========================================================

export function drawCoastalBikeFrame(ctx, cx, footY, facing, wheelAngle, time, showWind = false, suspension = 0) {
  ctx.save();
  ctx.translate(cx, footY);
  if (facing < 0) ctx.scale(-1, 1);

  const wheelR = 14.5;
  const backX = -21;
  const frontX = 22;
  const wheelY = -wheelR;
  const susp = suspension || 0;

  // Hızlı giderken ferah rüzgar çizgileri
  if (showWind) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    const shift = (time * 195) % 28;
    ctx.beginPath();
    ctx.moveTo(-40 - shift * 0.45, -52 + susp);
    ctx.lineTo(-64 - shift * 0.45, -52 + susp);
    ctx.moveTo(-36 - shift * 0.65, -28 + susp);
    ctx.lineTo(-56 - shift * 0.65, -28 + susp);
    ctx.stroke();
  }

  // Arka ve ön dönen jantlı tekerlekler (zemine basar, kadro süspansiyonla yaylanır!)
  for (const wx of [backX, frontX]) {
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.25;
    for (let s = 0; s < 4; s++) {
      const a = wheelAngle + (s * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(wx - Math.cos(a) * (wheelR - 2), wheelY - Math.sin(a) * (wheelR - 2));
      ctx.lineTo(wx + Math.cos(a) * (wheelR - 2), wheelY + Math.sin(a) * (wheelR - 2));
      ctx.stroke();
    }
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(wx, wheelY, 3.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pastel mavi vintage sahil bisikleti kadrosu (süspansiyon offsetli!)
  const bbX = -4;
  const bbY = -14 + susp;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(backX, wheelY);
  ctx.lineTo(bbX, bbY);
  ctx.lineTo(14, -31 + susp);
  ctx.lineTo(-8, -30 + susp);
  ctx.closePath();
  ctx.moveTo(frontX, wheelY);
  ctx.lineTo(14, -38 + susp);
  ctx.stroke();

  // Dönen dişli, krank kolu ve pedallar!
  const pedalAng = wheelAngle * 1.4;
  const p1x = bbX + Math.cos(pedalAng) * 6.8;
  const p1y = bbY + Math.sin(pedalAng) * 6.8;
  const p2x = bbX - Math.cos(pedalAng) * 6.8;
  const p2y = bbY - Math.sin(pedalAng) * 6.8;

  ctx.fillStyle = '#cbd5e1';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(bbX, bbY, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(p2x, p2y);
  ctx.lineTo(p1x, p1y);
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.roundRect(p1x - 3.6, p1y - 1.6, 7.2, 3.2, 1.5);
  ctx.roundRect(p2x - 3.6, p2y - 1.6, 7.2, 3.2, 1.5);
  ctx.fill();

  // Gidon & tatlı zil
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(14, -38 + susp);
  ctx.lineTo(8, -42 + susp);
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(13, -40.5 + susp, 2.9, 0, Math.PI * 2);
  ctx.fill();

  // Ön hasır sepet & minik papatya
  ctx.fillStyle = '#d9a066';
  ctx.strokeStyle = '#8b5a2b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(17, -37 + susp, 13, 10, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fffdf9';
  ctx.beginPath();
  ctx.arc(24, -39 + susp, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(24, -39 + susp, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Sele
  ctx.fillStyle = '#7c4d34';
  ctx.beginPath();
  ctx.roundRect(-14, -34 + susp, 12, 4.5, 2.5);
  ctx.fill();

  ctx.restore();
}

export function drawKayakHull(ctx, cx, waterY, facing, tilt, time, paddling = true) {
  ctx.save();
  ctx.translate(cx, waterY);
  ctx.rotate(tilt);
  if (facing < 0) ctx.scale(-1, 1);

  // Turkuaz-mercan şık kano gövdesi
  ctx.fillStyle = '#0d9488';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-40, -5);
  ctx.quadraticCurveTo(-22, 11, 0, 12);
  ctx.quadraticCurveTo(26, 11, 42, -7);
  ctx.quadraticCurveTo(22, -13, 0, -12);
  ctx.quadraticCurveTo(-22, -13, -40, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mercan-sarı yaz şeridi
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.roundRect(-24, -4, 48, 4.5, 2.5);
  ctx.fill();

  // Kokpit kenarı
  ctx.fillStyle = '#134e4a';
  ctx.beginPath();
  ctx.ellipse(0, -8, 15, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hareketli çift taraflı kano küreği
  if (paddling) {
    const strokeAng = Math.sin(time * 7.2) * 0.48;
    ctx.save();
    ctx.translate(2, -20);
    ctx.rotate(strokeAng);
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-26, -10);
    ctx.lineTo(26, 10);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-28, -11, 7.5, 3.6, 0.35, 0, Math.PI * 2);
    ctx.ellipse(28, 11, 7.5, 3.6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Burunda beyaz köpük dalgacığı
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(36, 4, 6 + Math.sin(time * 10) * 1.5, Math.PI * 1.1, Math.PI * 1.85);
  ctx.stroke();

  ctx.restore();
}

// =========================================================
// 6. 4. BÖLÜM DÜŞMANLARI: ARI, ŞAMANDIRA, KAYALIK, MARTI & "HOŞT!" YARASASI
// =========================================================

export function drawSummerBeeHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;
  const flap = Math.sin(time * 42 + h.startX) * 5;

  ctx.translate(cx, cy);
  if (h.vx > 0) ctx.scale(-1, 1);

  // Hızla çırpan şeffaf arı kanatları
  ctx.fillStyle = 'rgba(224, 244, 255, 0.82)';
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(-2, -11 + flap * 0.45, 8.5, 5.2, -0.35, 0, Math.PI * 2);
  ctx.ellipse(6, -10 - flap * 0.45, 7.2, 4.6, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // İğne
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(20, 2);
  ctx.lineTo(14, 5);
  ctx.closePath();
  ctx.fill();

  // Tombul sarı-siyah çizgili gövde
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 1, 15, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(-3, -9.5, 4.5, 20.5);
  ctx.fillRect(5, -8.5, 4.2, 18.5);

  // Sinirli kaşlar & göz
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-8, -1, 3.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(-9, -0.5, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12.5, -5.5);
  ctx.lineTo(-5, -3.2);
  ctx.stroke();

  ctx.restore();
}

export function drawBuoyHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;
  const tilt = Math.sin(time * 3.4 + h.startX * 0.03) * 0.14;

  ctx.translate(cx, cy);
  ctx.rotate(tilt);

  // Yüzen kırmızı-beyaz deniz şamandırası
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-14, 14);
  ctx.lineTo(-9, -12);
  ctx.lineTo(9, -12);
  ctx.lineTo(14, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-11, -2, 22, 7);

  // Üst yanıp sönen sarı ışık
  const blink = Math.sin(time * 6 + h.startX) > 0;
  ctx.fillStyle = blink ? '#fde047' : '#fb923c';
  ctx.beginPath();
  ctx.arc(0, -16, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawSeaRockHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const by = h.y + h.h;

  // Deniz kayalığı
  ctx.fillStyle = '#475569';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(h.x, by);
  ctx.lineTo(h.x + 8, h.y + 8);
  ctx.lineTo(cx - 2, h.y);
  ctx.lineTo(h.x + h.w - 6, h.y + 10);
  ctx.lineTo(h.x + h.w, by);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Üst yosun detayı
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.ellipse(cx - 3, h.y + 7, 10, 3.8, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Tabanda beyaz deniz köpüğü
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(cx, by - 2, h.w * 0.56 + Math.sin(time * 5 + h.startX) * 2, 4.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawSeagullHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;
  const flap = Math.sin(time * 9.5 + h.startX * 0.03);
  const wingLift = flap * 10;

  if (h.defeated && h.fadeTimer !== undefined) {
    ctx.globalAlpha = Math.max(0, h.fadeTimer);
  }

  ctx.translate(cx, cy);
  if (h.vx > 0) ctx.scale(-1, 1);

  // Arka açık martı kanadı (zarif M-formu + koyu gri-lacivert kanat ucu!)
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(2, -1);
  ctx.quadraticCurveTo(10, -14 - wingLift * 0.65, 22, -7 - wingLift);
  ctx.quadraticCurveTo(14, -2 - wingLift * 0.4, 7, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kuyruk yelpazesi
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(10, 1);
  ctx.lineTo(22, -2);
  ctx.lineTo(20, 5);
  ctx.lineTo(10, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Zarif ince martı gövdesi & boyun-baş silüeti
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-13, -3);
  ctx.quadraticCurveTo(-8, -9, -1, -6);
  ctx.quadraticCurveTo(8, -4, 14, 1);
  ctx.quadraticCurveTo(7, 7, -4, 6);
  ctx.quadraticCurveTo(-12, 4, -13, -3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ön geniş süzülen martı kanadı + koyu kanat ucu (gökyüzünde net okunur!)
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-2, -1);
  ctx.quadraticCurveTo(-6, -15 + wingLift * 0.75, -20, -10 + wingLift);
  ctx.quadraticCurveTo(-11, 0 + wingLift * 0.35, 6, 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Koyu kanat ucu vurgusu
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(-13, -9 + wingLift * 0.85);
  ctx.lineTo(-20, -10 + wingLift);
  ctx.lineTo(-15, -4 + wingLift * 0.6);
  ctx.closePath();
  ctx.fill();

  // Belirgin sarı-turuncu martı gagası & sevimli küçük göz
  ctx.fillStyle = '#f59e0b';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-12.5, -4.5);
  ctx.lineTo(-22, -2);
  ctx.lineTo(-12.5, 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(-9.2, -3.6, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawSunsetBatHazard(ctx, h, time) {
  ctx.save();
  const cx = h.x + h.w / 2;
  const cy = h.y + h.h / 2;
  const flap = Math.sin(time * 18 + h.startX) * 9;

  if (h.defeated && h.fadeTimer !== undefined) {
    ctx.globalAlpha = Math.max(0, h.fadeTimer);
  }

  ctx.translate(cx, cy);

  // Koyu mor-siyah kanatlar
  ctx.fillStyle = '#3b2454';
  ctx.strokeStyle = '#e9d5ff';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-5, 0);
  ctx.quadraticCurveTo(-18, -14 + flap, -24, -2 + flap * 0.7);
  ctx.quadraticCurveTo(-15, 6 + flap * 0.3, -5, 4);
  ctx.moveTo(5, 0);
  ctx.quadraticCurveTo(18, -14 + flap, 24, -2 + flap * 0.7);
  ctx.quadraticCurveTo(15, 6 + flap * 0.3, 5, 4);
  ctx.fill();
  ctx.stroke();

  // Tombul sevimli yarasa gövdesi & kulaklar
  ctx.fillStyle = '#4c2c6e';
  ctx.beginPath();
  ctx.ellipse(0, 1, 10.5, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-7, -6);
  ctx.lineTo(-9, -15);
  ctx.lineTo(-2, -8);
  ctx.moveTo(7, -6);
  ctx.lineTo(9, -15);
  ctx.lineTo(2, -8);
  ctx.fill();

  // Kocaman komik parlak gözler + minik dişler
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(-4, -1, 3.1, 0, Math.PI * 2);
  ctx.arc(4, -1, 3.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.arc(-4, -1, 1.5, 0, Math.PI * 2);
  ctx.arc(4, -1, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-3.2, 4);
  ctx.lineTo(-2, 7.2);
  ctx.lineTo(-0.8, 4);
  ctx.moveTo(0.8, 4);
  ctx.lineTo(2, 7.2);
  ctx.lineTo(3.2, 4);
  ctx.fill();

  ctx.restore();
}

// =========================================================
// 7. 3 ÖZEL ANI OBJESİ YEDEK ÇİZİMLERİ (objeler/ yoksa devreye girer)
// =========================================================

export function drawKovaWaffleFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 2);
  // Şirin pembe-mavi kova
  ctx.fillStyle = '#fb7185';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-11, -3);
  ctx.lineTo(11, -3);
  ctx.lineTo(8.5, 13);
  ctx.lineTo(-8.5, 13);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Waffle dilimleri & çikolata sos
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(-4, -5, 6, 0, Math.PI * 2);
  ctx.arc(4, -6, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5c2c16';
  ctx.beginPath();
  ctx.arc(0, -6, 6.5, Math.PI, Math.PI * 2);
  ctx.fill();
  // Üstte çilek & muz
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-4, -10, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(4, -9, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSinopKanoFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 2);
  ctx.rotate(Math.sin(time * 3) * 0.08);
  ctx.fillStyle = '#14b8a6';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-16, 2);
  ctx.quadraticCurveTo(0, 11, 16, 2);
  ctx.quadraticCurveTo(0, -4, -16, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Kürek
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -10);
  ctx.lineTo(12, 8);
  ctx.stroke();
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.ellipse(-13, -11, 4.5, 2.2, 0.5, 0, Math.PI * 2);
  ctx.ellipse(13, 9, 4.5, 2.2, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawSinopKumpirFallback(ctx, cx, cy, time) {
  ctx.save();
  ctx.translate(cx, cy + 3);
  // Gümüş folyo tabanı
  ctx.fillStyle = '#e2e8f0';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.ellipse(0, 4, 14, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sıcak kaşarlı patates & bol renkli malzeme (mısır, bezelye, ketçap)
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.ellipse(0, -2, 11, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-4, -3, 2.3, 0, Math.PI * 2);
  ctx.arc(4, -2, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(0, -5, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Minik sıcak buhar çizgisi
  const drift = Math.sin(time * 4) * 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-3, -10);
  ctx.quadraticCurveTo(-5 + drift, -15, -2, -19);
  ctx.moveTo(4, -10);
  ctx.quadraticCurveTo(6 - drift, -15, 3, -19);
  ctx.stroke();
  ctx.restore();
}

// =========================================================
// 8. ENES'TEN GELEN MİNİ MESAJ BİLDİRİMİ (2. BÖLGE KANO ORTASI)
// =========================================================

export function drawEnesMessageNotification(ctx, notif, viewW, time) {
  if (!notif || notif.timer <= 0) return;

  ctx.save();
  const enter = Math.min(1, (notif.duration - notif.timer) * 5.2);
  const exit = Math.min(1, notif.timer * 3.8);
  const alpha = Math.max(0, Math.min(1, Math.min(enter, exit)));
  const slideY = (1 - enter) * -20;

  ctx.globalAlpha = alpha;
  const sender = notif.sender || 'Enes • Mesaj';
  const text = notif.text || '';

  ctx.font = '800 12.8px "Nunito", "Segoe UI", sans-serif';
  const textW = ctx.measureText(text).width;
  const cardW = Math.min(viewW - 24, Math.max(250, textW + 78));
  const cardH = 48;
  const bx = (viewW - cardW) / 2;
  const by = 54 + slideY;

  const bg = ctx.createLinearGradient(bx, by, bx + cardW, by + cardH);
  bg.addColorStop(0, 'rgba(236, 248, 255, 0.98)');
  bg.addColorStop(1, 'rgba(226, 240, 255, 0.98)');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.roundRect(bx, by, cardW, cardH, 23);
  ctx.fill();
  ctx.stroke();

  // Enes'in gerçek yüz sticker'ı
  drawCharacterHead(ctx, 'enes', notif.expression || 'mutlu', bx + 26, by + cardH / 2 + 1, 16, 1, {
    showDecor: false,
    mirrorWithFacing: false,
    framed: true,
    noShadow: true,
  });

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0369a1';
  ctx.font = '900 10px "Nunito", "Segoe UI", sans-serif';
  ctx.fillText(sender, bx + 52, by + 16);

  ctx.fillStyle = '#1e293b';
  ctx.font = '800 12.8px "Nunito", "Segoe UI", sans-serif';
  ctx.fillText(text, bx + 52, by + 33);

  ctx.restore();
}
