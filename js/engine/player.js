import { shirt, arm, sneaker as drawShoe, tinySeal } from './wardrobe.js';
import { PHYSICS, moveAndCollide } from './physics.js';
import { CHARACTER_META, drawCharacterHead } from '../assets.js';
import { drawCoastalBikeFrame, drawKayakHull } from './renderer_level4.js';

/**
 * Zelda'nın gerçek hayatta hiç çıkarmadığı imza altın deniz yıldızı kolyesi!
 * Referans fotoğrafa sadık:
 * - Boyundan hafif V şeklinde inen çok ince sıcak altın zincir
 * - Ucunda küçük yuvarlak altın halka (jump ring)
 * - Halkanın ucunda keskin geometrik olmayan, 5 ince organik kıvrımlı & zarifçe sivrilen
 *   kollu şampanya-altın deniz yıldızı + ince dokulu parlama çizgisi + ara sıra altın ışıltı.
 * Açılış ekranı, harita, ara sahneler, yoldaş modu ve tüm bölümlerde her zaman görünür kalır.
 */
export function drawGoldStarfishNecklace(ctx, cx, neckY, time = 0, scale = 1, swing = 0) {
  ctx.save();
  ctx.translate(cx, neckY);
  ctx.scale(scale, scale);

  const clampedSwing = Math.max(-2.4, Math.min(2.4, swing));
  const gentleBreath = Math.sin(time * 2.5) * 0.25;
  const ringX = clampedSwing * 1.15 + gentleBreath;
  const ringY = 7.6;

  // 1. Çok ince V şeklinde altın zincir (sol & sağ yakadan küçük halkaya)
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(176, 126, 36, 0.72)';
  ctx.lineWidth = 1.12;
  ctx.beginPath();
  ctx.moveTo(-6.2, -1.2);
  ctx.quadraticCurveTo(-3.2 + ringX * 0.35, 3.6, ringX - 0.55, ringY - 1.3);
  ctx.moveTo(6.2, -1.2);
  ctx.quadraticCurveTo(3.2 + ringX * 0.35, 3.6, ringX + 0.55, ringY - 1.3);
  ctx.stroke();

  ctx.strokeStyle = '#f5d276';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.moveTo(-6.2, -1.2);
  ctx.quadraticCurveTo(-3.2 + ringX * 0.35, 3.6, ringX - 0.55, ringY - 1.3);
  ctx.moveTo(6.2, -1.2);
  ctx.quadraticCurveTo(3.2 + ringX * 0.35, 3.6, ringX + 0.55, ringY - 1.3);
  ctx.stroke();

  // İnce zincir halka parıltıları
  ctx.fillStyle = 'rgba(255, 249, 218, 0.85)';
  for (const t of [0.3, 0.62]) {
    const lx = -6.2 * (1 - t) + (ringX - 0.5) * t;
    const rx = 6.2 * (1 - t) + (ringX + 0.5) * t;
    const ly = -1.2 * (1 - t) + (ringY - 1.3) * t + 0.4;
    ctx.beginPath();
    ctx.arc(lx, ly, 0.45, 0, Math.PI * 2);
    ctx.arc(rx, ly, 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Küçük yuvarlak altın halka (jump ring)
  ctx.strokeStyle = '#b48024';
  ctx.lineWidth = 1.18;
  ctx.beginPath();
  ctx.arc(ringX, ringY, 1.48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fae194';
  ctx.lineWidth = 0.85;
  ctx.beginPath();
  ctx.arc(ringX, ringY, 1.48, 0, Math.PI * 2);
  ctx.stroke();

  // 3. Organik, ince, zarifçe kıvrılan 5 kollu gerçek altın deniz yıldızı
  const starPivotY = ringY + 1.55;
  const starRot = clampedSwing * 0.14 + Math.sin(time * 2.7) * 0.045;

  ctx.save();
  ctx.translate(ringX, starPivotY);
  ctx.rotate(starRot);
  // Deniz yıldızının gövde merkezi halkanın biraz altında
  ctx.translate(0, 4.9);

  // Çok hafif sıcak altın ışıltı halesi (abartısız, zarif takı parıltısı)
  const glintCycle = (time * 0.42) % 1;
  const glintAlpha = glintCycle < 0.18 ? Math.sin((glintCycle / 0.18) * Math.PI) : 0;
  if (glintAlpha > 0.03) {
    ctx.fillStyle = `rgba(255, 232, 152, ${(0.28 * glintAlpha).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(0, 0, 7.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Referans fotoğraftaki 5 ince organik kıvrımlı kol (kontrol noktası + sivrilen uç)
  const arms = [
    { cx: 0.75, cy: -2.4, tx: 0.15, ty: -5.2 },   // Üst kol (halkaya zarifçe uzanan)
    { cx: -2.8, cy: -2.15, tx: -5.6, ty: -1.45 }, // Sol üst kol (hafif aşağı kıvrılan)
    { cx: 2.9, cy: -0.45, tx: 5.5, ty: -1.55 },   // Sağ üst kol (zarifçe yukarı kalkan)
    { cx: -2.45, cy: 1.9, tx: -3.55, ty: 4.95 },  // Sol alt kol
    { cx: 1.1, cy: 2.65, tx: 3.7, ty: 4.85 },    // Sağ alt kol
  ];

  // Alt katman: sıcak bronz-altın derinlik gölgesi (beyaz tişört üstünde net okunurluk)
  ctx.save();
  ctx.translate(0.25, 0.35);
  drawOrganicStarfishBody(ctx, arms, '#9f6e1c', 1.16);
  ctx.restore();

  // Ana katman: sıcak şampanya-altın gövde gradyanı
  const goldGrad = ctx.createLinearGradient(-5, -5, 5, 5);
  goldGrad.addColorStop(0, '#fff1b5');
  goldGrad.addColorStop(0.42, '#f2c862');
  goldGrad.addColorStop(0.8, '#d9a136');
  goldGrad.addColorStop(1, '#f4d275');
  drawOrganicStarfishBody(ctx, arms, goldGrad, 1.0);

  // Üst katman: gerçek kolyedeki ince boncuklu/dokulu sırt parıltısı
  ctx.strokeStyle = 'rgba(255, 250, 224, 0.85)';
  ctx.lineWidth = 0.65;
  ctx.setLineDash([0.75, 0.95]);
  for (const arm of arms) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(arm.cx * 0.92, arm.cy * 0.92, arm.tx * 0.88, arm.ty * 0.88);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Merkez küçük altın sırt noktası
  ctx.fillStyle = '#fff9df';
  ctx.beginPath();
  ctx.arc(-0.2, -0.2, 0.72, 0, Math.PI * 2);
  ctx.fill();

  // Ara sıra zarif 4 uçlu altın parıltı (✦)
  if (glintAlpha > 0.08) {
    const gx = 2.6;
    const gy = -2.2;
    const gr = 2.5 * glintAlpha;
    ctx.fillStyle = `rgba(255, 252, 230, ${(0.92 * glintAlpha).toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gr);
    ctx.lineTo(gx + gr * 0.28, gy - gr * 0.28);
    ctx.lineTo(gx + gr, gy);
    ctx.lineTo(gx + gr * 0.28, gy + gr * 0.28);
    ctx.lineTo(gx, gy + gr);
    ctx.lineTo(gx - gr * 0.28, gy + gr * 0.28);
    ctx.lineTo(gx - gr, gy);
    ctx.lineTo(gx - gr * 0.28, gy - gr * 0.28);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
  ctx.restore();
}

/**
 * Her bir kolu organik olarak incelen (tapered) kıvrımlı Bézier poligonuyla çizer.
 */
function drawOrganicStarfishBody(ctx, arms, fillStyle, widthMult = 1) {
  ctx.fillStyle = fillStyle;
  // Yumuşak organik orta gövde
  ctx.beginPath();
  ctx.arc(0, 0, 1.4 * widthMult, 0, Math.PI * 2);
  ctx.fill();

  const steps = 6;
  for (const arm of arms) {
    const leftPts = [];
    const rightPts = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      // Kuadratik Bézier noktası
      const px = 2 * omt * t * arm.cx + t * t * arm.tx;
      const py = 2 * omt * t * arm.cy + t * t * arm.ty;
      // Teğet vektörü
      const dtx = 2 * omt * arm.cx + 2 * t * (arm.tx - arm.cx);
      const dty = 2 * omt * arm.cy + 2 * t * (arm.ty - arm.cy);
      const len = Math.hypot(dtx, dty) || 1;
      const nx = -dty / len;
      const ny = dtx / len;

      // Kökte dolgun (~1.42px), uca doğru zarifçe incelen (~0.26px) organik kalınlık
      const halfW = (1.02 * Math.pow(1 - t, 0.92) + 0.19) * widthMult;
      leftPts.push([px + nx * halfW, py + ny * halfW]);
      rightPts.push([px - nx * halfW, py - ny * halfW]);
    }

    ctx.beginPath();
    ctx.moveTo(leftPts[0][0], leftPts[0][1]);
    for (let i = 1; i <= steps; i++) {
      ctx.lineTo(leftPts[i][0], leftPts[i][1]);
    }
    // Yuvarlatılmış zarif kol ucu
    ctx.quadraticCurveTo(
      arm.tx * 1.04,
      arm.ty * 1.04,
      rightPts[steps][0],
      rightPts[steps][1]
    );
    for (let i = steps - 1; i >= 0; i--) {
      ctx.lineTo(rightPts[i][0], rightPts[i][1]);
    }
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Hem oynanabilir karakter hem de ara sahne/final/açılış NPC'leri için
 * yeni şeffaf kafa sticker'lı, dizden kırılan bacaklı, hareketli kıyafetli ve
 * canlı "game juice" animasyonlu chibi karakter çizimi!
 */
export function drawCharacterSprite(
  ctx,
  {
    charId = 'zelda',
    expression = 'normal',
    footX,
    footY,
    facing = 1,
    time = 0,
    onGround = true,
    isMoving = false,
    walkCycle = 0,
    squashX = 1,
    squashY = 1,
    lean = 0,
    waving = false,
    showHeart = false,
    vx = 0,
    vy = 0,
    isSkidding = false,
    idleTime = 0,
    headTilt = 0,
    headOffsetX = 0,
    headBounceY = 0,
    hurtShake = 0,
    clothFlow = 0,
    pendantSwing = 0,
    emotionCue = null,
    accessory = null,
    sneaking = false,
    removingGlasses = 0,
    rolledCuffs = false,
    shoeColorOverride = null,
    campusBag = false, seatedAtTable = false, outfit = null, dj = false, repel = false, vehicle = null, rim = outfit ? '#ffdc9b' : '#fff5dfb0',
  }
) {
  const meta = CHARACTER_META[charId] || CHARACTER_META.zelda;
  const f = facing >= 0 ? 1 : -1;

  // Özel bekleme (idle) modu: 3.3 saniye hareketsiz kalınca canlanır!
  const canSpecialIdle = !repel && !sneaking && !vehicle && onGround && !isMoving && !waving && !isSkidding && idleTime >= 3.2;
  const idlePhaseTime = canSpecialIdle ? (idleTime - 3.2) % 7.2 : 0;
  const alternate = Math.floor((idleTime-3.2)/7.2)%2===1;
  const sealIdle = charId==='enes' && alternate && canSpecialIdle && idlePhaseTime<4.6;
  const phoneIdle = canSpecialIdle && idlePhaseTime<4.6 &&
    (charId==='enes' ? !alternate : alternate);
  const zeldaWaveIdle = charId==='zelda' && !alternate && canSpecialIdle && idlePhaseTime<2.9;
  const zeldaNecklaceIdle = charId==='zelda' && !alternate && canSpecialIdle &&
    idlePhaseTime>=3.3 && idlePhaseTime<6.4;

  // İdle gülümsemesi (şaşkın değilse)
  let effectiveExpr = expression;
  if (effectiveExpr === 'normal' && (sealIdle || phoneIdle || zeldaWaveIdle || zeldaNecklaceIdle)) {
    effectiveExpr = 'mutlu';
  }

  const swing = isMoving ? Math.sin(walkCycle) : 0;

  const breath = Math.sin(time * 2.9);
  const idleSway = !isMoving && onGround ? Math.sin(time * 1.9) * 0.018 : 0;
  const bob = vehicle ? 0 : isMoving
    ? Math.abs(Math.cos(walkCycle)) * 2.1
    : onGround
      ? breath * 1.5
      : 0;
  const breathScaleY = isMoving ? 1 : 1 + breath * 0.017;
  const breathScaleX = isMoving ? 1 : 1 - breath * 0.011;

  // Kumaş akışı (bağcıklar & ceket etek uçları) — hem hızdan hem hafif rüzgardan beslenir
  const autoFlow = isMoving ? -f * 0.65 : Math.sin(time * 2.4) * 0.08;
  const flow = clothFlow !== 0 ? clothFlow : autoFlow;
  const airFlutter = !onGround ? Math.max(-1, Math.min(1, vy / 380)) : 0;

  const sneakCrouchY = sneaking && onGround ? 0.92 : 1;
  const sneakCrouchX = sneaking && onGround ? 1.05 : 1;
  const sneakLean = sneaking && onGround ? f * 0.14 : 0;

  ctx.save();
  ctx.translate(footX, footY);
  ctx.rotate(lean + idleSway + sneakLean);
  ctx.scale(squashX * breathScaleX * sneakCrouchX, squashY * breathScaleY * sneakCrouchY);

  // 1. Ayak altı yumuşak gölge
  if (onGround && !vehicle) {
    ctx.fillStyle = 'rgba(15, 22, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, isSkidding ? 21 : 19, 5.0, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Dizden Kırılan Doğal Bacaklar & Spor Ayakkabılar
  const zelda = charId === 'zelda';
  const extra = vehicle ? 0 : zelda ? 1 : 10;
  const hipY = -21 - bob - extra*.6;
  const pantsColor = outfit==='fest' && !zelda ? '#496d99' : meta.bottomColor;
  const pantsHighlight = charId === 'zelda' ? 'rgba(130, 178, 240, 0.22)' : 'rgba(255, 255, 255, 0.14)';

  let leftHipX = -5.5;
  let rightHipX = 5.5;
  let leftKneeX, leftKneeY, leftFootX, leftFootY, leftShoeRot = 0;
  let rightKneeX, rightKneeY, rightFootX, rightFootY, rightShoeRot = 0;

  if (!onGround) {
    if (vy < -35) {
      // Enerjik zıplama pozu: öndeki diz çekili, arkadaki bacak hafif uzanmış!
      if (f > 0) {
        leftKneeX = -7; leftKneeY = -12 - bob * 0.4; leftFootX = -10; leftFootY = -3; leftShoeRot = 0.22;
        rightKneeX = 11.5; rightKneeY = -15 - bob * 0.4; rightFootX = 8.5; rightFootY = -8.5; rightShoeRot = -0.25;
      } else {
        leftKneeX = -11.5; leftKneeY = -15 - bob * 0.4; leftFootX = -8.5; leftFootY = -8.5; leftShoeRot = 0.25;
        rightKneeX = 7; rightKneeY = -12 - bob * 0.4; rightFootX = 10; rightFootY = -3; rightShoeRot = -0.22;
      }
    } else {
      // Düşüş dengesi: bacaklar hafif açık ve esnek
      leftKneeX = -8.5; leftKneeY = -12; leftFootX = -9.5; leftFootY = -4; leftShoeRot = -0.14;
      rightKneeX = 8.5; rightKneeY = -12; rightFootX = 9.5; rightFootY = -4; rightShoeRot = 0.14;
    }
  } else if (isSkidding) {
    // Ani fren pozu: öndeki bacak ileri dayanır, arkadaki dengeler
    const brakeDir = vx !== 0 ? Math.sign(vx) : f;
    leftKneeX = -5 + brakeDir * 3; leftKneeY = -12 - bob; leftFootX = -7 + brakeDir * 6.5; leftFootY = -3; leftShoeRot = -brakeDir * 0.24;
    rightKneeX = 5 + brakeDir * 4; rightKneeY = -12 - bob; rightFootX = 7 + brakeDir * 8.5; rightFootY = -3; rightShoeRot = -brakeDir * 0.28;
  } else if (isMoving && sneaking) {
    // Parmak ucunda gizlice (sneak) yürüme adımı!
    const lPhase = walkCycle * 0.85;
    const rPhase = walkCycle * 0.85 + Math.PI;
    const lSwing = Math.sin(lPhase);
    const rSwing = Math.sin(rPhase);
    const lLift = Math.max(0, Math.cos(lPhase)) * 7.2;
    const rLift = Math.max(0, Math.cos(rPhase)) * 7.2;

    leftFootX = -4.5 + lSwing * 5.8;
    leftFootY = -4 - lLift;
    leftKneeX = -4 + lSwing * 3 + f * 5.4;
    leftKneeY = -13 - lLift * 0.45;
    leftShoeRot = f * 0.22;

    rightFootX = 4.5 + rSwing * 5.8;
    rightFootY = -4 - rLift;
    rightKneeX = 4 + rSwing * 3 + f * 5.4;
    rightKneeY = -13 - rLift * 0.45;
    rightShoeRot = f * 0.22;
  } else if (isMoving) {
    // Dizden kırılan akıcı koşu adımı
    const lPhase = walkCycle;
    const rPhase = walkCycle + Math.PI;
    const lSwing = Math.sin(lPhase);
    const rSwing = Math.sin(rPhase);
    const lLift = Math.max(0, Math.cos(lPhase)) * 5.8;
    const rLift = Math.max(0, Math.cos(rPhase)) * 5.8;

    leftFootX = -7 + f*lSwing * 4.2;
    leftFootY = -3 - lLift;
    leftKneeX = -5.5 + f*lSwing * 3.5 + f * (2.6 + lLift * 0.35);
    leftKneeY = -12 - bob * 0.6 - lLift * 0.48;
    leftShoeRot = -lSwing * 0.16;

    rightFootX = 7 + f*rSwing * 4.2;
    rightFootY = -3 - rLift;
    rightKneeX = 5.5 + f*rSwing * 3.5 + f * (2.6 + rLift * 0.35);
    rightKneeY = -12 - bob * 0.6 - rLift * 0.48;
    rightShoeRot = -rSwing * 0.16;
  } else {
    // Rahat duruş
    leftKneeX = -6; leftKneeY = -12 - bob * 0.5; leftFootX = -6.5; leftFootY = -3;
    rightKneeX = 6; rightKneeY = -12 - bob * 0.5; rightFootX = 6.5; rightFootY = -3;
  }

  leftKneeY -= extra*.32;
  rightKneeY -= extra*.32;
  if(vehicle==='bike') {
    const dx=f*6.8*Math.cos(walkCycle), dy=6.8*Math.sin(walkCycle);
    leftFootX=-3*f-dx; rightFootX=-3*f+dx;
    leftFootY=-5-dy; rightFootY=-5+dy;
    leftKneeX=3*f-dx*.5; rightKneeX=6*f+dx*.5;
    leftKneeY=-15-dy*.6; rightKneeY=-15+dy*.6;
    leftShoeRot=rightShoeRot=0;
  }
  // Arka bacak önce, ön bacak sonra çizilir (temiz derinlik!)
  const activeShoeColor = shoeColorOverride || meta.shoeColor;
  const winterBoot=outfit==='december'&&zelda;
  const boot=(kx,ky,x,y,angle)=>{
    ctx.save();ctx.lineCap='round';ctx.strokeStyle='#171522';ctx.lineWidth=10;
    ctx.beginPath();ctx.moveTo(kx,ky-1);ctx.lineTo(x,y-2);ctx.stroke();
    ctx.strokeStyle='#635663';ctx.lineWidth=1.4;ctx.stroke();
    drawShoe(ctx,x+f*2,y,'#201d28','#100f17',angle,f);ctx.restore();
  };
  const drawLeftLeg = () => {
    drawArticulatedLeg(ctx, leftHipX, hipY, leftKneeX, leftKneeY, leftFootX, leftFootY - 1.5, pantsColor, pantsHighlight, zelda ? 8.5 : 9.6);
    if (rolledCuffs) {
      ctx.fillStyle = "#53688b";
      ctx.fillRect(leftFootX - 4.5, leftFootY - 7, 9, 4);
    }
    if(winterBoot)return boot(leftKneeX,leftKneeY,leftFootX,leftFootY,leftShoeRot);
    drawShoe(ctx, leftFootX + f * 1.8, leftFootY, activeShoeColor, meta.shoeSole, leftShoeRot, f);
  };
  const drawRightLeg = () => {
    drawArticulatedLeg(ctx, rightHipX, hipY, rightKneeX, rightKneeY, rightFootX, rightFootY - 1.5, pantsColor, pantsHighlight, zelda ? 8.5 : 9.6);
    if (rolledCuffs) {
      ctx.fillStyle = "#53688b";
      ctx.fillRect(rightFootX - 4.5, rightFootY - 7, 9, 4);
    }
    if(winterBoot)return boot(rightKneeX,rightKneeY,rightFootX,rightFootY,rightShoeRot);
    drawShoe(ctx, rightFootX + f * 1.8, rightFootY, activeShoeColor, meta.shoeSole, rightShoeRot, f);
  };

  if (vehicle === 'kayak') {
    // Hull covers the seated legs.
  } else if (f > 0) {
    drawLeftLeg();
    drawRightLeg();
  } else {
    drawRightLeg();
    drawLeftLeg();
  }

  // 3. Gövde, Kıyafetler ve Kollar (Bacaklara zıt ritimde salınan kollar!)
  const torsoTopY = -44.5 - bob - extra;
  ctx.save();
  ctx.translate(0,torsoTopY);
  ctx.scale(1,1+extra*.4/26);
  if(campusBag){
    ctx.save();ctx.scale(f,1);ctx.translate(-14,3);ctx.rotate(flow*.21+Math.sin(walkCycle)*.09);
    const pocket=(x,y,w,h,r,color)=>{
      ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();
    };
    pocket(-11,0,18,24,6,'#64303b');
    pocket(-10,1,16,20,5,'#c56038');
    pocket(-11,10,14,11,3,'#e69254');
    pocket(-10,11,12,2,1,'#743943');
    pocket(-8,12,2,4,1,'#ffda81');
    ctx.restore();
  }
  const cloth = shirt(ctx,0,charId,outfit,flow,airFlutter,time,isMoving,rim);
  ctx.restore();
  if(campusBag){
    ctx.save();ctx.translate(0,torsoTopY);ctx.scale(f,1);
    ctx.lineCap='round';ctx.strokeStyle='#783938';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(-13,2);ctx.quadraticCurveTo(-7,7,-12,17);ctx.stroke();
    ctx.lineWidth=1;ctx.strokeStyle='#f4ac63';ctx.stroke();ctx.restore();
  }
  if(accessory==='winter')drawWinterScarf(ctx,0,torsoTopY+2.5,flow,
    zelda?'#e66c8a':'#355078',zelda?'#ffd5e0':'#93c5fd');
  const wave = waving || zeldaWaveIdle;
  const armAt = (x,y,u,v)=>arm(ctx,x,y,u,v,cloth.sleeve,cloth.edge,meta.skin,cloth.tee);
  if(seatedAtTable){
    for(const d of [-1,1])armAt(d*13,torsoTopY+6,d*14,torsoTopY+24);
  } else if(vehicle==='bike') {
    for(const d of [-1,1]) armAt(d*12,torsoTopY+6,10*f+d*2,-30);
  } else if(vehicle==='kayak') {
    const a = Math.atan2(10,26)+(Math.abs(vx)>14 ? Math.sin(time*7.2)*.48 : 0);
    for(const d of [-1,1]) armAt(d*f*12,torsoTopY+6,
      f*1.24*(2+d*12*Math.cos(a)),-14+1.12*(-20+d*12*Math.sin(a)));
  } else if(repel) {
    for(const d of [-1,1])armAt(d*12,torsoTopY+6,d*23,torsoTopY+3);
  } else if(sealIdle) {
    for(const d of [-1,1])armAt(d*13,torsoTopY+6,d*6,torsoTopY+18);
    tinySeal(ctx,0,torsoTopY+14,time);
  } else {
    drawCharacterArms(ctx,{torsoTopY,f,time,onGround,isMoving,isSkidding,vy,
      armOpposite:onGround?-swing*.8:0,waving:wave,zeldaNecklaceIdle,phoneIdle,
      sleeveColor:cloth.sleeve,cuffColor:cloth.edge,skinColor:meta.skin,tee:cloth.tee});
  }
  if(zelda) {
    const sway=pendantSwing || (isMoving ? -f*.8+swing*.45 : Math.sin(time*2.1)*.15);
    const lift=zeldaNecklaceIdle ? Math.sin((idlePhaseTime-3.3)*Math.PI/3.1) : 0;
    drawGoldStarfishNecklace(ctx,0,torsoTopY+2.6,time,1-lift*.12,sway+lift*1.7);
  }

  // 4. Boyun / Omuz Bağlantısı (sticker kafa ile tek parça uyumu)
  ctx.fillStyle = meta.skin;
  ctx.beginPath();
  ctx.roundRect(-4.6, torsoTopY - 4.5, 9.2, 6.8, 3);
  ctx.fill();
  ctx.fillStyle = 'rgba(85, 52, 42, 0.16)';
  ctx.beginPath();
  ctx.ellipse(0, torsoTopY - 1.4, 4.4, 1.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // 5. Hareketli Şeffaf Sticker Kafa (Koşarken öne eğilir, zıplarken yukarı bakar, hasarda sarsılır!)
  const idlePhoneTilt = phoneIdle ? f * 0.1 : 0;
  const idleNecklaceTilt = zeldaNecklaceIdle ? 0.06 : 0;
  const idleWaveTilt = zeldaWaveIdle ? Math.sin(time * 5.2) * 0.065 : 0;
  const totalHeadTilt = headTilt + idlePhoneTilt + idleNecklaceTilt + idleWaveTilt + hurtShake * 0.018;
  const headX = headOffsetX + hurtShake;
  const headY = torsoTopY - 22.5 + headBounceY;
  const headRadius = 26;

  drawCharacterHead(ctx, charId, effectiveExpr, headX, headY, headRadius, f, {
    showDecor: true,
    mirrorWithFacing: false,
    headTilt: totalHeadTilt,
    emotionCue,
    accessory,
    removingGlasses,
    showSparkle: emotionCue === 'sparkle' || zeldaWaveIdle || phoneIdle,
  });

  if(outfit==='december'&&zelda){
    ctx.save();ctx.translate(0,torsoTopY);
    // The knitted tail sits above the sleeve, clear of the pendant.
    const wave=2*Math.sin(time*3)+flow*2;
    ctx.rotate(.08);
    for(let i=0;i<4;i++){
      const u=-15+wave*i/4;
      ctx.fillStyle=['#9e2145','#fff2de','#b4abb0','#a71f43'][i];
      ctx.fillRect(u,3+5*i,7,5.5);
      ctx.fillStyle='#ffffff49';ctx.fillRect(u+1,3+5*i,1,5);
    }
    ctx.restore();
  }
  if(dj) {
    ctx.strokeStyle='#0a1429';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(0,torsoTopY,11,0,Math.PI);ctx.stroke();
    for(const d of [-1,1]){
      ctx.fillStyle='#211836';ctx.beginPath();ctx.roundRect(d*12-4,torsoTopY,8,11,3);ctx.fill();
      ctx.fillStyle='#ee85ed';ctx.fillRect(d*12-2,torsoTopY+3,4,5);
    }
  }
  if (!onGround && vy < -35 && !vehicle) {
    armAt(f*13,torsoTopY+6,f*24,torsoTopY-5);
  }
  if(wave) {
    const phase=Math.sin(time*9);
    armAt(f*13,torsoTopY+6,f*(29+phase*3),torsoTopY-8+phase*2);
  }
  // 6. Tepede süzülen minik kalp (final sahnesi / yaklaşma anı)
  if (showHeart) {
    const heartY = headY - headRadius - 18 - Math.sin(time * 4.5) * 4;
    const heartScale = 0.92 + Math.sin(time * 6) * 0.1;
    ctx.save();
    ctx.translate(headX, heartY);
    ctx.scale(heartScale, heartScale);
    ctx.fillStyle = '#ff6b8b';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 7);
    ctx.bezierCurveTo(-10, 0.5, -9.5, -7.5, -4, -7.5);
    ctx.bezierCurveTo(-1.2, -7.5, 0, -5, 0, -3.5);
    ctx.bezierCurveTo(0, -5, 1.2, -7.5, 4, -7.5);
    ctx.bezierCurveTo(9.5, -7.5, 10, 0.5, 0, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

function drawArticulatedLeg(ctx, hipX, hipY, kneeX, kneeY, footX, footY, color, highlight, width) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(kneeX, kneeY);
  ctx.lineTo(footX, footY);
  ctx.stroke();

  ctx.strokeStyle='rgba(9,14,30,.45)';
  ctx.lineWidth=1.6;
  ctx.beginPath();
  ctx.moveTo(kneeX-2.7,kneeY+1);
  ctx.lineTo(kneeX+2.5,kneeY-.4);
  ctx.moveTo(footX-3,footY-2);
  ctx.lineTo(footX+3,footY-2);
  ctx.stroke();

  // Hafif kumaş parlama çizgisi
  ctx.strokeStyle = highlight;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(hipX-2.5, hipY + 0.5);
  ctx.lineTo(kneeX-2.5, kneeY);
  ctx.lineTo(footX-2.5, footY - 1);
  ctx.stroke();
}

function drawCharacterArms(
  ctx,
  {
    torsoTopY,
    f,
    time,
    onGround,
    isMoving,
    isSkidding,
    vy,
    armOpposite,
    waving,
    zeldaNecklaceIdle,
    phoneIdle,
    sleeveColor,
    cuffColor,
    skinColor, tee,
  }
) {
  const drawArm=(c,x,y,u,v,color,cuff,skin)=>arm(c,x,y,u,v,color,cuff,skin,tee);
  const shoulderY = torsoTopY + 5.2;

  if (waving) {
    // Neşeli el sallama (Zelda idle veya finalde el sallayan karakter)
    drawArm(ctx,-f*12.5,shoulderY,-f*17,shoulderY+14,sleeveColor,cuffColor,skinColor);
    return;
  }

  if (zeldaNecklaceIdle) {
    // Zelda beklemede elini zarifçe kaldırıp altın deniz yıldızı kolyesini düzeltir!
    const nudge = Math.sin(time * 4.8) * 1.3;
    drawArm(ctx, -12.5, shoulderY, -16.5, shoulderY + 13.5, sleeveColor, cuffColor, skinColor);
    drawArm(ctx, 12.5, shoulderY, 4.5 + nudge, shoulderY + 7.2, sleeveColor, cuffColor, skinColor);
    return;
  }

  if (phoneIdle) {
    // Enes beklemede cebinden minik parlayan telefonunu çıkarıp ekrana bakıp gülümser!
    const phoneX = f * 14;
    const phoneY = shoulderY + 10.2 + Math.sin(time * 3.4) * 0.8;
    drawArm(ctx, -12.5, shoulderY, phoneX - 3, phoneY + 1.5, sleeveColor, cuffColor, skinColor);
    drawArm(ctx, 12.5, shoulderY, phoneX + 3, phoneY + 1.5, sleeveColor, cuffColor, skinColor);

    // Minik akıllı telefon + yumuşak parlayan ekran
    ctx.save();
    ctx.translate(phoneX, phoneY - 2);
    ctx.rotate(f * -0.22);
    // Ekran ışığı halesi
    ctx.fillStyle = 'rgba(186, 230, 253, 0.35)';
    ctx.beginPath();
    ctx.arc(0, -1, 8.5, 0, Math.PI * 2);
    ctx.fill();
    // Telefon gövdesi
    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(-3.8, -6.2, 7.6, 11.4, 1.8);
    ctx.fill();
    ctx.stroke();
    // Parlayan ekran + minik pembe bildirim kalbi
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(-2.7, -4.8, 5.4, 8.4);
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(0, -1.2, 1.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (!onGround) {
    if (vy < -35) {
      // Enerjik yukarı zıplama kol pozu (ön kol havada, arka kol geride)
      if (f > 0) {
        drawArm(ctx, -12.5, shoulderY, -19, shoulderY + 9, sleeveColor, cuffColor, skinColor);
      } else {
        drawArm(ctx, 12.5, shoulderY, 19, shoulderY + 9, sleeveColor, cuffColor, skinColor);
      }
    } else {
      // Düşüşte kollar havada denge için hafif açık!
      const flutter = Math.sin(time * 12) * 1.6;
      drawArm(ctx, -12.5, shoulderY, -22, shoulderY - 2 + flutter, sleeveColor, cuffColor, skinColor);
      drawArm(ctx, 12.5, shoulderY, 22, shoulderY - 2 - flutter, sleeveColor, cuffColor, skinColor);
    }
    return;
  }

  if (isSkidding) {
    // Ani fren denge kolları
    drawArm(ctx, -12.5, shoulderY, -21, shoulderY + 5, sleeveColor, cuffColor, skinColor);
    drawArm(ctx, 12.5, shoulderY, 21, shoulderY + 5, sleeveColor, cuffColor, skinColor);
    return;
  }

  // Koşu (bacaklarla zıt ritimde salınan kollar) veya sakin duruş
  const swingX = isMoving ? f*Math.sin(armOpposite) * 8.5 : 0;
  const swingLift = isMoving ? Math.abs(Math.sin(armOpposite)) * 4.2 : 0;
  drawArm(ctx, -12.5, shoulderY, -17.5 + swingX, shoulderY + 14 - swingLift, sleeveColor, cuffColor, skinColor);
  drawArm(ctx, 12.5, shoulderY, 17.5 - swingX, shoulderY + 14 - swingLift, sleeveColor, cuffColor, skinColor);
}

function drawWinterScarf(ctx, cx, y, flow, mainColor, stripeColor) {
  ctx.save();
  // Boyun sargısı
  ctx.fillStyle = mainColor;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - 11.5, y - 2.5, 23, 6.2, 3);
  ctx.fill();
  ctx.stroke();

  // Rüzgarda dalgalanan atkı ucu (yandan sarkar, kolyeyi kapatmaz!)
  const tailX = cx + 9.5 + flow * 7;
  ctx.fillStyle = mainColor;
  ctx.beginPath();
  ctx.moveTo(cx + 6.5, y + 2);
  ctx.quadraticCurveTo(cx + 11 + flow * 4, y + 8, tailX + 3, y + 15);
  ctx.lineTo(tailX - 2.5, y + 16);
  ctx.quadraticCurveTo(cx + 6 + flow * 3, y + 8, cx + 3.5, y + 2);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = stripeColor;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(tailX - 1.5, y + 12);
  ctx.lineTo(tailX + 2.2, y + 11.4);
  ctx.stroke();
  ctx.restore();
}

export class Player {
  constructor(charId, spawnX, spawnY) {
    this.charId = charId || 'zelda';
    this.w = 42;
    this.h = 76;
    this.x = spawnX;
    this.y = spawnY - this.h;
    this.vx = 0;
    this.vy = 0;
    this.prevVx = 0;

    this.facing = 1;
    this.onGround = false;
    this.groundPlatform = null;
    this.inMud = false;
    this.sneaking = false;
    this.beltPushVx = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    this.expression = 'normal';
    this.expressionTimer = 0;
    this.invincibleTimer = 0;
    this.walkCycle = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.lean = 0;
    this.celebrating = false;

    // Yeni canlı hareket & "game juice" animasyon durumları
    this.accessory = null;       // 'sunglasses' | 'winter' | null
    this.vehicle = null;         // null | 'bike' | 'kayak'
    this.sneaking = false;       // 5. Bölüm 3. Etap parmak ucunda gizlilik modu!
    this.beltPushVx = 0;         // 5. Bölüm ters çalışan koşu bandı geri itişi!
    this.shoeColorOverride = null; // 6. Bölüm beyaz / 3. etap kırmızı ayakkabı desteği!
    this.bikeWheelAngle = 0;
    this.bikeSuspension = 0;
    this.bikeSuspensionVel = 0;
    this.bikeAirPitch = 0;
    this.kayakTilt = 0;
    this.idleTimer = 0;
    this.isSkidding = false;
    this.skidDustTimer = 0;
    this.clothFlow = 0;
    this.pendantSwing = 0;
    this.pendantVel = 0;
    this.headTilt = 0;
    this.headOffsetX = 0;
    this.headBounceY = 0;
    this.headVelY = 0;
    this.hurtShakeTimer = 0;
    this.emotionCue = null;      // 'sweat' | 'exclaim' | 'sparkle' | null
    this.emotionCueTimer = 0;
    this.sparkleTrailTimer = 0;
    this.sparkleEmitTimer = 0;
  }

  setCharacter(charId) {
    this.charId = charId;
  }

  setExpression(expr, duration = 0, emotionCue = null) {
    this.expression = expr;
    this.expressionTimer = duration;
    if (emotionCue) {
      this.emotionCue = emotionCue;
      this.emotionCueTimer = duration > 0 ? duration : 0.8;
    } else if (expr === 'normal') {
      this.emotionCue = null;
      this.emotionCueTimer = 0;
    }
  }

  triggerHappy(duration = 1.65, sparkleCue = true) {
    if (this.celebrating) return;
    if (this.hurtShakeTimer > 0.1) return;
    this.setExpression('mutlu', duration, sparkleCue ? 'sparkle' : null);
  }

  triggerNearDanger() {
    if (this.celebrating || this.invincibleTimer > 0) return;
    this.idleTimer = 0;
    // Zaten hasar/şaşkın tepkisi yoksa veya kısa süreli ter damlasını yenile
    if (this.expression !== 'saskin' || this.emotionCue === 'sweat') {
      this.expression = 'saskin';
      this.expressionTimer = Math.max(this.expressionTimer, 0.36);
      this.emotionCue = 'sweat';
      this.emotionCueTimer = 0.42;
    }
  }

  triggerFallShock() {
    if (this.celebrating) return;
    this.idleTimer = 0;
    this.expression = 'saskin';
    this.expressionTimer = Math.max(this.expressionTimer, 0.55);
    this.emotionCue = 'exclaim';
    this.emotionCueTimer = 0.6;
  }

  triggerHighJumpBoost(duration = 0.9) {
    this.sparkleTrailTimer = Math.max(this.sparkleTrailTimer, duration);
    this.sparkleEmitTimer = 0;
    this.triggerHappy(1.45, true);
  }

  respawnAt(x, y) {
    this.autoBounce = false;
    this.x = x;
    this.y = y - this.h;
    this.vx = 0;
    this.vy = 0;
    this.prevVx = 0;
    this.onGround = false;
    this.groundPlatform = null;
    this.inMud = false;
    this.sneaking = false;
    this.beltPushVx = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.invincibleTimer = 1.45;
    this.lean = 0;
    this.idleTimer = 0;
    this.isSkidding = false;
    this.hurtShakeTimer = 0.25;
    this.sparkleTrailTimer = 0;
    this.setExpression('saskin', 1.15, 'exclaim');
  }

  triggerHurt(knockDir = -1) {
    this.invincibleTimer = 1.7;
    this.vy = -305;
    this.vx = knockDir * 165;
    this.idleTimer = 0;
    this.isSkidding = false;
    this.hurtShakeTimer = 0.36;
    this.headVelY = -36;
    this.setExpression('saskin', 1.35, 'exclaim');
    this.squashX = 1.2;
    this.squashY = 0.82;
  }

  bounceUp(velocity) {
    this.vy = velocity;
    this.onGround = false;
    this.groundPlatform = null;
    this.coyoteTimer = 0;
    this.idleTimer = 0;
    this.isSkidding = false;
    this.headVelY = -42;
    this.pendantVel += -this.facing * 2.4;
    this.squashX = 0.82;
    this.squashY = 1.22;
  }

  update(dt, input, platforms, levelWidth, { onJump, onLand, onSkidDust, onSparkleTrail } = {}) {
    const wasOnGround = this.onGround;
    this.prevVx = this.vx;

    if (this.invincibleTimer > 0) {
      this.invincibleTimer = Math.max(0, this.invincibleTimer - dt);
    }
    if (this.hurtShakeTimer > 0) {
      this.hurtShakeTimer = Math.max(0, this.hurtShakeTimer - dt);
    }
    if (this.emotionCueTimer > 0) {
      this.emotionCueTimer -= dt;
      if (this.emotionCueTimer <= 0) {
        this.emotionCue = null;
      }
    }
    if (this.expressionTimer > 0) {
      this.expressionTimer -= dt;
      if (this.expressionTimer <= 0 && !this.celebrating) {
        this.expression = 'normal';
        this.emotionCue = null;
      }
    }

    // Squash & stretch yumuşak geri dönüş
    this.squashX += (1 - this.squashX) * Math.min(1, dt * 13);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 13);

    // Kafa yaylanma fiziği (inişte hafif esneme, zıplamada yukarı tepki)
    const headSpring = -this.headBounceY * 145 - this.headVelY * 14;
    this.headVelY += headSpring * dt;
    this.headBounceY += this.headVelY * dt;
    if (Math.abs(this.headBounceY) < 0.04 && Math.abs(this.headVelY) < 0.2) {
      this.headBounceY = 0;
      this.headVelY = 0;
    }

    if (this.celebrating) {
      this.vx *= 0.82;
      this.lean *= 0.85;
      this.idleTimer = 0;
      this.isSkidding = false;
      this.headTilt += (0 - this.headTilt) * Math.min(1, dt * 10);
      this.headOffsetX += (0 - this.headOffsetX) * Math.min(1, dt * 10);
      this.vy = Math.min(PHYSICS.MAX_FALL_SPEED, this.vy + PHYSICS.GRAVITY * dt);
      moveAndCollide(this, platforms, dt);
      if (this.onGround) {
        this.vy = -255;
        this.squashX = 0.88;
        this.squashY = 1.14;
        this.headVelY = -28;
      }
      this._updateSecondaryCloth(dt, 0);
      return;
    }

    // Sabit, kesin sınırlı maksimum hız (bisiklet modunda akıcı +26% tempo!)
    const speedMult =
      this.inMud && this.onGround
        ? PHYSICS.MUD_SPEED_MULT
        : this.sneaking && this.onGround
          ? 0.64
          : this.vehicle === 'bike'
            ? 1.26
            : this.vehicle === 'kayak'
              ? 1.12
              : 1;
    const maxSpeed = PHYSICS.MAX_SPEED * speedMult * (this.deepSnow && this.onGround ? .78 : 1);

    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const accel = (this.onGround ? PHYSICS.MOVE_ACCEL : PHYSICS.AIR_ACCEL) * (this.inMud ? 0.65 : 1);
    const decel = this.onGround ? PHYSICS.MOVE_DECEL : PHYSICS.AIR_DECEL;

    // Ani fren (skid) tespiti: tam hız koşarken ters yöne basıldığında!
    const skiddingNow =
      this.onGround &&
      !this.inMud &&
      moveDir !== 0 &&
      Math.abs(this.vx) > 130 &&
      Math.sign(this.vx) === -moveDir;
    this.isSkidding = skiddingNow;

    if (skiddingNow) {
      this.skidDustTimer -= dt;
      if (this.skidDustTimer <= 0) {
        this.skidDustTimer = 0.065;
        if (onSkidDust) {
          onSkidDust(this.x + this.w / 2 + Math.sign(this.vx) * 10, this.y + this.h, Math.sign(this.vx));
        }
      }
    } else {
      this.skidDustTimer = 0;
    }

    if (moveDir !== 0) {
      this.facing = moveDir;
      const targetVx = moveDir * maxSpeed;

      if (Math.sign(this.vx) === moveDir && Math.abs(this.vx) > maxSpeed) {
        const drop = 1650 * dt;
        const nextAbs = Math.max(maxSpeed, Math.abs(this.vx) - drop);
        this.vx = moveDir * nextAbs;
      } else if (this.vx < targetVx) {
        this.vx = Math.min(targetVx, this.vx + accel * dt);
      } else if (this.vx > targetVx) {
        this.vx = Math.max(targetVx, this.vx - accel * dt);
      }
    } else {
      const sign = Math.sign(this.vx);
      const next = Math.abs(this.vx) - decel * dt;
      this.vx = next > 0 ? sign * next : 0;
    }

    // Gövde eğimi (koşarken hafif öne, ani frende hafif geriye yaslanır!)
    let targetLean = this.onGround
      ? (this.vx / PHYSICS.MAX_SPEED) * 0.092
      : (this.vx / PHYSICS.MAX_SPEED) * 0.05;
    if (this.isSkidding) {
      targetLean = -Math.sign(this.vx) * 0.135;
    }
    this.lean += (targetLean - this.lean) * Math.min(1, dt * 13);

    // Kafa hareketi (koşarken öne eğilir, zıplarken yukarı bakar, frende geri dengeler)
    let targetHeadTilt = 0;
    let targetHeadOffsetX = 0;
    if (this.isSkidding) {
      targetHeadTilt = -Math.sign(this.vx) * 0.09;
      targetHeadOffsetX = -Math.sign(this.vx) * 2.4;
    } else if (!this.onGround) {
      if (this.vy < -40) {
        targetHeadTilt = -this.facing * 0.115; // Zıplarken havaya bakar!
        targetHeadOffsetX = this.facing * 1.6;
      } else {
        targetHeadTilt = this.facing * 0.055;  // Düşerken aşağı/önüne bakar
        targetHeadOffsetX = this.facing * 1.2;
      }
    } else if (Math.abs(this.vx) > 20) {
      const ratio = this.vx / PHYSICS.MAX_SPEED;
      targetHeadTilt = ratio * 0.088;
      targetHeadOffsetX = ratio * 3.0;
    }
    this.headTilt += (targetHeadTilt - this.headTilt) * Math.min(1, dt * 11);
    this.headOffsetX += (targetHeadOffsetX - this.headOffsetX) * Math.min(1, dt * 11);

    if (this.onGround) {
      this.coyoteTimer = PHYSICS.COYOTE_TIME;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (input.consumeJumpPressed()) {
      this.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      const jumpStyle = this.groundPlatform?.style || 'default';
      const jumpMult = this.inMud ? PHYSICS.MUD_JUMP_MULT : this.sneaking ? 0.62 : 1;
      this.vy = PHYSICS.JUMP_VELOCITY * jumpMult;
      this.onGround = false;
      this.groundPlatform = null;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.idleTimer = 0;
      this.squashX = this.sneaking ? 0.91 : 0.84;
      this.squashY = this.sneaking ? 1.1 : 1.19;
      this.headVelY = this.sneaking ? -18 : -34;
      if (onJump) onJump(this.x + this.w / 2, this.y + this.h, jumpStyle, this.sneaking);
    }

    if (this.boardingTime > 0) this.boardingTime = Math.max(0, this.boardingTime - dt);
    if (this.vy >= 0) this.autoBounce = false;
    if (!this.autoBounce && !input.jumpHeld && this.vy < -180) {
      this.vy *= Math.pow(PHYSICS.JUMP_CUT_MULTIPLIER, dt * 12);
    }

    // Havada dikey uzama (squash & stretch)
    if (!this.onGround && Math.abs(this.vy) > 200) {
      const stretch = Math.min(0.095, Math.abs(this.vy) / 5100);
      this.squashX = 1 - stretch * 0.62;
      this.squashY = 1 + stretch;
    }

    this.vy = Math.min(PHYSICS.MAX_FALL_SPEED, this.vy + PHYSICS.GRAVITY * dt);
    moveAndCollide(this, platforms, dt);

    // Ters çalışan koşu bandı gibi zemin itişi (sadece yerdeyken hafifçe geriye taşır!)
    if (this.onGround && this.beltPushVx !== 0) {
      this.x += this.beltPushVx * dt;
    }

    if (this.x < 10) {
      this.x = 10;
      if (this.vx < 0) this.vx = 0;
    }
    if (this.x + this.w > levelWidth - 10) {
      this.x = levelWidth - 10 - this.w;
      if (this.vx > 0) this.vx = 0;
    }

    // Yere iniş anında büzülme/yaylanma + kafa esnemesi + bisiklet süspansiyonu + yüzeye özel pıtır!
    if (!wasOnGround && this.onGround) {
      this.squashX = 1.21;
      this.squashY = 0.81;
      this.headVelY = 52;
      this.pendantVel += (this.facing * 1.4);
      if (this.vehicle === 'bike') {
        this.bikeSuspensionVel = 74;
      }
      const landStyle = this.groundPlatform?.style || 'default';
      if (onLand) onLand(this.x + this.w / 2, this.y + this.h, landStyle, this.sneaking);
    }

    // Bekleme (idle) sayacı
    if (this.onGround && Math.abs(this.vx) < 12 && moveDir === 0 && this.invincibleTimer <= 0) {
      this.idleTimer += dt;
    } else {
      this.idleTimer = 0;
    }

    // Yüksek zıplama imza parıltı izi (Zelda: altın-mavi yıldızlar, Enes: açık mavi parıltılar!)
    if (this.sparkleTrailTimer > 0) {
      this.sparkleTrailTimer = Math.max(0, this.sparkleTrailTimer - dt);
      if (this.onGround && this.vy >= 0) {
        this.sparkleTrailTimer = Math.min(this.sparkleTrailTimer, 0.1);
      }
      this.sparkleEmitTimer -= dt;
      if (this.sparkleEmitTimer <= 0 && !this.onGround) {
        this.sparkleEmitTimer = 0.048;
        if (onSparkleTrail) {
          onSparkleTrail(this.x + this.w / 2 - this.facing * 6, this.y + this.h * 0.64, this.charId);
        }
      }
    }

    // Bağcık/ceket etek akışı & altın kolye sarkaç fiziği
    const ax = (this.vx - this.prevVx) / Math.max(0.008, dt);
    this._updateSecondaryCloth(dt, ax);

    if (this.vehicle === 'bike') {
      this.bikeWheelAngle += (this.vx * dt) / 14.5;
      // Bisiklet süspansiyon yaylanma fiziği
      const suspForce = -this.bikeSuspension * 190 - this.bikeSuspensionVel * 14;
      this.bikeSuspensionVel += suspForce * dt;
      this.bikeSuspension += this.bikeSuspensionVel * dt;
      this.bikeSuspension = Math.max(-3.5, Math.min(6.5, this.bikeSuspension));
      // Rampalardan zıplarken havada bisikletle süzülme açısı!
      const targetPitch = this.onGround
        ? 0
        : this.vy < -40
          ? -this.facing * 0.19
          : this.facing * 0.08;
      this.bikeAirPitch += (targetPitch - this.bikeAirPitch) * Math.min(1, dt * 10);
    } else {
      this.bikeSuspension = 0;
      this.bikeSuspensionVel = 0;
      this.bikeAirPitch = 0;
    }

    if (this.onGround && Math.abs(this.vx) > 16 && !this.isSkidding) {
      this.walkCycle += dt * (Math.abs(this.vx) / (this.charId === "zelda" ? 19 : 22));
    } else {
      this.walkCycle = 0;
    }
  }

  _updateSecondaryCloth(dt, ax) {
    const targetFlow = Math.max(-1.15, Math.min(1.15, -this.vx / PHYSICS.MAX_SPEED));
    this.clothFlow += (targetFlow - this.clothFlow) * Math.min(1, dt * 8.5);

    // Deniz yıldızı kolyesi hafif gerçek sarkaç fiziği
    const drive = Math.max(-9, Math.min(9, -ax * 0.006 - (this.vx / PHYSICS.MAX_SPEED) * 1.4));
    const springForce = -this.pendantSwing * 38 - this.pendantVel * 5.2 + drive;
    this.pendantVel += springForce * dt;
    this.pendantSwing += this.pendantVel * dt;
    this.pendantSwing = Math.max(-2.2, Math.min(2.2, this.pendantSwing));
  }

  draw(ctx, time, rim) {
    // Ayağı platformda tutarken yalnızca görseli büyüt.
    if(this.displayScale){
      const x=this.x+this.w/2,y=this.y+this.h;
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(this.displayScale,this.displayScale);
      ctx.translate(-x,-y);
    }
    const hurtShake =
      this.hurtShakeTimer > 0
        ? Math.sin(this.hurtShakeTimer * 56) * (this.hurtShakeTimer / 0.36) * 5.2
        : 0;

    const drawIt = () => {
      const footX = this.x + this.w / 2;
      const footY = this.y + this.h;

      if (this.vehicle === 'bike') {
        // 4. Bölüm Sahil Bisikleti: dönen tekerlekler & pedallar, savrulan saç/hırka, havada süzülme & inişte süspansiyon!
        const susp = this.bikeSuspension;
        const speedFast = Math.abs(this.vx) > 95;
        ctx.save();
        ctx.translate(footX, footY);
        ctx.rotate(this.bikeAirPitch + Math.sin(this.bikeWheelAngle * 1.5) * 0.028);

        // Rüzgarda arkaya savrulan ince saç tutamları (bisiklet hızıyla hareketli!)
        if (speedFast || !this.onGround) {
          const flutter = Math.sin(time * 16) * 2.4;
          ctx.strokeStyle = '#3b251c';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-this.facing * 12, -74 + susp);
          ctx.quadraticCurveTo(-this.facing * 26, -71 + flutter + susp, -this.facing * 35, -63 - flutter * 0.6 + susp);
          ctx.moveTo(-this.facing * 10, -68 + susp);
          ctx.quadraticCurveTo(-this.facing * 23, -63 - flutter * 0.7 + susp, -this.facing * 31, -56 + flutter * 0.5 + susp);
          ctx.stroke();
        }

        drawCharacterSprite(ctx, {
          charId: this.charId, rim, vehicle: this.vehicle,
          expression: this.expression,
          footX: -this.facing * 3,
          footY: -12 + susp,
          shoeColorOverride: this.shoeColorOverride,
          facing: this.facing,
          time,
          onGround: true,
          isMoving: Math.abs(this.vx) > 14,
          walkCycle: this.bikeWheelAngle * 1.4,
          squashX: this.squashX,
          squashY: this.squashY,
          lean: this.facing * 0.035,
          vx: this.vx,
          vy: this.vy,
          isSkidding: this.isSkidding,
          idleTime: 0,
          headTilt: this.headTilt,
          headOffsetX: this.headOffsetX,
          headBounceY: this.headBounceY,
          hurtShake,
          clothFlow: this.clothFlow - this.facing * (speedFast ? 0.65 : 0.25),
          pendantSwing: this.pendantSwing,
          emotionCue: this.emotionCue,
          accessory: this.accessory,
        });
        drawCoastalBikeFrame(
          ctx,
          0,
          0,
          this.facing,
          this.bikeWheelAngle,
          time,
          speedFast || !this.onGround,
          susp
        );
        ctx.restore();
        return;
      }

      if (this.vehicle === 'kayak') {
        // 4. Bölüm Turkuaz Kano: Zelda kanonun içinde oturup dalga eğimine göre sallanır!
        ctx.save();
        ctx.translate(footX, footY);
        const boarding = (this.boardingTime || 0) / .4;
        ctx.translate(0, Math.sin(boarding * Math.PI) * 6);
        ctx.rotate(this.kayakTilt + Math.sin(boarding * Math.PI * 2) * .09);
        ctx.scale(this.squashX, this.squashY);

        // Üst gövde + kolye + gözlük (kano kokpitinden netçe görünür)
        drawCharacterSprite(ctx, {
          charId: this.charId, rim, vehicle: this.vehicle,
          expression: this.expression,
          footX: 0,
          footY: 10,
          facing: this.facing,
          time,
          onGround: true,
          isMoving: false,
          walkCycle: 0,
          squashX: 1,
          squashY: 1,
          lean: 0,
          vx: this.vx,
          vy: this.vy,
          idleTime: 0,
          headTilt: this.headTilt,
          headOffsetX: this.headOffsetX,
          headBounceY: this.headBounceY,
          hurtShake,
          clothFlow: this.clothFlow,
          pendantSwing: this.pendantSwing,
          emotionCue: this.emotionCue,
          accessory: this.accessory,
        });

        // Turkuaz-mercan kano gövdesi & hareketli çift kürek (bacakları örter, üst gövde/kolye açık!)
        drawKayakHull(ctx, 0, -4, this.facing, 0, time, Math.abs(this.vx) > 14, true);
        ctx.restore();
        return;
      }

      drawCharacterSprite(ctx, {
        charId: this.charId, rim, vehicle: this.vehicle,
        expression: this.expression,
        footX,
        footY,
        outfit:this.outfit, dj:this.dj, repel:this.repel,
        facing: this.facing,
        time,
        onGround: this.onGround,
        isMoving: this.onGround && Math.abs(this.vx) > 16 && !this.isSkidding,
        walkCycle: this.walkCycle,
        squashX: this.squashX,
        squashY: this.squashY,
        lean: this.slipping ? -.2*this.facing : this.lean,
        campusBag: this.campusBag,
        waving: this.guideWave || this.slipping,
        vx: this.vx,
        vy: this.vy,
        isSkidding: this.isSkidding,
        idleTime: this.idleTimer,
        headTilt: this.headTilt,
        headOffsetX: this.headOffsetX,
        headBounceY: this.headBounceY,
        hurtShake,
        clothFlow: this.clothFlow,
        pendantSwing: this.pendantSwing,
        emotionCue: this.emotionCue,
        accessory: this.accessory,
        sneaking: this.sneaking,
        removingGlasses: this.removingGlasses,
        rolledCuffs: this.rolledCuffs,
        shoeColorOverride: this.shoeColorOverride,
      });
    };

    if (this.invincibleTimer > 0 && Math.floor(time * 16) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.52;
      drawIt();
      ctx.restore();
    } else drawIt();
    if(this.displayScale)ctx.restore();
  }
}
