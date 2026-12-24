import { drawCharacterSprite } from './player.js';
import { getStoryObjectImage } from '../assets.js';
import {
  drawDaySun,
  drawShadedCloud,
  drawCampusSilhouette,
  drawBoluMountains,
  drawUniversityGate,
  drawDufestStage,
  drawBuntingFlags,
  drawFestivalBooth,
  drawProposalSpot,
  drawMiniHeartBalloon,
  drawBoluTunnel,
  drawDuzceTerminal,
  drawCampusTree,
  drawHighwaySign,
  drawSalihNpc,
  drawCampusRoad,
  drawFestivalGround,
  drawHighwayRoad,
  drawCampusBenchPlatform,
  drawCampusCanopyPlatform,
  drawVerstappenBus,
  drawZorbBall,
  drawMuavinHazard,
  drawMusicNote,
  drawThermosFallback,
  drawHeartBalloonFallback,
  drawSealFallback,
  drawFestivalScaffoldPlatform,
  drawLightTrussPlatform,
  drawFountain,
  drawSleepingCat,
  drawGlideBalloon,
  drawBassSpeaker,
} from './renderer_level3.js';
import {
  drawDuzceDormsParallax,
  drawIstanbulSunsetParallax,
  drawBosphorusSea,
  drawEveningFireflies,
  drawAprilRoad,
  drawBosphorusQuay,
  drawCafeDeck,
  drawDormNightPath,
  drawIstanbulCobble,
  drawDmBubblePlatform,
  drawCumbaLedgePlatform,
  drawKumpirAwningPlatform,
  drawAprilTree,
  drawBoluDuzceSign,
  drawKumpirStall,
  drawYildizPalace,
  drawStorySpot,
  drawMackbearCafe,
  drawGirlsDorm,
  drawWhatsappPortal,
  drawIstanbulLamp,
  drawBosphorusFerry,
  drawMarmarayTrain,
  drawMarmarayDoor,
  drawPsychoGooseHazard,
  drawKumpirciHazard,
  drawNotifBellHazard,
  drawSinopMantisiFallback,
  drawMaviBileklikFallback,
  drawMaviCicekFallback,
  drawSkyPlaneEasterEgg,
  drawCameraFlash,
  drawZeldaDmNotification,
  drawLevel1CornerPill,
} from './renderer_level1.js';
import {
  getSinopWaveY,
  getSinopWaveSlope,
  drawSinopHillsAndLighthouse,
  drawKayakTurquoiseSea,
  drawMoonYakamozOverlay,
  drawSinopPromenade,
  drawSinopPier,
  drawBeachUmbrellaPlatform,
  drawBeachCratePlatform,
  drawKayakRack,
  drawSunsetSand,
  drawBeachDeckPlatform,
  drawQuietRockGround,
  drawSinopSign,
  drawBeachPalm,
  drawBeachChair,
  drawBeachLantern,
  drawBeachedKayak,
  drawSinopWaffleStand,
  drawSinopKumpirHut,
  drawZeldaSeasideSpot,
  drawAydinNpc,
  drawBikePickup,
  drawBeachBump,
  drawKayakDock,
  drawSummerBeeHazard,
  drawBuoyHazard,
  drawSeaRockHazard,
  drawSeagullHazard,
  drawSunsetBatHazard,
  drawKovaWaffleFallback,
  drawSinopKanoFallback,
  drawSinopKumpirFallback,
  drawEnesMessageNotification,
} from './renderer_level4.js';
import {
  drawMilkyWaySky,
  drawGoynukHillsAndKonaks,
  drawWeddingGardenParallax,
  drawGoynukField,
  drawHayBalePlatform,
  drawRottenRoofPlatform,
  drawWeddingSquare,
  drawWeddingStagePlatform,
  drawGymFloor,
  drawGymRackPlatform,
  drawHomeFloor,
  drawGoynukGarden,
  drawGoynukSign,
  drawGoynukTree,
  drawGardenLantern,
  drawWeddingGardenBackdrop,
  drawGoynukWeddingLights,
  drawWeddingDjBooth,
  drawGymInterior,
  drawHomeCorridor,
  drawPcDesk,
  drawEmirhanBedroom,
  drawStealthVignette,
  drawWalnutSwingSpot,
  drawEmirhanIntroNpc,
  drawEmirhanConfrontationCard,
  drawBoluluDayi,
  drawKumaGirl,
  drawGymBenchNpc,
  drawGiantFlyHazard,
  drawFlyingTips,
  drawGymTreadmill,
  drawElectricGymMachine,
  drawCreakyBoard,
  drawChargerCable,
  drawKudurmaBar,
  drawRepelWaveEffect,
  drawZeldaLightningStrike,
  drawStealthBanner,
  drawDjMikserFallback,
  drawAjanTelefonFallback,
  drawAhsapSalincakFallback,
} from './renderer_level5.js';
import {
  drawAutumnCampusParallax,
  drawRainyDuzceParallax,
  drawClearAutumnNightParallax,
  drawFloatingAutumnLeaves,
  drawAutumnCampusWalk,
  drawAutumnStairs,
  drawAutumnPergola,
  drawBeciCafeFloor,
  drawWetBoulevard,
  drawShopAwningPlatform,
  drawAutumnBranchPlatform,
  drawFacultyLedgePlatform,
  drawRainyBalconyPlatform,
  drawNeonSignPlatform,
  drawBridgeStepPlatform,
  drawStreetBenchPlatform,
  drawDryCurbStone,
  drawBusStopRoofPlatform,
  drawWaffleEveningWalk,
  drawAutumnSign,
  drawAutumnBench,
  drawAutumnTree,
  drawRainStreetLamp,
  drawWarmAutumnLamp,
  drawKykGirlsDorm,
  drawBeciCafeInterior,
  drawDuzceBusStop,
  drawParkBridgeArch,
  drawWaffleKitchenCafe,
  drawSlipperyLeaves,
  drawFreshmanStudent,
  drawFakeIremNpc,
  drawDeepPuddle,
  drawBusStopBagNpc,
  drawFlyingUmbrellaHazard,
  drawPhoneWalkerHazard,
  drawHeadwindOverlay,
  drawBeciIntroCard,
  drawOkeyIstakasiFallback,
  drawYesilAniKartiFallback,
  drawKasimpatiBuketiFallback,
} from './renderer_level6.js';

export {
  drawZeldaDmNotification,
  drawLevel1CornerPill,
  drawSkyPlaneEasterEgg,
  drawCameraFlash,
  drawKayakTurquoiseSea,
  drawEnesMessageNotification,
  getSinopWaveY,
  getSinopWaveSlope,
  drawKudurmaBar,
  drawRepelWaveEffect,
  drawZeldaLightningStrike,
  drawStealthBanner,
  drawStealthVignette,
  drawEmirhanConfrontationCard,
  drawFlyingTips,
  drawFloatingAutumnLeaves,
  drawBeciIntroCard,
  drawHeadwindOverlay,
};

// Bağımsız 2D oyun kalitesinde çizim motoru:
// - 3+ katmanlı parallax (yıldızlar/bulutlar -> havuzlu yazlık evler & ağaçlar -> deniz -> sokak lambaları/çitler/banklar)
// - Dokulu temalı zeminler ve platformlar (sahil yolu, ahşap iskele, yazlık balkon, ıslak kaldırım, kafe tentesi, Akçakoca/Düzce servis minibüsü)
// - Zemine gömülü gerçekçi çamur çukurları
// - Etkileşimli sigorta kutusu, şalter, komik tabela ve battaniye/yastık yığını trambolini
// - Hibrit özel hikaye objeleri (objeler/ varsa onu, yoksa özenli yedek çizimi kullanır)
// - Detaylı The Muze Kafe + "Kaymakam mı o?!" easter egg + 20. yaş günü pastası + el sallayan Enes
// - Yağmur + zemin sıçramaları + cömert organik titreşen mum ışığı halesi + floating efekt yazıları

const DEFAULT_ZONE = {
  skyTop: '#102244',
  skyMid: '#1e3e6e',
  skyBottom: '#2f5a8c',
  hillFar: '#183258',
  hillNear: '#122645',
  seaColor: 'rgba(34, 82, 134, 0.72)',
  platformBody: '#5b566b',
  platformTop: '#7ea6c8',
  platformBorder: '#3a3548',
  rainAlpha: 0,
  darkness: 0,
  warmGlow: 0,
  housesAlpha: 0,
  starsAlpha: 0.75,
  moonAlpha: null, // null ise starsAlpha kullanılır (1-3. bölümler değişmez; 4. bölümde Güneş/Ay ayrı yönetilir!)
  sunAlpha: 0,
  sunYRatio: 0.2,
  campusAlpha: 0,
  mountainsAlpha: 0,
  seaAlpha: 1,
  dormsAlpha: 0,
  istanbulAlpha: 0,
  bosphorusSeaAlpha: 0,
  firefliesAlpha: 0,
  sinopHillsAlpha: 0,
  lighthouseAlpha: 0,
  kayakWaterAlpha: 0,
  moonYakamozAlpha: 0,
  goynukHillsAlpha: 0,
  goynukNightAlpha: 0,
  weddingGardenAlpha: 0,
  milkyWayAlpha: 0,
  autumnCampusAlpha: 0,
  autumnLeavesAlpha: 0,
  rainyCityAlpha: 0,
  clearAutumnNightAlpha: 0,
};

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(hexA, hexB, t) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r}, ${g}, ${bl})`;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function sampleAtmosphere(level, worldX) {
  const zones = level?.zones;
  if (!zones || zones.length === 0) {
    return { ...DEFAULT_ZONE, ...(level?.theme || {}) };
  }

  let prev = { ...DEFAULT_ZONE, ...zones[0] };
  if (worldX <= prev.startX) return prev;

  for (let i = 1; i < zones.length; i++) {
    const next = { ...DEFAULT_ZONE, ...zones[i] };
    const blendWidth = next.blendWidth || 260;
    const blendStart = next.startX - blendWidth * 0.5;
    const blendEnd = next.startX + blendWidth * 0.5;

    if (worldX < blendStart) return prev;
    if (worldX <= blendEnd) {
      const t = smoothstep((worldX - blendStart) / (blendEnd - blendStart));
      return {
        skyTop: lerpColor(prev.skyTop, next.skyTop, t),
        skyMid: lerpColor(prev.skyMid, next.skyMid, t),
        skyBottom: lerpColor(prev.skyBottom, next.skyBottom, t),
        hillFar: lerpColor(prev.hillFar, next.hillFar, t),
        hillNear: lerpColor(prev.hillNear, next.hillNear, t),
        seaColor: t < 0.5 ? prev.seaColor : next.seaColor,
        platformBody: lerpColor(prev.platformBody, next.platformBody, t),
        platformTop: lerpColor(prev.platformTop, next.platformTop, t),
        platformBorder: lerpColor(prev.platformBorder, next.platformBorder, t),
        rainAlpha: lerp(prev.rainAlpha, next.rainAlpha, t),
        darkness: lerp(prev.darkness, next.darkness, t),
        warmGlow: lerp(prev.warmGlow, next.warmGlow, t),
        housesAlpha: lerp(prev.housesAlpha, next.housesAlpha, t),
        starsAlpha: lerp(prev.starsAlpha, next.starsAlpha, t),
        moonAlpha: lerp(
          prev.moonAlpha ?? prev.starsAlpha,
          next.moonAlpha ?? next.starsAlpha,
          t
        ),
        sunAlpha: lerp(prev.sunAlpha, next.sunAlpha, t),
        sunYRatio: lerp(prev.sunYRatio, next.sunYRatio, t),
        campusAlpha: lerp(prev.campusAlpha, next.campusAlpha, t),
        mountainsAlpha: lerp(prev.mountainsAlpha, next.mountainsAlpha, t),
        seaAlpha: lerp(prev.seaAlpha, next.seaAlpha, t),
        dormsAlpha: lerp(prev.dormsAlpha, next.dormsAlpha, t),
        istanbulAlpha: lerp(prev.istanbulAlpha, next.istanbulAlpha, t),
        bosphorusSeaAlpha: lerp(prev.bosphorusSeaAlpha, next.bosphorusSeaAlpha, t),
        firefliesAlpha: lerp(prev.firefliesAlpha, next.firefliesAlpha, t),
        sinopHillsAlpha: lerp(prev.sinopHillsAlpha, next.sinopHillsAlpha, t),
        lighthouseAlpha: lerp(prev.lighthouseAlpha, next.lighthouseAlpha, t),
        kayakWaterAlpha: lerp(prev.kayakWaterAlpha, next.kayakWaterAlpha, t),
        moonYakamozAlpha: lerp(prev.moonYakamozAlpha, next.moonYakamozAlpha, t),
        goynukHillsAlpha: lerp(prev.goynukHillsAlpha, next.goynukHillsAlpha, t),
        goynukNightAlpha: lerp(prev.goynukNightAlpha, next.goynukNightAlpha, t),
        weddingGardenAlpha: lerp(prev.weddingGardenAlpha, next.weddingGardenAlpha, t),
        milkyWayAlpha: lerp(prev.milkyWayAlpha, next.milkyWayAlpha, t),
        autumnCampusAlpha: lerp(prev.autumnCampusAlpha, next.autumnCampusAlpha, t),
        autumnLeavesAlpha: lerp(prev.autumnLeavesAlpha, next.autumnLeavesAlpha, t),
        rainyCityAlpha: lerp(prev.rainyCityAlpha, next.rainyCityAlpha, t),
        clearAutumnNightAlpha: lerp(prev.clearAutumnNightAlpha, next.clearAutumnNightAlpha, t),
      };
    }
    prev = next;
  }

  return prev;
}

/**
 * 3 Katmanlı Parallax Arka Plan:
 * 1) Yıldızlı gece gökyüzü, ay ve süzülen bulutlar
 * 2) Uzak tepeler, çatılı-bacalı havuzlu yazlık evler & servi/çam ağaç silüetleri
 * 3) Yakın kıyı ve çok katmanlı dalgalanan Karasu denizi
 */
export function drawBackground(ctx, viewW, viewH, camX, time, atmo) {
  // Gökyüzü
  const sky = ctx.createLinearGradient(0, 0, 0, viewH);
  sky.addColorStop(0, atmo.skyTop);
  sky.addColorStop(0.62, atmo.skyMid);
  sky.addColorStop(1, atmo.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, viewW, viewH);

  // Katman 1: Samanyolu + Yıldızlar (parallax 0.05) ve ayrı kontrol edilen Tek Dolunay
  if (atmo.milkyWayAlpha > 0.02) {
    drawMilkyWaySky(ctx, viewW, viewH, camX, time, atmo.milkyWayAlpha);
  }
  if (atmo.starsAlpha > 0.02) {
    ctx.save();
    for (let i = 0; i < 40; i++) {
      const sx = ((i * 193 + 37) - camX * 0.05) % (viewW + 70);
      const px = sx < 0 ? sx + viewW + 70 : sx;
      const py = 18 + ((i * 83) % Math.round(viewH * 0.44));
      const twinkle = 0.38 + 0.62 * Math.sin(time * 2.3 + i * 1.6);
      ctx.fillStyle = `rgba(255, 249, 224, ${(atmo.starsAlpha * twinkle * 0.88).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, i % 4 === 0 ? 2.1 : 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const effectiveMoonAlpha = atmo.moonAlpha ?? atmo.starsAlpha;
  if (effectiveMoonAlpha > 0.02) {
    ctx.save();
    // Tek, pürüzsüz Dolunay + yumuşak ay ışığı halesi
    const moonX = viewW * 0.78 - (camX * 0.025) % 240;
    const moonY = viewH * 0.18;
    const moonHalo = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 68);
    moonHalo.addColorStop(0, `rgba(255, 248, 220, ${(effectiveMoonAlpha * 0.34).toFixed(2)})`);
    moonHalo.addColorStop(1, 'rgba(186, 230, 253, 0)');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 68, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 250, 230, ${(effectiveMoonAlpha * 0.96).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Güneş (gündüz & gün batımı bölgeleri için)
  drawDaySun(ctx, viewW, viewH, camX, time, atmo);

  // Yumuşak gölgeli süzülen bulutlar (parallax 0.11)
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const rawX = i * 260 + time * 7 - camX * 0.11;
    const cx = ((rawX % (viewW + 260)) + (viewW + 260)) % (viewW + 260) - 110;
    const cy = 50 + (i % 3) * 34;
    const scale = 0.85 + (i % 3) * 0.14;
    if (atmo.sunAlpha > 0.3) {
      drawShadedCloud(
        ctx,
        cx,
        cy,
        scale,
        atmo.warmGlow > 0.35 ? 'rgba(255, 240, 224, 0.85)' : 'rgba(255, 255, 255, 0.88)',
        atmo.warmGlow > 0.35 ? 'rgba(235, 164, 152, 0.45)' : 'rgba(170, 208, 236, 0.5)'
      );
    } else {
      ctx.fillStyle = atmo.warmGlow > 0.4 ? 'rgba(255, 228, 200, 0.28)' : 'rgba(180, 210, 242, 0.15)';
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.arc(cx + 22, cy - 6, 26, 0, Math.PI * 2);
      ctx.arc(cx + 46, cy, 20, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Sıcak kafe bölgesi gökyüzü ışığı
  if (atmo.warmGlow > 0.02) {
    const glow = ctx.createRadialGradient(viewW * 0.68, viewH * 0.46, 28, viewW * 0.68, viewH * 0.46, viewW * 0.65);
    glow.addColorStop(0, `rgba(255, 204, 124, ${(atmo.warmGlow * 0.46).toFixed(2)})`);
    glow.addColorStop(1, 'rgba(255, 165, 92, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, viewW, viewH);
  }

  // Katman 2A: Uzak tepeler (parallax 0.18)
  ctx.fillStyle = atmo.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 40; x += 40) {
    const worldX = x + camX * 0.18;
    const y = viewH - 134 - Math.sin(worldX * 0.0044) * 26 - Math.cos(worldX * 0.009) * 13;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Katman 2B: Yazlık evler / Kampüs binaları / Bolu-Düzce dağları
  if (atmo.mountainsAlpha > 0.03) {
    drawBoluMountains(ctx, viewW, viewH, camX, atmo.mountainsAlpha);
  }
  if (atmo.housesAlpha > 0.03) {
    drawCoastalVillasAndTrees(ctx, viewW, viewH, camX, time, atmo.housesAlpha);
  }
  if (atmo.campusAlpha > 0.03) {
    drawCampusSilhouette(ctx, viewW, viewH, camX, atmo.campusAlpha);
  }
  if (atmo.dormsAlpha > 0.03) {
    drawDuzceDormsParallax(ctx, viewW, viewH, camX, time, atmo.dormsAlpha);
  }
  if (atmo.istanbulAlpha > 0.03) {
    drawIstanbulSunsetParallax(ctx, viewW, viewH, camX, time, atmo.istanbulAlpha);
  }
  if (atmo.sinopHillsAlpha > 0.03 || atmo.lighthouseAlpha > 0.03) {
    drawSinopHillsAndLighthouse(ctx, viewW, viewH, camX, time, atmo.sinopHillsAlpha, atmo.lighthouseAlpha);
  }
  if (atmo.goynukHillsAlpha > 0.03) {
    drawGoynukHillsAndKonaks(ctx, viewW, viewH, camX, time, atmo.goynukHillsAlpha, atmo.goynukNightAlpha || 0);
  }
  if (atmo.weddingGardenAlpha > 0.03) {
    drawWeddingGardenParallax(ctx, viewW, viewH, camX, time, atmo.weddingGardenAlpha);
  }
  if (atmo.autumnCampusAlpha > 0.03) {
    drawAutumnCampusParallax(ctx, viewW, viewH, camX, time, atmo.autumnCampusAlpha);
  }
  if (atmo.rainyCityAlpha > 0.03) {
    drawRainyDuzceParallax(ctx, viewW, viewH, camX, time, atmo.rainyCityAlpha);
  }
  if (atmo.clearAutumnNightAlpha > 0.03) {
    drawClearAutumnNightParallax(ctx, viewW, viewH, camX, time, atmo.clearAutumnNightAlpha);
  }

  // Yakın kıyı tepesi (parallax 0.36)
  ctx.fillStyle = atmo.hillNear;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 30; x += 30) {
    const worldX = x + camX * 0.36;
    const y = viewH - 76 - Math.sin(worldX * 0.007 + 1.1) * 15;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Katman 3: Boşlukların altında dalgalanan deniz (sahil veya Boğaz bölümlerinde)
  if ((atmo.seaAlpha ?? 1) > 0.02) {
    ctx.save();
    ctx.globalAlpha = atmo.seaAlpha ?? 1;
    drawSeaWaves(ctx, viewW, viewH, camX, time, atmo.seaColor);
    ctx.restore();
  }
  if (atmo.bosphorusSeaAlpha > 0.02) {
    drawBosphorusSea(ctx, viewW, viewH, camX, time, atmo.bosphorusSeaAlpha);
  }
  if (atmo.moonYakamozAlpha > 0.02) {
    drawMoonYakamozOverlay(ctx, viewW, viewH, camX, time, atmo.moonYakamozAlpha);
  }

  // Yıldızlı Nisan gecesi ateş böcekleri
  if (atmo.firefliesAlpha > 0.03) {
    drawEveningFireflies(ctx, viewW, viewH, camX, time, atmo.firefliesAlpha);
  }
}

function drawCoastalVillasAndTrees(ctx, viewW, viewH, camX, time, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const baseLine = viewH - 74;
  const span = 210;

  for (let i = -1; i < Math.ceil(viewW / span) + 2; i++) {
    const seed = Math.floor((camX * 0.28) / span) + i;
    const x = seed * span - camX * 0.28;
    const w = 66 + ((Math.abs(seed * 29) % 3) * 14);
    const h = 48 + ((Math.abs(seed * 37) % 3) * 14);

    // Arka çam / servi ağacı silüetleri
    ctx.fillStyle = '#0e203b';
    const treeX = x - 24;
    ctx.beginPath();
    ctx.moveTo(treeX, baseLine - 58);
    ctx.lineTo(treeX - 15, baseLine + 10);
    ctx.lineTo(treeX + 15, baseLine + 10);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x + w + 22, baseLine - 28, 18, 0, Math.PI * 2);
    ctx.arc(x + w + 34, baseLine - 18, 14, 0, Math.PI * 2);
    ctx.fill();

    // Yazlık ev gövdesi
    ctx.fillStyle = '#14294a';
    ctx.fillRect(x, baseLine - h, w, h + 16);

    // Baca
    ctx.fillRect(x + w - 18, baseLine - h - 28, 9, 20);

    // Çatı
    ctx.fillStyle = '#1b355e';
    ctx.beginPath();
    ctx.moveTo(x - 7, baseLine - h);
    ctx.lineTo(x + w / 2, baseLine - h - 24);
    ctx.lineTo(x + w + 7, baseLine - h);
    ctx.closePath();
    ctx.fill();

    // Sıcak ışıklı pencereler
    const winFlicker = 0.72 + 0.12 * Math.sin(time * 2.1 + seed);
    ctx.fillStyle = `rgba(255, 214, 134, ${winFlicker.toFixed(2)})`;
    const cols = w > 72 ? 2 : 1;
    for (let c = 0; c < cols; c++) {
      const wx = x + 14 + c * 28;
      const wy = baseLine - h + 13;
      ctx.fillRect(wx, wy, 14, 15);
    }

    // Yazlık önü parlayan minik turkuaz havuz yansıması (çift numaralı yazlıklarda)
    if (Math.abs(seed) % 2 === 0) {
      const poolGlow = 0.35 + 0.15 * Math.sin(time * 3 + seed);
      ctx.fillStyle = `rgba(72, 208, 235, ${poolGlow.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(x + w / 2, baseLine + 6, 26, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawSeaWaves(ctx, viewW, viewH, camX, time, seaColor) {
  // Arka deniz katmanı
  ctx.fillStyle = seaColor;
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 24; x += 24) {
    const wave = Math.sin((x + camX * 0.45) * 0.025 + time * 1.9) * 4.5;
    ctx.lineTo(x, viewH - 38 + wave);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  // Ön daha parlak dalga şeridi & köpük parıltısı
  ctx.fillStyle = 'rgba(26, 68, 118, 0.72)';
  ctx.beginPath();
  ctx.moveTo(0, viewH);
  for (let x = 0; x <= viewW + 20; x += 20) {
    const wave = Math.sin((x + camX * 0.65) * 0.032 + time * 2.5 + 1.4) * 5;
    ctx.lineTo(x, viewH - 22 + wave);
  }
  ctx.lineTo(viewW, viewH);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(205, 236, 255, 0.34)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let x = 0; x <= viewW + 20; x += 20) {
    const wave = Math.sin((x + camX * 0.65) * 0.032 + time * 2.5 + 1.4) * 5;
    const y = viewH - 22 + wave;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

/**
 * Ön-arka plan çevre detayları (karakterin arkasından geçer, çarpmaz):
 * Sokak lambaları + ıslak zemin yansımaları, ahşap sahil çitleri, banklar, komik elektrikçi tabelası.
 */
export function drawWorldProps(ctx, props, time, blackoutActive, camX = -Infinity, viewW = Infinity) {
  if (!props) return;
  const minVis = camX - 180;
  const maxVis = camX + viewW + 180;
  for (const prop of props) {
    const pw = prop.w || 80;
    if (prop.x + pw < minVis || prop.x - 120 > maxVis) continue;
    if (prop.type === 'fence') {
      drawWoodenFence(ctx, prop.x, prop.y, prop.w);
    } else if (prop.type === 'bench') {
      drawBench(ctx, prop.x, prop.y);
    } else if (prop.type === 'streetlamp') {
      const lit = prop.dayOff ? false : (prop.alwaysLit ? true : !blackoutActive);
      drawStreetLamp(ctx, prop.x, prop.y, time, lit);
    } else if (prop.type === 'sign') {
      drawWoodenSign(ctx, prop.x, prop.y, prop.lines || [prop.text || '']);
    } else if (prop.type === 'campus_tree') {
      drawCampusTree(ctx, prop.x, prop.y);
    } else if (prop.type === 'highway_sign') {
      drawHighwaySign(ctx, prop.x, prop.y, prop.lines || [prop.text || '']);
    } else if (prop.type === 'bolu_duzce_sign') {
      drawBoluDuzceSign(ctx, prop.x, prop.y);
    } else if (prop.type === 'istanbul_lamp') {
      drawIstanbulLamp(ctx, prop.x, prop.y, time);
    } else if (prop.type === 'april_tree') {
      drawAprilTree(ctx, prop.x, prop.y);
    } else if (prop.type === 'sinop_sign') {
      drawSinopSign(ctx, prop.x, prop.y, prop.lines || [prop.text || '']);
    } else if (prop.type === 'beach_palm') {
      drawBeachPalm(ctx, prop.x, prop.y, time);
    } else if (prop.type === 'beach_chair') {
      drawBeachChair(ctx, prop.x, prop.y, prop.color);
    } else if (prop.type === 'beach_lantern') {
      drawBeachLantern(ctx, prop.x, prop.y, time);
    } else if (prop.type === 'beached_kayak') {
      drawBeachedKayak(ctx, prop.x, prop.y);
    } else if (prop.type === 'kayak_rack') {
      drawKayakRack(ctx, prop.x, prop.y);
    } else if (prop.type === 'goynuk_sign') {
      drawGoynukSign(ctx, prop.x, prop.y, prop.lines || [prop.text || '']);
    } else if (prop.type === 'goynuk_tree') {
      drawGoynukTree(ctx, prop.x, prop.y);
    } else if (prop.type === 'garden_lantern') {
      drawGardenLantern(ctx, prop.x, prop.y, time);
    } else if (prop.type === 'autumn_sign') {
      drawAutumnSign(ctx, prop.x, prop.y, prop.lines || [prop.text || ''], Boolean(prop.tall));
    } else if (prop.type === 'autumn_bench') {
      drawAutumnBench(ctx, prop.x, prop.y);
    } else if (prop.type === 'autumn_tree') {
      drawAutumnTree(ctx, prop.x, prop.y, prop.variant || 'gold');
    } else if (prop.type === 'rain_street_lamp') {
      drawRainStreetLamp(ctx, prop.x, prop.y, time);
    } else if (prop.type === 'warm_autumn_lamp') {
      drawWarmAutumnLamp(ctx, prop.x, prop.y, time);
    }
  }
}

function drawWoodenFence(ctx, x, groundY, w) {
  ctx.save();
  ctx.fillStyle = '#5c4338';
  ctx.strokeStyle = '#3b2922';
  ctx.lineWidth = 1.2;

  // Yatay çıtalar
  ctx.fillRect(x, groundY - 26, w, 4.5);
  ctx.fillRect(x, groundY - 14, w, 4.5);

  // Dikey direkler
  for (let px = x; px <= x + w; px += 24) {
    ctx.fillStyle = '#6f5244';
    ctx.beginPath();
    ctx.roundRect(px, groundY - 34, 6, 34, [2, 2, 0, 0]);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawBench(ctx, x, groundY) {
  ctx.save();
  // Ayaklar
  ctx.fillStyle = '#2d3345';
  ctx.fillRect(x + 6, groundY - 16, 4, 16);
  ctx.fillRect(x + 48, groundY - 16, 4, 16);
  // Sırt & oturma tahtaları
  ctx.fillStyle = '#7c533c';
  ctx.beginPath();
  ctx.roundRect(x, groundY - 28, 58, 7, 2);
  ctx.roundRect(x - 2, groundY - 17, 62, 6, 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.fillRect(x + 2, groundY - 27, 54, 1.8);
  ctx.restore();
}

function drawStreetLamp(ctx, x, groundY, time, lit) {
  ctx.save();
  const h = 132;
  const topY = groundY - h;

  // Direk
  ctx.fillStyle = '#2c3549';
  ctx.fillRect(x - 3, topY + 12, 6, h - 12);
  ctx.fillRect(x - 8, groundY - 8, 16, 8);

  // Fener kolu ve başlık
  ctx.strokeStyle = '#2c3549';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, topY + 18);
  ctx.quadraticCurveTo(x + 12, topY + 2, x + 22, topY + 12);
  ctx.stroke();

  const lampX = x + 22;
  const lampY = topY + 16;

  // Fener şapkası
  ctx.fillStyle = '#232a3b';
  ctx.beginPath();
  ctx.moveTo(lampX - 10, lampY - 2);
  ctx.lineTo(lampX, lampY - 10);
  ctx.lineTo(lampX + 10, lampY - 2);
  ctx.closePath();
  ctx.fill();

  if (lit) {
    const pulse = 0.88 + 0.12 * Math.sin(time * 3.2 + x * 0.05);

    // Sıcak ışık konisi
    const cone = ctx.createRadialGradient(lampX, lampY + 4, 4, lampX, lampY + 30, 118);
    cone.addColorStop(0, `rgba(255, 224, 146, ${(0.42 * pulse).toFixed(2)})`);
    cone.addColorStop(0.55, `rgba(255, 200, 118, ${(0.14 * pulse).toFixed(2)})`);
    cone.addColorStop(1, 'rgba(255, 190, 100, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.arc(lampX, lampY + 18, 118, 0, Math.PI * 2);
    ctx.fill();

    // Ampul
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(lampX, lampY + 3, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Yağmurdan ıslanmış zeminde hafif sıcak lamba yansıması
    ctx.fillStyle = `rgba(255, 214, 134, ${(0.24 * pulse).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(lampX, groundY + 4, 34, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Sönük ampul (elektrik kesintisi)
    ctx.fillStyle = '#535e72';
    ctx.beginPath();
    ctx.arc(lampX, lampY + 3, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawWoodenSign(ctx, x, groundY, lines) {
  ctx.save();
  // Direk
  ctx.fillStyle = '#6a4733';
  ctx.fillRect(x - 4, groundY - 68, 8, 68);

  // Tabela levhası
  ctx.font = '800 11.5px "Nunito", "Segoe UI", sans-serif';
  let maxW = 90;
  for (const l of lines) {
    maxW = Math.max(maxW, ctx.measureText(l).width + 20);
  }
  const boardH = lines.length * 16 + 14;
  const bx = x - maxW / 2;
  const by = groundY - 68 - boardH + 14;

  ctx.fillStyle = '#f6e3c2';
  ctx.strokeStyle = '#6a4733';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(bx, by, maxW, boardH, 7);
  ctx.fill();
  ctx.stroke();

  // Köşe çivileri
  ctx.fillStyle = '#7c553e';
  ctx.beginPath();
  ctx.arc(bx + 7, by + 7, 2, 0, Math.PI * 2);
  ctx.arc(bx + maxW - 7, by + 7, 2, 0, Math.PI * 2);
  ctx.fill();

  // Metin
  ctx.fillStyle = '#3c2920';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => {
    ctx.fillText(line, x, by + 15 + i * 16);
  });

  ctx.restore();
}

/**
 * The Muze Kafe (detaylı cephe + masalar + saksılar + sallanan ışıklar + "Kaymakam mı o?!" easter egg).
 */
export function drawWorldLandmarks(ctx, landmarks, time, playerX = 0, camX = -Infinity, viewW = Infinity, extraState = {}) {
  if (!landmarks) return;
  const minVis = camX - 160;
  const maxVis = camX + viewW + 160;
  for (const lm of landmarks) {
    if (lm.x1 !== undefined && lm.x2 !== undefined) {
      if (lm.x2 < minVis || lm.x1 > maxVis) continue;
    } else {
      const approxW = lm.w || 460;
      if (lm.x + approxW < minVis || lm.x - 160 > maxVis) continue;
    }
    if (lm.type === 'the_muze_cafe') {
      drawTheMuzeCafe(ctx, lm.x, lm.y, time, playerX);
    } else if (lm.type === 'string_lights') {
      drawStringLights(ctx, lm.x1, lm.y1, lm.x2, lm.y2, time);
    } else if (lm.type === 'university_gate') {
      drawUniversityGate(ctx, lm.x, lm.y);
    } else if (lm.type === 'dufest_stage') {
      drawDufestStage(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'bunting') {
      drawBuntingFlags(ctx, lm.x1, lm.y1, lm.x2, lm.y2, time);
    } else if (lm.type === 'festival_booth') {
      drawFestivalBooth(ctx, lm.x, lm.y, lm.color, lm.label, time);
    } else if (lm.type === 'proposal_spot') {
      drawProposalSpot(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'bolu_tunnel') {
      drawBoluTunnel(ctx, lm.x, lm.y, lm.w, time);
    } else if (lm.type === 'duzce_terminal') {
      drawDuzceTerminal(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'yildiz_palace') {
      drawYildizPalace(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'kumpir_stall') {
      drawKumpirStall(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'mackbear_cafe') {
      drawMackbearCafe(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'girls_dorm') {
      drawGirlsDorm(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'whatsapp_portal') {
      drawWhatsappPortal(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'sinop_waffle_stand') {
      drawSinopWaffleStand(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'sinop_kumpir_hut') {
      drawSinopKumpirHut(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'zelda_seaside_spot') {
      drawZeldaSeasideSpot(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'wedding_garden_backdrop') {
      drawWeddingGardenBackdrop(ctx, lm.x, lm.y, lm.w || 1410, time);
    } else if (lm.type === 'goynuk_wedding_lights') {
      drawGoynukWeddingLights(ctx, lm.x1, lm.y1, lm.x2, lm.y2, time);
    } else if (lm.type === 'wedding_dj_booth') {
      drawWeddingDjBooth(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'gym_interior') {
      drawGymInterior(ctx, lm.x, lm.y, lm.w || 1040, time);
    } else if (lm.type === 'home_corridor') {
      drawHomeCorridor(ctx, lm.x, lm.y, lm.w || 490, time);
    } else if (lm.type === 'pc_desk') {
      drawPcDesk(ctx, lm.x, lm.y, time);
    } else if (lm.type === 'emirhan_bedroom') {
      drawEmirhanBedroom(ctx, lm.x, lm.y, lm.w || 785, time, extraState.stealthState || {});
    } else if (lm.type === 'walnut_swing_spot') {
      drawWalnutSwingSpot(ctx, lm.x, lm.y, time, Boolean(extraState.swingOccupied));
    } else if (lm.type === 'kyk_girls_dorm') {
      drawKykGirlsDorm(ctx, lm.x, lm.y, time, Boolean(extraState.dormLightOff));
    } else if (lm.type === 'beci_cafe_interior') {
      drawBeciCafeInterior(ctx, lm.x, lm.y, lm.w || 660, time, Boolean(extraState.zeldaAtOkey));
    } else if (lm.type === 'duzce_bus_stop') {
      drawDuzceBusStop(ctx, lm.x, lm.y, lm.w || 156, time, lm.label || '🚌 DÜZCE DURAĞI');
    } else if (lm.type === 'park_bridge_arch') {
      drawParkBridgeArch(ctx, lm.x, lm.y, lm.w || 450, lm.peakY || 278, time);
    } else if (lm.type === 'waffle_kitchen_cafe') {
      drawWaffleKitchenCafe(ctx, lm.x, lm.y, lm.w || 450, time, Boolean(extraState.waffleFinaleActive));
    }
  }
}

function drawStringLights(ctx, x1, y1, x2, y2, time) {
  ctx.save();
  const sway = Math.sin(time * 2.1 + x1 * 0.01) * 5;
  const midX = (x1 + x2) / 2;
  const sagY = Math.max(y1, y2) + 32 + sway;

  ctx.strokeStyle = 'rgba(65, 45, 38, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, sagY, x2, y2);
  ctx.stroke();

  const count = Math.max(5, Math.floor((x2 - x1) / 52));
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * sagY + t * t * y2;
    const glow = 0.72 + 0.28 * Math.sin(time * 3.6 + i * 1.1);

    ctx.fillStyle = `rgba(255, 214, 122, ${(0.38 * glow).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(bx, by + 5, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff5ca';
    ctx.beginPath();
    ctx.arc(bx, by + 5, 4.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTheMuzeCafe(ctx, x, groundY, time, playerX) {
  ctx.save();
  const w = 340;
  const h = 216;
  const topY = groundY - h;

  // Sıcak dış atmosfer halesi
  const aura = ctx.createRadialGradient(x + w / 2, groundY - 95, 34, x + w / 2, groundY - 95, 290);
  aura.addColorStop(0, 'rgba(255, 206, 126, 0.45)');
  aura.addColorStop(1, 'rgba(255, 178, 102, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(x - 140, topY - 90, w + 280, h + 120);

  // Ana bina (krem sıva + sıcak tuğla/ahşap detay)
  ctx.fillStyle = '#faecdc';
  ctx.strokeStyle = '#734b39';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, topY, w, h, [14, 14, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // Çatı pervazı
  ctx.fillStyle = '#5e3c2e';
  ctx.beginPath();
  ctx.roundRect(x - 8, topY - 6, w + 16, 14, 6);
  ctx.fill();

  // Alt ahşap lambri
  ctx.fillStyle = '#996649';
  ctx.fillRect(x + 2, groundY - 46, w - 4, 46);

  // Estetik "The Muze" tabelası + minik kenar ampulleri
  ctx.fillStyle = '#312322';
  ctx.beginPath();
  ctx.roundRect(x + 54, topY + 14, w - 108, 42, 10);
  ctx.fill();
  ctx.strokeStyle = '#ffd584';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = '#fff5d6';
  ctx.font = 'italic 900 23px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('The Muze', x + w / 2, topY + 36);

  // Çizgili sıcak tente
  const awningY = topY + 64;
  const stripes = 11;
  const sw = (w - 16) / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#d96952' : '#fff5e5';
    ctx.beginPath();
    ctx.roundRect(x + 8 + i * sw, awningY, sw + 0.6, 22, [0, 0, 8, 8]);
    ctx.fill();
  }

  // Tente altında sallanan küçük sarı ışık zinciri
  drawStringLights(ctx, x + 12, awningY + 16, x + w - 12, awningY + 16, time);

  // Sol pencere (içinde iki küçük fısıldaşan gölge figür -> "Kaymakam mı o?!" easter egg!)
  const winGlow = 0.9 + 0.07 * Math.sin(time * 2.5);
  const leftWin = { x: x + 20, y: awningY + 32, w: 98, h: 70 };
  const rightWin = { x: x + w - 118, y: awningY + 32, w: 98, h: 70 };

  const drawWindowFrame = (win, withEasterEgg) => {
    ctx.fillStyle = `rgba(255, 214, 134, ${winGlow.toFixed(2)})`;
    ctx.beginPath();
    ctx.roundRect(win.x, win.y, win.w, win.h, 8);
    ctx.fill();

    // İçeride sıcak avize
    ctx.fillStyle = 'rgba(255, 250, 224, 0.72)';
    ctx.beginPath();
    ctx.arc(win.x + win.w / 2, win.y + 18, 12, 0, Math.PI * 2);
    ctx.fill();

    if (withEasterEgg) {
      // Pencere arkasında fısıldaşan iki küçük gölge figür
      ctx.fillStyle = 'rgba(66, 44, 42, 0.78)';
      const lean1 = Math.sin(time * 2.4) * 1.5;
      // 1. gölge figür
      ctx.beginPath();
      ctx.arc(win.x + 33 + lean1, win.y + 42, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(win.x + 31, win.y + 62, 13, 12, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      // 2. gölge figür
      ctx.beginPath();
      ctx.arc(win.x + 63 - lean1, win.y + 43, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(win.x + 65, win.y + 62, 13, 12, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    // Pencere çerçevesi
    ctx.strokeStyle = '#694333';
    ctx.lineWidth = 3;
    ctx.strokeRect(win.x, win.y, win.w, win.h);
    ctx.beginPath();
    ctx.moveTo(win.x + win.w / 2, win.y);
    ctx.lineTo(win.x + win.w / 2, win.y + win.h);
    ctx.stroke();
  };

  drawWindowFrame(leftWin, true);
  drawWindowFrame(rightWin, false);

  // Orta kafe kapısı
  const doorX = x + w / 2 - 28;
  const doorY = awningY + 32;
  ctx.fillStyle = '#58372b';
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, 56, groundY - doorY, [10, 10, 0, 0]);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 226, 158, 0.88)';
  ctx.beginPath();
  ctx.roundRect(doorX + 9, doorY + 10, 38, 48, 6);
  ctx.fill();
  ctx.fillStyle = '#ffd584';
  ctx.beginPath();
  ctx.arc(doorX + 44, doorY + 70, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Ön tarafta minik ahşap kafe masası & sandalyeler + çiçekli saksılar
  drawCafeOutdoorTable(ctx, x + 58, groundY);
  drawFlowerPot(ctx, x + 12, groundY, '#ff85a1');
  drawFlowerPot(ctx, x + w - 12, groundY, '#ffd166');

  // Mini Easter Egg fısıltı balonu: "Kaymakam mı o?!"
  if (playerX > x - 420) {
    const bob = Math.sin(time * 3) * 2;
    const bx = leftWin.x + leftWin.w / 2;
    const by = leftWin.y - 12 + bob;
    ctx.font = 'italic 800 11px "Nunito", "Segoe UI", sans-serif';
    const label = 'Kaymakam mı o?!';
    const bw = ctx.measureText(label).width + 18;
    const bh = 22;

    ctx.fillStyle = 'rgba(255, 252, 245, 0.94)';
    ctx.strokeStyle = '#d98a6c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(bx - bw / 2, by - bh, bw, bh, 11);
    ctx.fill();
    ctx.stroke();

    // Küçük fısıltı balonu kuyruğu
    ctx.fillStyle = 'rgba(255, 252, 245, 0.94)';
    ctx.beginPath();
    ctx.arc(bx - 4, by + 3, 2.5, 0, Math.PI * 2);
    ctx.arc(bx - 7, by + 8, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4a322c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx, by - bh / 2 + 0.5);
  }

  ctx.restore();
}

function drawCafeOutdoorTable(ctx, cx, groundY) {
  ctx.save();
  // İki minik sandalye
  ctx.fillStyle = '#6c4430';
  ctx.fillRect(cx - 32, groundY - 24, 4, 24);
  ctx.fillRect(cx - 32, groundY - 14, 14, 3.5);
  ctx.fillRect(cx + 28, groundY - 24, 4, 24);
  ctx.fillRect(cx + 18, groundY - 14, 14, 3.5);

  // Masa ayağı ve tablası
  ctx.fillStyle = '#4b2f23';
  ctx.fillRect(cx - 2.5, groundY - 22, 5, 22);
  ctx.fillRect(cx - 12, groundY - 3, 24, 3);
  ctx.fillStyle = '#996446';
  ctx.beginPath();
  ctx.roundRect(cx - 18, groundY - 25, 36, 5, 2.5);
  ctx.fill();

  // Masada iki minik kahve fincanı
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - 9, groundY - 30, 5, 5);
  ctx.fillRect(cx + 4, groundY - 30, 5, 5);
  ctx.restore();
}

function drawFlowerPot(ctx, cx, groundY, bloomColor) {
  ctx.save();
  ctx.fillStyle = '#b96548';
  ctx.beginPath();
  ctx.moveTo(cx - 9, groundY - 17);
  ctx.lineTo(cx + 9, groundY - 17);
  ctx.lineTo(cx + 7, groundY);
  ctx.lineTo(cx - 7, groundY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#468a62';
  ctx.beginPath();
  ctx.arc(cx, groundY - 23, 12, 0, Math.PI * 2);
  ctx.fill();

  // Minik çiçekler
  ctx.fillStyle = bloomColor;
  ctx.beginPath();
  ctx.arc(cx - 5, groundY - 26, 3.2, 0, Math.PI * 2);
  ctx.arc(cx + 4, groundY - 28, 3.2, 0, Math.PI * 2);
  ctx.arc(cx + 1, groundY - 20, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Dokulu zeminler ve temalı platformlar (artık tek renk düz blok yok!).
 */
export function drawPlatforms(ctx, platforms, atmo, time, camX = -Infinity, viewW = Infinity) {
  const minVis = camX - 90;
  const maxVis = camX + viewW + 90;
  for (const p of platforms) {
    if (p.x + p.w < minVis || p.x > maxVis) continue;
    ctx.save();
    const style = p.style || (p.oneWay ? 'pier' : 'karasu_road');

    if (style === 'minibus') {
      drawTransferMinibus(ctx, p, time);
    } else if (style === 'verstappen_bus') {
      drawVerstappenBus(ctx, p, time);
    } else if (style === 'pier') {
      drawPierPlatform(ctx, p);
    } else if (style === 'balcony') {
      drawBalconyPlatform(ctx, p);
    } else if (style === 'awning') {
      drawAwningPlatform(ctx, p);
    } else if (style === 'stone_ledge') {
      drawStoneLedgePlatform(ctx, p);
    } else if (style === 'city_sidewalk') {
      drawCitySidewalk(ctx, p);
    } else if (style === 'campus_path') {
      drawCampusRoad(ctx, p);
    } else if (style === 'festival_ground') {
      drawFestivalGround(ctx, p);
    } else if (style === 'highway_road') {
      drawHighwayRoad(ctx, p);
    } else if (style === 'campus_bench_plat') {
      drawCampusBenchPlatform(ctx, p);
    } else if (style === 'campus_canopy') {
      drawCampusCanopyPlatform(ctx, p);
    } else if (style === 'festival_scaffold') {
      drawFestivalScaffoldPlatform(ctx, p, time);
    } else if (style === 'light_truss') {
      drawLightTrussPlatform(ctx, p, time);
    } else if (style === 'april_road') {
      drawAprilRoad(ctx, p);
    } else if (style === 'bosphorus_quay') {
      drawBosphorusQuay(ctx, p);
    } else if (style === 'cafe_deck') {
      drawCafeDeck(ctx, p);
    } else if (style === 'dorm_night_path') {
      drawDormNightPath(ctx, p);
    } else if (style === 'istanbul_cobble') {
      drawIstanbulCobble(ctx, p);
    } else if (style === 'dm_bubble' || style === 'dm_special') {
      drawDmBubblePlatform(ctx, p, time);
    } else if (style === 'cumba_ledge') {
      drawCumbaLedgePlatform(ctx, p);
    } else if (style === 'kumpir_awning') {
      drawKumpirAwningPlatform(ctx, p, time);
    } else if (style === 'sinop_promenade') {
      drawSinopPromenade(ctx, p);
    } else if (style === 'sinop_pier') {
      drawSinopPier(ctx, p);
    } else if (style === 'beach_umbrella') {
      drawBeachUmbrellaPlatform(ctx, p);
    } else if (style === 'beach_crate') {
      drawBeachCratePlatform(ctx, p);
    } else if (style === 'sunset_sand') {
      drawSunsetSand(ctx, p);
    } else if (style === 'beach_deck') {
      drawBeachDeckPlatform(ctx, p, time);
    } else if (style === 'quiet_rock') {
      drawQuietRockGround(ctx, p);
    } else if (style === 'goynuk_field') {
      drawGoynukField(ctx, p, time);
    } else if (style === 'hay_bale') {
      drawHayBalePlatform(ctx, p);
    } else if (style === 'rotten_roof') {
      drawRottenRoofPlatform(ctx, p, time);
    } else if (style === 'wedding_square') {
      drawWeddingSquare(ctx, p);
    } else if (style === 'wedding_stage') {
      drawWeddingStagePlatform(ctx, p);
    } else if (style === 'gym_floor') {
      drawGymFloor(ctx, p);
    } else if (style === 'gym_rack') {
      drawGymRackPlatform(ctx, p);
    } else if (style === 'home_floor') {
      drawHomeFloor(ctx, p);
    } else if (style === 'goynuk_garden') {
      drawGoynukGarden(ctx, p);
    } else if (style === 'autumn_campus_walk') {
      drawAutumnCampusWalk(ctx, p);
    } else if (style === 'autumn_stairs') {
      drawAutumnStairs(ctx, p);
    } else if (style === 'autumn_pergola') {
      drawAutumnPergola(ctx, p);
    } else if (style === 'beci_cafe_floor') {
      drawBeciCafeFloor(ctx, p);
    } else if (style === 'wet_boulevard') {
      drawWetBoulevard(ctx, p, time);
    } else if (style === 'shop_awning') {
      drawShopAwningPlatform(ctx, p, time);
    } else if (style === 'autumn_branch') {
      drawAutumnBranchPlatform(ctx, p, time);
    } else if (style === 'faculty_ledge') {
      drawFacultyLedgePlatform(ctx, p);
    } else if (style === 'balcony_plat') {
      drawRainyBalconyPlatform(ctx, p, time);
    } else if (style === 'neon_sign_plat') {
      drawNeonSignPlatform(ctx, p, time);
    } else if (style === 'bridge_step') {
      drawBridgeStepPlatform(ctx, p);
    } else if (style === 'street_bench_plat') {
      drawStreetBenchPlatform(ctx, p, time);
    } else if (style === 'dry_curb_stone') {
      drawDryCurbStone(ctx, p);
    } else if (style === 'bus_stop_roof') {
      drawBusStopRoofPlatform(ctx, p, time);
    } else if (style === 'waffle_evening_walk') {
      drawWaffleEveningWalk(ctx, p);
    } else {
      drawKarasuCoastRoad(ctx, p, atmo);
    }

    ctx.restore();
  }
}

function drawKarasuCoastRoad(ctx, p, atmo) {
  // Alt toprak/taş dolgu
  ctx.fillStyle = '#4a4354';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [10, 10, 0, 0]);
  ctx.fill();

  // Taş dokusu (yatay derzler)
  ctx.fillStyle = '#5c5468';
  for (let tx = p.x + 12; tx < p.x + p.w - 18; tx += 36) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 20, 24, 14, 4);
    ctx.fill();
  }
  for (let tx = p.x + 28; tx < p.x + p.w - 18; tx += 42) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 42, 26, 14, 4);
    ctx.fill();
  }

  // Üst ıslak sahil taş bordürü & nemli çim detayları
  ctx.fillStyle = '#6f8ea8';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 15, [10, 10, 4, 4]);
  ctx.fill();

  // Bordür taş bölmeleri
  ctx.strokeStyle = 'rgba(32, 46, 70, 0.36)';
  ctx.lineWidth = 1.5;
  for (let bx = p.x + 28; bx < p.x + p.w - 8; bx += 28) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 15);
    ctx.stroke();
  }

  // Yağmur ıslaklığı parıltı şeridi
  ctx.fillStyle = 'rgba(205, 232, 255, 0.34)';
  ctx.fillRect(p.x + 6, p.y + 2, Math.max(8, p.w - 12), 3);

  // Kenarlarda minik nemli çim tutamları
  ctx.fillStyle = '#4f8c73';
  for (let gx = p.x + 16; gx < p.x + p.w - 16; gx += 68) {
    ctx.beginPath();
    ctx.arc(gx, p.y + 15, 5, Math.PI, Math.PI * 2);
    ctx.arc(gx + 6, p.y + 15, 4, Math.PI, Math.PI * 2);
    ctx.fill();
  }
}

function drawCitySidewalk(ctx, p) {
  // Şehir kaldırım gövdesi
  ctx.fillStyle = '#6e5c55';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, [9, 9, 0, 0]);
  ctx.fill();

  // Alt tuğla/taş doku
  ctx.fillStyle = '#7e6a62';
  for (let tx = p.x + 10; tx < p.x + p.w - 20; tx += 38) {
    ctx.beginPath();
    ctx.roundRect(tx, p.y + 22, 28, 15, 3);
    ctx.fill();
  }

  // Üst sıcak taş kaldırım şeridi
  ctx.fillStyle = '#d6b38f';
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, 16, [9, 9, 3, 3]);
  ctx.fill();

  // Kaldırım derz çizgileri
  ctx.strokeStyle = 'rgba(92, 62, 46, 0.35)';
  ctx.lineWidth = 1.6;
  for (let bx = p.x + 32; bx < p.x + p.w - 8; bx += 32) {
    ctx.beginPath();
    ctx.moveTo(bx, p.y + 1);
    ctx.lineTo(bx, p.y + 16);
    ctx.stroke();
  }

  // Islak kaldırım parıltısı
  ctx.fillStyle = 'rgba(255, 240, 214, 0.38)';
  ctx.fillRect(p.x + 8, p.y + 2.5, Math.max(8, p.w - 16), 3);
}

function drawPierPlatform(ctx, p) {
  // Alt destek kirişi
  ctx.fillStyle = '#5e3c2c';
  ctx.fillRect(p.x + 10, p.y + p.h - 4, p.w - 20, 6);

  // Ahşap iskele tahtaları
  const planks = Math.max(3, Math.floor(p.w / 26));
  const pw = p.w / planks;
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#a4704f' : '#946243';
    ctx.strokeStyle = '#4e3123';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(p.x + i * pw, p.y, pw - 1, p.h - 2, 4);
    ctx.fill();
    ctx.stroke();

    // Minik çivi başları
    ctx.fillStyle = '#d9cfc5';
    ctx.beginPath();
    ctx.arc(p.x + i * pw + 5, p.y + 5, 1.3, 0, Math.PI * 2);
    ctx.arc(p.x + (i + 1) * pw - 6, p.y + 5, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Üst ıslak parıltı
  ctx.fillStyle = 'rgba(215, 236, 255, 0.28)';
  ctx.fillRect(p.x + 4, p.y + 1.5, p.w - 8, 2.5);
}

function drawBalconyPlatform(ctx, p) {
  // Arka zarif ferforje korkuluk (karakterin arkasında)
  ctx.strokeStyle = 'rgba(218, 234, 248, 0.72)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x + 6, p.y - 22);
  ctx.lineTo(p.x + p.w - 6, p.y - 22);
  for (let rx = p.x + 10; rx <= p.x + p.w - 10; rx += 18) {
    ctx.moveTo(rx, p.y - 22);
    ctx.lineTo(rx, p.y);
  }
  ctx.stroke();

  // Balkon beton tabanı
  ctx.fillStyle = '#d6d0c8';
  ctx.strokeStyle = '#6c6670';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  // Alt gölge
  ctx.fillStyle = '#a39ba8';
  ctx.fillRect(p.x + 4, p.y + p.h - 6, p.w - 8, 4);
}

function drawAwningPlatform(ctx, p) {
  // Çizgili kafe tentesi platformu
  const stripes = Math.max(4, Math.floor(p.w / 22));
  const sw = p.w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#de6d56' : '#fff3e2';
    ctx.beginPath();
    ctx.roundRect(p.x + i * sw, p.y, sw + 0.6, p.h, [4, 4, 7, 7]);
    ctx.fill();
  }
  ctx.strokeStyle = '#7c3f34';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.stroke();
}

function drawStoneLedgePlatform(ctx, p) {
  ctx.fillStyle = '#c89e78';
  ctx.strokeStyle = '#6b4a36';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 245, 224, 0.35)';
  ctx.fillRect(p.x + 5, p.y + 2, p.w - 10, 3.5);
}

/**
 * Karasu -> Düzce "Aktarmalı Servis" Hareketli Platformu (Akçakoca / Düzce Servis Minibüsü).
 * p.y tavanın (üzerine çıkılan platformun) üst çizgisidir; minibüs gövdesi aşağı doğru çizilir.
 */
function drawTransferMinibus(ctx, p, time) {
  const x = p.x;
  const roofY = p.y;
  const w = p.w;
  const bodyH = 52;
  const bounce = Math.sin(time * 14) * 0.9;
  const dir = (p.vx || 1) >= 0 ? 1 : -1;

  ctx.save();
  ctx.translate(0, bounce);

  // Tavan bagaj çıtası (güvenli zıplama yüzeyi vurgusu)
  ctx.fillStyle = '#ffd55a';
  ctx.beginPath();
  ctx.roundRect(x + 4, roofY, w - 8, 6, 3);
  ctx.fill();

  // Ana minibüs gövdesi (tatlı krem + turkuaz şerit)
  ctx.fillStyle = '#fff6e8';
  ctx.strokeStyle = '#33415c';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x, roofY + 4, w, bodyH, [12, 12, 8, 8]);
  ctx.fill();
  ctx.stroke();

  // Gövde ortasında Akçakoca/Düzce turkuaz-mavi şerit
  ctx.fillStyle = '#4da8da';
  ctx.fillRect(x + 2, roofY + 32, w - 4, 12);

  // Sıcak ışıklı yolcu camları
  ctx.fillStyle = '#ffe5a3';
  const winCount = 3;
  const winGap = 7;
  const winW = (w - 28 - winGap * (winCount - 1)) / winCount;
  for (let i = 0; i < winCount; i++) {
    ctx.beginPath();
    ctx.roundRect(x + 14 + i * (winW + winGap), roofY + 11, winW, 17, 4);
    ctx.fill();
  }

  // Ön far ışığı
  const frontX = dir > 0 ? x + w - 3 : x + 3;
  ctx.fillStyle = 'rgba(255, 240, 165, 0.35)';
  ctx.beginPath();
  ctx.moveTo(frontX, roofY + 38);
  ctx.lineTo(frontX + dir * 48, roofY + 22);
  ctx.lineTo(frontX + dir * 48, roofY + 54);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff5b0';
  ctx.beginPath();
  ctx.arc(frontX, roofY + 38, 4, 0, Math.PI * 2);
  ctx.fill();

  // Minibüs yan şeridinde "DÜZCE SERVİS" yazısı
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 9.5px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(p.label || 'AKÇAKOCA • DÜZCE', x + w / 2, roofY + 38.5);

  // Dönen tekerlekler
  for (const wx of [x + 24, x + w - 24]) {
    const wy = roofY + bodyH + 3;
    ctx.fillStyle = '#242938';
    ctx.beginPath();
    ctx.arc(wx, wy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(wx, wy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Gerçekçi, zeminin içine gömülü çamur birikintileri!
 */
export function drawMudPuddles(ctx, mudPuddles, time, camX = -Infinity, viewW = Infinity) {
  if (!mudPuddles) return;
  const minVis = camX - 40;
  const maxVis = camX + viewW + 40;
  for (const m of mudPuddles) {
    if (m.x + m.w < minVis || m.x > maxVis) continue;
    ctx.save();
    // Zemine gömülü çukur (m.y zemin yüzeyidir; içine doğru iner)
    ctx.fillStyle = '#3b2415';
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.quadraticCurveTo(m.x + 12, m.y + 13, m.x + m.w * 0.28, m.y + 12);
    ctx.quadraticCurveTo(m.x + m.w * 0.5, m.y + 15, m.x + m.w * 0.75, m.y + 11);
    ctx.quadraticCurveTo(m.x + m.w - 10, m.y + 12, m.x + m.w, m.y);
    ctx.closePath();
    ctx.fill();

    // İç parlak ıslak çamur katmanı
    ctx.fillStyle = '#5f3b23';
    ctx.beginPath();
    ctx.ellipse(m.x + m.w / 2, m.y + 3.5, m.w * 0.47, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Yüzey parıltısı (ıslaklık hissi)
    ctx.fillStyle = 'rgba(176, 134, 104, 0.45)';
    ctx.beginPath();
    ctx.ellipse(m.x + m.w * 0.38, m.y + 2, m.w * 0.18, 1.8, 0, 0, Math.PI * 2);
    ctx.ellipse(m.x + m.w * 0.72, m.y + 2.5, m.w * 0.1, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Yavaşça şişen çamur kabarcıkları
    const count = Math.max(2, Math.floor(m.w / 40));
    for (let i = 0; i < count; i++) {
      const bx = m.x + 18 + i * ((m.w - 36) / Math.max(1, count - 1));
      const phase = (time * 1.8 + i * 1.3) % 2;
      const br = phase < 1 ? 1.2 + phase * 2.2 : 0;
      if (br > 0.5) {
        ctx.strokeStyle = 'rgba(185, 145, 114, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(bx, m.y + 2, br, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

/**
 * Etkileşimli objeler: Sigorta Kutusu, Şalter ve Battaniye/Yastık Yığını Trambolini.
 */
export function drawInteractives(ctx, interactives, time, camX = -Infinity, viewW = Infinity, extraState = {}) {
  if (!interactives) return;
  const minVis = camX - 240;
  const maxVis = camX + viewW + 240;
  for (const obj of interactives) {
    const ow = obj.w || 160;
    if (obj.x + ow + 120 < minVis || obj.x - 120 > maxVis) continue;
    if (obj.type === 'breaker') {
      drawBreakerBox(ctx, obj, time);
    } else if (obj.type === 'power_switch') {
      drawPowerSwitch(ctx, obj, time);
    } else if (obj.type === 'trampoline') {
      drawBlanketTrampoline(ctx, obj, time);
    } else if (obj.type === 'zorb_trampoline') {
      const r = obj.w / 2;
      drawZorbBall(ctx, obj.x + r, obj.y + r, r, time, obj.compress || 0, Math.sin(time * 2) * 0.15);
      // Üstte minik zıplama oku
      const arrowBob = Math.sin(time * 5.5) * 3;
      ctx.save();
      ctx.fillStyle = 'rgba(255, 240, 150, 0.95)';
      ctx.font = '900 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('▲', obj.x + r, obj.y - 8 + arrowBob);
      ctx.restore();
    } else if (obj.type === 'npc_salih') {
      drawSalihNpc(ctx, obj, time);
    } else if (obj.type === 'fountain') {
      drawFountain(ctx, obj, time);
    } else if (obj.type === 'sleeping_cat') {
      drawSleepingCat(ctx, obj, time);
    } else if (obj.type === 'glide_balloon') {
      drawGlideBalloon(ctx, obj, time);
    } else if (obj.type === 'bass_speaker') {
      drawBassSpeaker(ctx, obj, time);
    } else if (obj.type === 'marmaray_door') {
      drawMarmarayDoor(ctx, obj, time);
    } else if (obj.type === 'marmaray_train') {
      drawMarmarayTrain(ctx, obj, time);
    } else if (obj.type === 'bosphorus_ferry') {
      drawBosphorusFerry(ctx, obj, time);
    } else if (obj.type === 'story_spot') {
      drawStorySpot(ctx, obj, time);
    } else if (obj.type === 'npc_aydin') {
      drawAydinNpc(ctx, obj, time);
    } else if (obj.type === 'bike_pickup') {
      drawBikePickup(ctx, obj, time);
    } else if (obj.type === 'beach_bump') {
      drawBeachBump(ctx, obj, time);
    } else if (obj.type === 'kayak_dock') {
      drawKayakDock(ctx, obj, time);
    } else if (obj.type === 'bolulu_dayi') {
      drawBoluluDayi(ctx, obj, time, Boolean(extraState.suppressDayiBubble));
    } else if (obj.type === 'kuma_girl') {
      drawKumaGirl(ctx, obj, time);
    } else if (obj.type === 'treadmill') {
      drawGymTreadmill(ctx, obj, time);
    } else if (obj.type === 'electric_gym_machine') {
      drawElectricGymMachine(ctx, obj, time);
    } else if (obj.type === 'gym_bench_npc') {
      drawGymBenchNpc(ctx, obj, time);
    } else if (obj.type === 'emirhan_intro') {
      drawEmirhanIntroNpc(ctx, obj, time);
    } else if (obj.type === 'creaky_board') {
      drawCreakyBoard(ctx, obj, time);
    } else if (obj.type === 'charger_cable') {
      drawChargerCable(ctx, obj, time);
    } else if (obj.type === 'slippery_leaves') {
      drawSlipperyLeaves(ctx, obj, time);
    } else if (obj.type === 'freshman_student') {
      drawFreshmanStudent(ctx, obj, time, Boolean(extraState.suppressDayiBubble));
    } else if (obj.type === 'fake_irem_npc') {
      drawFakeIremNpc(ctx, obj, time);
    } else if (obj.type === 'deep_puddle') {
      drawDeepPuddle(ctx, obj, time);
    } else if (obj.type === 'bus_stop_bag') {
      drawBusStopBagNpc(ctx, obj, time);
    }
  }
}

function drawBreakerBox(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y; // zemin seviyesi

  // Direk
  ctx.fillStyle = '#475569';
  ctx.fillRect(x - 4, y - 76, 8, 76);

  // Metal sigorta kutusu
  ctx.fillStyle = obj.triggered ? '#3f4756' : '#64748b';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 18, y - 92, 36, 44, 5);
  ctx.fill();
  ctx.stroke();

  // Uyarı yıldırım simgesi
  ctx.fillStyle = obj.triggered ? '#ef4444' : '#facc15';
  ctx.font = '900 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚡', x, y - 70);

  // Tetiklenmeden önce cızırtılı kıvılcım parıltısı
  if (!obj.triggered && Math.sin(time * 22) > 0.4) {
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 14, y - 82);
    ctx.lineTo(x + 22, y - 88);
    ctx.lineTo(x + 18, y - 78);
    ctx.lineTo(x + 26, y - 74);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPowerSwitch(ctx, obj, time) {
  ctx.save();
  const x = obj.x;
  const y = obj.y;

  // Direk
  ctx.fillStyle = '#475569';
  ctx.fillRect(x - 4, y - 76, 8, 76);

  // Parlak rehber halesi (karanlıkta kolayca fark edilir)
  const glowColor = obj.activated ? 'rgba(134, 239, 172, 0.35)' : 'rgba(253, 224, 71, 0.35)';
  ctx.fillStyle = glowColor;
  ctx.beginPath();
  ctx.arc(x, y - 70, 26 + Math.sin(time * 5) * 3, 0, Math.PI * 2);
  ctx.fill();

  // Kutu
  ctx.fillStyle = '#64748b';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 90, 32, 42, 6);
  ctx.fill();
  ctx.stroke();

  // Şalter kolu (aşağı = kapalı, yukarı = açık)
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 14, y - 68);
  ctx.lineTo(x + 24, obj.activated ? y - 84 : y - 54);
  ctx.stroke();

  ctx.fillStyle = obj.activated ? '#4ade80' : '#facc15';
  ctx.beginPath();
  ctx.arc(x + 24, obj.activated ? y - 84 : y - 54, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Durum LED'i
  ctx.fillStyle = obj.activated ? '#4ade80' : '#f87171';
  ctx.beginPath();
  ctx.arc(x, y - 72, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * İnce Battaniye / Yastık Yığını Trambolini (yaylanma animasyonlu!).
 */
function drawBlanketTrampoline(ctx, obj, time) {
  ctx.save();
  const compress = obj.compress || 0; // 0..1 arası sıkışma
  const cx = obj.x + obj.w / 2;
  const bottomY = obj.y + obj.h;
  const scaleY = 1 - compress * 0.34;
  const scaleX = 1 + compress * 0.18;

  ctx.translate(cx, bottomY);
  ctx.scale(scaleX, scaleY);

  const hw = obj.w / 2;

  // Alt katman: lacivert/mavi ince battaniye
  ctx.fillStyle = '#4a7cb5';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-hw, -13, obj.w, 13, 7);
  ctx.fill();
  ctx.stroke();

  // Orta katman: pastel pembe battaniye
  ctx.fillStyle = '#f29cb8';
  ctx.beginPath();
  ctx.roundRect(-hw + 4, -23, obj.w - 8, 12, 7);
  ctx.fill();
  ctx.stroke();

  // Üst katman: yumuşak kabarık krem yastık
  ctx.fillStyle = '#fff5e4';
  ctx.beginPath();
  ctx.roundRect(-hw + 10, -34, obj.w - 20, 14, 9);
  ctx.fill();
  ctx.stroke();

  // Yastık üzerinde küçük yaylanma oku parıltısı
  const arrowBob = Math.sin(time * 5) * 2.5;
  ctx.fillStyle = 'rgba(255, 224, 120, 0.9)';
  ctx.font = '900 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▲', 0, -40 + arrowBob);

  ctx.restore();
}

export function drawCheckpoints(ctx, checkpoints, time, camX = -Infinity, viewW = Infinity) {
  const minVis = camX - 80;
  const maxVis = camX + viewW + 80;
  for (const cp of checkpoints) {
    if (cp.x < minVis || cp.x > maxVis) continue;
    ctx.save();
    const poleX = cp.x;
    const baseY = cp.y;
    const poleH = 74;

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(poleX, baseY);
    ctx.lineTo(poleX, baseY - poleH);
    ctx.stroke();

    ctx.fillStyle = cp.activated ? '#ffd55a' : '#b8c4d4';
    ctx.beginPath();
    ctx.arc(poleX, baseY - poleH, 6.5, 0, Math.PI * 2);
    ctx.fill();

    const flagY = cp.activated ? baseY - poleH + 7 : baseY - 34;
    const wave = cp.activated ? Math.sin(time * 6) * 4 : 0;

    ctx.fillStyle = cp.activated ? '#5fb4f2' : '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(poleX + 2, flagY);
    ctx.quadraticCurveTo(poleX + 24, flagY + 4 + wave, poleX + 42, flagY + 12 - wave * 0.5);
    ctx.lineTo(poleX + 2, flagY + 24);
    ctx.closePath();
    ctx.fill();

    if (cp.activated) {
      ctx.fillStyle = '#fff7d6';
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('★', poleX + 18, flagY + 16);
    }
    ctx.restore();
  }
}

/**
 * Bölüm Sonu Sahnesi: 20. Yaş Günü Pastası + Zelda yaklaşınca zıplayıp el sallayan & kalpli Enes!
 */
export function drawBirthdayFinale(ctx, finale, time, celebrationActive, playerX = 0) {
  if (!finale) return;

  if (finale.cake) {
    drawBirthdayCake(ctx, finale.cake.x, finale.cake.y, time);
  }

  if (finale.npc) {
    const npc = finale.npc;
    const dist = Math.abs(npc.x - playerX);
    const isNear = dist < 380;
    const hop = celebrationActive
      ? Math.abs(Math.sin(time * 7.5)) * 16
      : isNear
        ? Math.abs(Math.sin(time * 5.2)) * 7
        : 0;

    drawCharacterSprite(ctx, {
      charId: npc.charId || 'enes',
      expression: celebrationActive ? 'mutlu' : (isNear ? 'mutlu' : (npc.expression || 'normal')),
      footX: npc.x,
      footY: npc.y - hop,
      facing: npc.facing ?? -1,
      time,
      onGround: hop < 2,
      isMoving: false,
      walkCycle: 0,
      waving: isNear || celebrationActive,
      showHeart: isNear || celebrationActive,
    });
  }
}

function drawBirthdayCake(ctx, cx, groundY, time) {
  ctx.save();

  // Kafe sehpası
  ctx.fillStyle = '#7a4d34';
  ctx.fillRect(cx - 4, groundY - 26, 8, 26);
  ctx.fillRect(cx - 18, groundY - 4, 36, 4);
  ctx.fillStyle = '#a0694a';
  ctx.beginPath();
  ctx.roundRect(cx - 34, groundY - 30, 68, 8, 4);
  ctx.fill();

  const plateY = groundY - 31;
  const customCake = getStoryObjectImage('pasta_20');

  if (customCake) {
    // Kullanıcı objeler/pasta_20.png eklediyse onu şık şekilde çiz + mum ışığı parıltısı ekle
    const size = 62;
    ctx.drawImage(customCake, cx - size / 2, plateY - size + 6, size, size);
    const glow = 0.25 + 0.12 * Math.sin(time * 12);
    ctx.fillStyle = `rgba(255, 224, 130, ${glow.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(cx, plateY - size + 10, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Yedek özenli 20. Yaş Günü Pastası çizimi
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(cx, plateY, 27, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff5ea';
  ctx.strokeStyle = '#f2b8c6';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(cx - 22, plateY - 20, 44, 20, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ff9bb3';
  ctx.beginPath();
  ctx.roundRect(cx - 22, plateY - 20, 44, 7, [6, 6, 3, 3]);
  ctx.fill();

  ctx.fillStyle = '#fff7ee';
  ctx.beginPath();
  ctx.roundRect(cx - 15, plateY - 35, 30, 16, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#7ec8f2';
  ctx.beginPath();
  ctx.roundRect(cx - 15, plateY - 35, 30, 5.5, [5, 5, 2, 2]);
  ctx.fill();

  ctx.fillStyle = '#ffca4b';
  ctx.font = '900 13px "Nunito", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('20', cx, plateY - 38);

  // Organik titreşen mum alevleri
  for (const offset of [-7, 7]) {
    const mx = cx + offset;
    const my = plateY - 51;
    const flicker = Math.sin(time * 15 + offset) * 1.6 + Math.cos(time * 23 + offset) * 0.8;

    ctx.fillStyle = 'rgba(255, 214, 110, 0.42)';
    ctx.beginPath();
    ctx.arc(mx, my - 2, 11 + flicker * 0.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ff9838';
    ctx.beginPath();
    ctx.ellipse(mx + flicker * 0.35, my - 2, 3.3, 5.8 + flicker * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff8b8';
    ctx.beginPath();
    ctx.ellipse(mx + flicker * 0.15, my - 1, 1.6, 3.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Toplanabilirler: Kalpler, yağmur damlaları ve Hibrit 3 Özel Anı Objesi!
 */
export function drawCollectibles(ctx, collectibles, time, camX = -Infinity, viewW = Infinity) {
  const minVis = camX - 50;
  const maxVis = camX + viewW + 50;
  for (const item of collectibles) {
    if (
      item.collected ||
      item.autoOnSwing ||
      item.autoOnLockComplete ||
      item.autoOnOkeyComplete ||
      item.autoOnBouquet
    ) {
      continue;
    }
    if (item.x < minVis || item.x > maxVis) continue;
    const bob = Math.sin(time * 3.8 + item.x * 0.04) * 5;
    const cx = item.x;
    const cy = item.y + bob;

    ctx.save();
    if (item.type === 'memory') {
      // Parlak altın hale + döngüsel parıltı
      const glowR = 26 + Math.sin(time * 4.5) * 3.5;
      ctx.fillStyle = 'rgba(255, 222, 110, 0.34)';
      ctx.beginPath();
      ctx.arc(cx, cy, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 248, 200, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, 21, 0, Math.PI * 2);
      ctx.stroke();

      // Hibrit sistem: objeler/<assetKey>.png varsa onu çiz, yoksa özenli yedek çizim
      const customImg = getStoryObjectImage(item.assetKey);
      if (customImg) {
        const size = 44;
        ctx.drawImage(customImg, cx - size / 2, cy - size / 2, size, size);
      } else if (item.kind === 'shell') {
        drawSpiralShell(ctx, cx, cy);
      } else if (item.kind === 'stitch') {
        drawStitchKeychain(ctx, cx, cy);
      } else if (item.kind === 'hidirellez') {
        drawWishPaper(ctx, cx, cy);
      } else if (item.kind === 'thermos') {
        drawThermosFallback(ctx, cx, cy, time);
      } else if (item.kind === 'balloon') {
        drawHeartBalloonFallback(ctx, cx, cy);
      } else if (item.kind === 'seal') {
        drawSealFallback(ctx, cx, cy);
      } else if (item.kind === 'manti') {
        drawSinopMantisiFallback(ctx, cx, cy, time);
      } else if (item.kind === 'bracelet') {
        drawMaviBileklikFallback(ctx, cx, cy, time);
      } else if (item.kind === 'blue_flower') {
        drawMaviCicekFallback(ctx, cx, cy, time);
      } else if (item.kind === 'kova_waffle') {
        drawKovaWaffleFallback(ctx, cx, cy, time);
      } else if (item.kind === 'sinop_kano') {
        drawSinopKanoFallback(ctx, cx, cy, time);
      } else if (item.kind === 'sinop_kumpir') {
        drawSinopKumpirFallback(ctx, cx, cy, time);
      } else if (item.kind === 'dj_mikser') {
        drawDjMikserFallback(ctx, cx, cy, time);
      } else if (item.kind === 'ajan_telefon') {
        drawAjanTelefonFallback(ctx, cx, cy, time);
      } else if (item.kind === 'ahsap_salincak') {
        drawAhsapSalincakFallback(ctx, cx, cy, time);
      } else if (item.kind === 'okey_istakasi') {
        drawOkeyIstakasiFallback(ctx, cx, cy, time);
      } else if (item.kind === 'yesil_ani_karti') {
        drawYesilAniKartiFallback(ctx, cx, cy, time);
      } else if (item.kind === 'kasimpati_buketi') {
        drawKasimpatiBuketiFallback(ctx, cx, cy, time);
      } else {
        drawStarShape(ctx, cx, cy, 5, 14, 6.5, '#ffd55a', '#ffffff');
      }

      // Küçük parlayan yıldızcık süsü
      const spA = 0.5 + 0.5 * Math.sin(time * 6 + item.x);
      ctx.fillStyle = `rgba(255, 255, 235, ${spA.toFixed(2)})`;
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✦', cx + 17, cy - 14);
    } else if (item.type === 'drop') {
      drawGlowingDrop(ctx, cx, cy, time);
    } else if (item.type === 'note') {
      drawMusicNote(ctx, cx, cy, item.color || '#c77dff');
    } else if (item.type === 'star_coin') {
      drawStarShape(ctx, cx, cy, 5, 10.5, 5, '#ffd55a', '#ffffff');
    } else {
      drawGlowingHeart(ctx, cx, cy, item.color || '#ff8eb3');
    }
    ctx.restore();
  }
}

function drawGlowingHeart(ctx, cx, cy, color) {
  ctx.fillStyle = 'rgba(255, 195, 224, 0.34)';
  ctx.beginPath();
  ctx.arc(cx, cy, 13.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(cx, cy + 1);
  ctx.fillStyle = color;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, 7.5);
  ctx.bezierCurveTo(-11, 1, -10.5, -8, -4.5, -8);
  ctx.bezierCurveTo(-1.5, -8, 0, -5.5, 0, -4);
  ctx.bezierCurveTo(0, -5.5, 1.5, -8, 4.5, -8);
  ctx.bezierCurveTo(10.5, -8, 11, 1, 0, 7.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawGlowingDrop(ctx, cx, cy, time) {
  const pulse = 1 + Math.sin(time * 5 + cx) * 0.08;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(pulse, pulse);

  ctx.fillStyle = 'rgba(130, 212, 255, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 1, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#7dd3fc';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.bezierCurveTo(7.5, -1, 8, 8, 0, 9.5);
  ctx.bezierCurveTo(-8, 8, -7.5, -1, 0, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(-2.2, 2, 1.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSpiralShell(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#ffe3c2';
  ctx.strokeStyle = '#fff9f0';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 1, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fill();

  ctx.strokeStyle = '#b4653d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 1, 13.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  for (let a = 0; a < Math.PI * 4.4; a += 0.32) {
    const r = a * 0.88;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r + 1;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function drawStitchKeychain(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy + 3);

  ctx.strokeStyle = '#f1f5f9';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -16, 5, 0, Math.PI * 2);
  ctx.stroke();

  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(dir * 10, -6);
    ctx.rotate(dir * 0.45);
    ctx.fillStyle = '#4a90d9';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f49ac1';
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 5.8, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#4a90d9';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#a2d6fa';
  ctx.beginPath();
  ctx.ellipse(-4.3, -1, 3.6, 4.4, -0.2, 0, Math.PI * 2);
  ctx.ellipse(4.3, -1, 3.6, 4.4, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1e2438';
  ctx.beginPath();
  ctx.arc(-4.2, -1, 2.1, 0, Math.PI * 2);
  ctx.arc(4.2, -1, 2.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#243c78';
  ctx.beginPath();
  ctx.ellipse(0, 2.8, 2.8, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWishPaper(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.16);

  ctx.fillStyle = '#fff9e6';
  ctx.strokeStyle = '#d4a359';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-12, -13, 24, 26, 4);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#c4a47c';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-7, -6);
  ctx.lineTo(7, -6);
  ctx.moveTo(-7, 0);
  ctx.lineTo(5, 0);
  ctx.moveTo(-7, 6);
  ctx.lineTo(6, 6);
  ctx.stroke();

  ctx.fillStyle = '#ef476f';
  ctx.fillRect(-12, -2.2, 24, 4.4);
  ctx.beginPath();
  ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Uçan / Zıplayan Kırmızı Domatesler (ezilenler artık çizilmez).
 */
export function drawHazards(ctx, hazards, time, camX = -Infinity, viewW = Infinity) {
  const minVis = camX - 100;
  const maxVis = camX + viewW + 100;
  for (const h of hazards) {
    if (h.defeated && (!h.fadeTimer || h.fadeTimer <= 0)) continue;
    if (h.x + (h.w || 60) < minVis || h.x - 60 > maxVis) continue;

    if (h.type === 'muavin') {
      drawMuavinHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'zorb_roll') {
      const r = h.w / 2;
      drawZorbBall(ctx, h.x + r, h.y + r, r, time, 0, h.rollAngle || 0);
      continue;
    }
    if (h.type === 'kumpirci') {
      drawKumpirciHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'psycho_goose') {
      drawPsychoGooseHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'notif_bell') {
      drawNotifBellHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'summer_bee') {
      drawSummerBeeHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'buoy') {
      drawBuoyHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'sea_rock') {
      drawSeaRockHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'seagull') {
      drawSeagullHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'sunset_bat') {
      drawSunsetBatHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'giant_fly') {
      drawGiantFlyHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'flying_umbrella') {
      drawFlyingUmbrellaHazard(ctx, h, time);
      continue;
    }
    if (h.type === 'phone_walker') {
      drawPhoneWalkerHazard(ctx, h, time);
      continue;
    }

    if (h.defeated) continue;
    ctx.save();
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const tilt = Math.sin(time * 7 + h.startX) * 0.12;

    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    ctx.fillStyle = '#e63946';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, h.w * 0.48, h.h * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.ellipse(-6, -4, 4.5, 2.5, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#38a169';
    ctx.beginPath();
    ctx.moveTo(0, -h.h * 0.44);
    ctx.lineTo(-9, -h.h * 0.34);
    ctx.lineTo(-3, -h.h * 0.24);
    ctx.lineTo(0, -h.h * 0.3);
    ctx.lineTo(3, -h.h * 0.24);
    ctx.lineTo(9, -h.h * 0.34);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#2f855a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -h.h * 0.42);
    ctx.lineTo(1, -h.h * 0.56);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-5.5, 1, 3.6, 0, Math.PI * 2);
    ctx.arc(5.5, 1, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#241a24';
    ctx.beginPath();
    ctx.arc(-5, 1.5, 1.8, 0, Math.PI * 2);
    ctx.arc(5, 1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#4a1218';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-9, -3.5);
    ctx.lineTo(-2.5, -1.2);
    ctx.moveTo(9, -3.5);
    ctx.lineTo(2.5, -1.2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 8.5, 4, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.restore();
  }
}

/**
 * Rüzgarsız, sakin dikey yağmur + zemin/platform yüzeylerinde minik sıçrama (splash) efektleri!
 */
export function drawRain(ctx, viewW, viewH, time, alpha, camX, platforms, slanted = false) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = `rgba(195, 228, 255, ${(alpha * (slanted ? 0.56 : 0.5)).toFixed(2)})`;
  ctx.lineWidth = slanted ? 1.35 : 1.25;
  ctx.lineCap = 'round';

  const count = slanted ? 96 : 70;
  for (let i = 0; i < count; i++) {
    const x = (i * 73.7) % viewW;
    const speed = (slanted ? 360 : 265) + (i % 4) * 48;
    const y = ((i * 97 + time * speed) % (viewH + 36)) - 18;
    const len = (slanted ? 14 : 10) + (i % 3) * 4.5;
    const dx = slanted ? -len * 0.28 : 0;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + len);
    ctx.stroke();
  }

  // Zemin ve platform yüzeylerinde minik yağmur sıçramaları (splash)
  if (platforms && platforms.length > 0) {
    ctx.strokeStyle = `rgba(210, 238, 255, ${(alpha * 0.58).toFixed(2)})`;
    ctx.lineWidth = 1.3;
    for (const p of platforms) {
      if (p.x + p.w < camX - 20 || p.x > camX + viewW + 20) continue;
      const splashes = Math.max(1, Math.min(5, Math.floor(p.w / 95)));
      for (let s = 0; s < splashes; s++) {
        const cycle = (time * 2.4 + s * 0.73 + p.x * 0.01) % 1;
        if (cycle > 0.35) continue;
        const t = cycle / 0.35;
        const sx = p.x + ((s + 0.5) / splashes) * p.w + Math.sin(p.x + s * 13) * 18 - camX;
        const sy = p.y;
        const r = 2 + t * 5.5;
        ctx.globalAlpha = (1 - t) * alpha * 0.7;
        ctx.beginPath();
        ctx.ellipse(sx, sy, r, r * 0.38, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

/**
 * Adil genişlikte, gerçek mum alevi gibi organik titreşen elektrik kesintisi halesi.
 * Baktığı yöne hafif ileri kaydırılarak önündeki boşlukları ve domatesleri rahatça gösterir.
 */
export function drawCandlelightOverlay(ctx, viewW, viewH, lightX, lightY, facing, time, darkness) {
  if (darkness <= 0.02) return;

  ctx.save();
  // Çok frekanslı organik mum alevi titremesi
  const flickerR = Math.sin(time * 9.2) * 7 + Math.sin(time * 17.8) * 3.5 + Math.cos(time * 27.1) * 1.8;
  const flickerX = Math.sin(time * 13.5) * 2.2 + facing * 28;
  const flickerY = Math.cos(time * 11.4) * 2.0 - 8;

  const cx = lightX + flickerX;
  const cy = lightY + flickerY;
  const innerR = 96 + flickerR * 0.5;
  const outerR = 330 + flickerR; // Önündeki boşlukları & domatesleri adilce gösteren geniş hale

  const grad = ctx.createRadialGradient(cx, cy, innerR * 0.35, cx, cy, outerR);
  grad.addColorStop(0, `rgba(255, 212, 128, ${(darkness * 0.14).toFixed(3)})`);
  grad.addColorStop(0.45, `rgba(255, 186, 98, ${(darkness * 0.07).toFixed(3)})`);
  grad.addColorStop(0.75, `rgba(10, 14, 28, ${(darkness * 0.52).toFixed(3)})`);
  grad.addColorStop(1, `rgba(6, 9, 20, ${(darkness * 0.86).toFixed(3)})`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, viewW, viewH);

  // Sıcak mum ışığı çekirdeği
  const warmPulse = 0.2 + 0.06 * Math.sin(time * 16.5);
  const warm = ctx.createRadialGradient(lightX, lightY - 6, 8, lightX, lightY - 6, 155 + flickerR * 0.4);
  warm.addColorStop(0, `rgba(255, 220, 134, ${(darkness * warmPulse).toFixed(3)})`);
  warm.addColorStop(1, 'rgba(255, 190, 95, 0)');
  ctx.fillStyle = warm;
  ctx.fillRect(lightX - 170, lightY - 170, 340, 340);
  ctx.restore();
}

export function drawParticles(ctx, particles) {
  for (const pt of particles) {
    ctx.save();
    const alpha = Math.max(0, Math.min(1, pt.life / pt.maxLife));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pt.color;
    if (pt.balloon) {
      drawMiniHeartBalloon(ctx, pt.x, pt.y, pt.size || 12, alpha);
    } else if (pt.sparkle) {
      // İmza yüksek zıplama yıldız parıltısı (✦)
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0);
      const r = (pt.size || 6) * (0.65 + alpha * 0.45);
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.28, -r * 0.28);
      ctx.lineTo(r, 0);
      ctx.lineTo(r * 0.28, r * 0.28);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.28, r * 0.28);
      ctx.lineTo(-r, 0);
      ctx.lineTo(-r * 0.28, -r * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.leaf) {
      // Bahar / kampüs zemininden fırlayan minik yaprak pıtırı
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0);
      const s = pt.size || 3.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 1.45, s * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (pt.heart) {
      // Mackbear sonrası beraber yürürken uçuşan minik pembe kalp
      ctx.translate(pt.x, pt.y);
      const s = (pt.size || 6) * 0.55;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 1.35, 0, -s * 1.25, -s, -s * 0.55, -s);
      ctx.bezierCurveTo(-s * 0.15, -s, 0, -s * 0.6, 0, -s * 0.42);
      ctx.bezierCurveTo(0, -s * 0.6, s * 0.15, -s, s * 0.55, -s);
      ctx.bezierCurveTo(s * 1.25, -s, s * 1.35, 0, 0, s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (pt.emoji) {
      ctx.font = `${pt.size || 20}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pt.emoji, pt.x, pt.y);
    } else if (pt.confetti) {
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot || 0);
      ctx.fillRect(-pt.size, -pt.size * 0.55, pt.size * 2, pt.size * 1.1);
    } else {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawMiniVectorBat(ctx, cx, cy, scale = 1) {
  // Her tarayıcı ve telefonda %100 gerçek yarasa görünen özel vektör yarasa ikonu (bozuk/yanlış emoji riski sıfır!)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#3b2454';
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  // Sol kanat
  ctx.moveTo(-2, -1);
  ctx.quadraticCurveTo(-7, -6.5, -10.5, -1.5);
  ctx.quadraticCurveTo(-7.5, 1.5, -5.5, 3.2);
  ctx.quadraticCurveTo(-3.5, 1.2, -2, 2.5);
  // Sağ kanat
  ctx.lineTo(2, 2.5);
  ctx.quadraticCurveTo(3.5, 1.2, 5.5, 3.2);
  ctx.quadraticCurveTo(7.5, 1.5, 10.5, -1.5);
  ctx.quadraticCurveTo(7, -6.5, 2, -1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gövde & minik kulaklar
  ctx.fillStyle = '#4c2c6e';
  ctx.beginPath();
  ctx.ellipse(0, 0.5, 3.4, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-2.5, -1.8);
  ctx.lineTo(-3.2, -4.8);
  ctx.lineTo(-0.8, -2.4);
  ctx.moveTo(2.5, -1.8);
  ctx.lineTo(3.2, -4.8);
  ctx.lineTo(0.8, -2.4);
  ctx.fill();

  // Minik parlayan sarı gözler
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(-1.2, -0.2, 0.85, 0, Math.PI * 2);
  ctx.arc(1.2, -0.2, 0.85, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawFloatingTexts(ctx, texts) {
  if (!texts || texts.length === 0) return;
  for (const ft of texts) {
    ctx.save();
    const alpha = Math.max(0, Math.min(1, ft.life / ft.maxLife));
    ctx.globalAlpha = alpha;
    ctx.font = `900 ${ft.size || 16}px "Nunito", "Segoe UI", "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(24, 24, 42, 0.85)';

    const rawText = String(ft.text || '');
    const hasBat = rawText.includes('🦇');
    if (hasBat) {
      const cleanText = rawText.replace(/\s*🦇/g, '');
      const tw = ctx.measureText(cleanText).width;
      const startX = ft.x - 10;
      ctx.strokeText(cleanText, startX, ft.y);
      ctx.fillStyle = ft.color || '#ffe066';
      ctx.fillText(cleanText, startX, ft.y);
      drawMiniVectorBat(ctx, startX + tw / 2 + 13, ft.y, 0.95);
    } else {
      ctx.strokeText(rawText, ft.x, ft.y);
      ctx.fillStyle = ft.color || '#ffe066';
      ctx.fillText(rawText, ft.x, ft.y);
    }
    ctx.restore();
  }
}

export function drawSpeechBubble(ctx, bubble, anchorX, anchorY, camX, viewW, theme = 'default', minTopY = 58) {
  if (!bubble || bubble.timer <= 0) return;

  ctx.save();
  const alpha = Math.min(1, bubble.timer * 3, (bubble.duration - bubble.timer) * 6 + 0.2);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  ctx.font = '800 13.5px "Nunito", "Segoe UI", "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
  const rawText = String(bubble.text || '');
  const hasBat = rawText.includes('🦇');
  const displayText = hasBat ? rawText.replace(/\s*🦇/g, '') : rawText;

  const paddingX = 13;
  const textW = ctx.measureText(displayText).width + (hasBat ? 24 : 0);
  const boxW = Math.max(70, textW + paddingX * 2);
  const boxH = 32;

  let bx = anchorX - boxW / 2;
  const minBx = camX + 12;
  const maxBx = camX + viewW - boxW - 12;
  bx = Math.max(minBx, Math.min(maxBx, bx));
  const by = Math.max(minTopY, anchorY - boxH - 16);

  const isZelda = theme === 'zelda';
  const fillCol = isZelda ? 'rgba(255, 240, 247, 0.97)' : 'rgba(255, 253, 249, 0.97)';
  const strokeCol = isZelda ? '#ff7aa8' : '#5fb4f2';

  ctx.fillStyle = fillCol;
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(bx, by, boxW, boxH, 15);
  ctx.fill();
  ctx.stroke();

  const tailX = Math.max(bx + 14, Math.min(bx + boxW - 14, anchorX));
  ctx.fillStyle = fillCol;
  ctx.beginPath();
  ctx.moveTo(tailX - 5.5, by + boxH - 1);
  ctx.lineTo(tailX + 5.5, by + boxH - 1);
  ctx.lineTo(tailX, by + boxH + 7);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(tailX - 5.5, by + boxH);
  ctx.lineTo(tailX, by + boxH + 7);
  ctx.lineTo(tailX + 5.5, by + boxH);
  ctx.stroke();

  ctx.fillStyle = isZelda ? '#4a2338' : '#2b2d47';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (hasBat) {
    const cleanW = ctx.measureText(displayText).width;
    const textCenterX = bx + boxW / 2 - 11;
    ctx.fillText(displayText, textCenterX, by + boxH / 2 + 0.5);
    drawMiniVectorBat(ctx, textCenterX + cleanW / 2 + 13, by + boxH / 2 + 0.5, 0.92);
  } else {
    ctx.fillText(displayText, bx + boxW / 2, by + boxH / 2 + 0.5);
  }

  ctx.restore();
}

export function drawStarShape(ctx, cx, cy, spikes, outerR, innerR, fill, stroke) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
