// Karakter yüz sticker'larını fotolar/ klasöründen, özel hikaye objelerini ise
// objeler/ klasöründen otomatik yükleyen hibrit görsel yöneticisi.
// Eksik dosya olursa oyun bozulmaz; yerine özenli yedek çizim devreye girer.

const CHARACTERS = ['zelda', 'enes'];
const EXPRESSIONS = ['normal', 'saskin', 'mutlu'];
const NPC_HEAD_KEYS = ['aydin', 'salih', 'emirhan', 'duygu'];

// Tüm 6 yüz ifadesi artık şeffaf arka planlı ince beyaz konturlu sticker PNG!
const PREFERRED_EXTENSIONS = {
  zelda_gulus: ['png', 'webp', 'jpg', 'jpeg'],
  zelda_saskin: ['png', 'webp', 'jpg', 'jpeg'],
  zelda_mutlu: ['png', 'webp', 'jpg', 'jpeg'],
  enes_normal: ['png', 'webp', 'jpg', 'jpeg'],
  enes_saskin: ['png', 'webp', 'jpg', 'jpeg'],
  enes_mutlu: ['png', 'webp', 'jpg', 'jpeg'],
};

// Özel hikaye objeleri (yeni bölüm eklendikçe buraya anahtar adı eklenir)
const STORY_OBJECT_KEYS = [
  'zelda_ajanda', 'kirmizi_canta', 'yilbasi_mektubu',
  'vize_notlari', 'camurlu_kask', 'kalp_yastik',
  'sinop_mantisi',
  'mavi_bileklik',
  'mavi_cicek',
  'deniz_kabugu',
  'stitch_anahtarlik',
  'hidirellez_dilek',
  'hatmi_cayi',
  'kalpli_balon',
  'fok_baligi',
  'kova_waffle',
  'kano',
  'kumpir',
  'dj_mikser',
  'ajan_telefon',
  'ahsap_salincak',
  'okey_istakasi',
  'yesil_ani_karti',
  'kasimpati_buketi',
];

export const CHARACTER_META = {
  zelda: {
    name: 'Zelda',
    topColor: '#2564cc',       // Şık mavi ceket
    topLight: '#66b2f0',       // Ceket parlama tonu
    topDark: '#265c96',        // Ceket gölge tonu
    innerShirt: '#fffdf9',     // Beyaz iç tişört
    bottomColor: '#1d2d4f',    // Koyu lacivert pantolon
    bottomDark: '#121d36',
    shoeColor: '#f8fafc',
    shoeSole: '#f6f9ff',
    skin: '#ffe1cc',
    ring: '#5fb4f2',
    ringGlow: 'rgba(110, 186, 245, 0.38)',
    necklaceGold: '#f2c968',
  },
  enes: {
    name: 'Enes',
    topColor: '#1f222b',       // Siyah kapüşonlu sweatshirt
    topLight: '#343948',       // Kapüşon & gölge vurgusu
    topDark: '#14161d',
    bottomColor: '#171922',    // Siyah pantolon
    bottomDark: '#0e1017',
    shoeColor: '#252936',
    shoeSole: '#f7f9fc',
    skin: '#f9d8be',
    ring: '#7aa6d8',
    ringGlow: 'rgba(130, 180, 235, 0.36)',
  },
};

const loadedImages = {
  zelda: { normal: null, saskin: null, mutlu: null },
  enes: { normal: null, saskin: null, mutlu: null },
};

const loadedNpcHeads = {};
const loadedObjects = {};

function loadSingleImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadCharacterExpr(charId, expr) {
  const key = charId === 'zelda' && expr === 'normal' ? 'zelda_mutlu'
    : charId === 'zelda' && expr === 'mutlu' ? 'zelda_gulus'
    : `${charId}_${expr}`;
  const exts = PREFERRED_EXTENSIONS[key] || ['png', 'webp', 'jpg', 'jpeg'];
  for (const ext of exts) {
    const img = await loadSingleImage(`fotolar/${key}.${ext}`);
    if (img) return img;
  }
  return null;
}

async function loadStoryObject(objKey) {
  for (const ext of ['png', 'webp']) {
    const img = await loadSingleImage(`objeler/${objKey}.${ext}`);
    if (img) return img;
  }
  return null;
}

export async function preloadCharacterPhotos() {
  const tasks = [];
  for (const charId of CHARACTERS) {
    for (const expr of EXPRESSIONS) {
      tasks.push(
        loadCharacterExpr(charId, expr).then((img) => {
          loadedImages[charId][expr] = img;
        })
      );
    }
  }
  for (const npcKey of NPC_HEAD_KEYS) {
    tasks.push(
      loadSingleImage(`fotolar/${npcKey}_kafa.png`).then((img) => {
        loadedNpcHeads[npcKey] = img;
      })
    );
  }
  await Promise.all(tasks);
  return loadedImages;
}

export async function preloadStoryObjects() {
  const tasks = STORY_OBJECT_KEYS.map((key) =>
    loadStoryObject(key).then((img) => {
      loadedObjects[key] = img;
    })
  );
  await Promise.all(tasks);
  return loadedObjects;
}

export function getCharacterPhoto(charId, expression = 'normal') {
  const group = loadedImages[charId];
  if (!group) return null;
  return group[expression] || group.normal || null;
}

export function getNpcPhoto(npcKey) {
  if (!npcKey) return null;
  return loadedNpcHeads[npcKey] || null;
}

export function getStoryObjectImage(key) {
  if (!key) return null;
  return loadedObjects[key] || null;
}

/**
 * Şeffaf arka planlı, kendi ince beyaz konturuna sahip karakter kafa sticker'ını çizer!
 * - Oyun içi karakterlerde (`framed: false`) yuvarlak kesim olmadan tüm sticker (tavşan şapka vb.)
 *   tam görünür, hafif boyun gölgesi ve hareketli kafa eğimi (`headTilt`) ile gövdeye bütünleşir.
 * - Diyalog / harita / bildirim kartlarında (`framed: true`) arkada yumuşak pastel hale + halka
 *   verir ama sticker'ı kırpmaz!
 */
export function drawCharacterHead(ctx, charId, expression, cx, cy, radius, facing = 1, options = {}) {
  const meta = CHARACTER_META[charId] || CHARACTER_META.zelda;
  const photo = getCharacterPhoto(charId, expression);
  const showDecor = options.showDecor !== false;
  const framed = Boolean(options.framed);
  const noShadow = Boolean(options.noShadow);
  const headTilt = options.headTilt || 0;
  const emotionCue = options.emotionCue || null; // 'sweat' | 'exclaim' | 'sparkle' | null
  const accessory = options.accessory || null;   // 'sunglasses' | 'winter' | null

  ctx.save();
  ctx.translate(cx, cy);
  if (headTilt) ctx.rotate(headTilt);
  if (!framed) {
    ctx.translate(0,radius*.05);
    ctx.scale(.95,.95);
  }

  if (framed) {
    // Diyalog, DM bildirimi & yarış göstergesi için yumuşak pastel yuvarlak arka plan halesi
    ctx.fillStyle = charId === 'zelda' ? 'rgba(232, 244, 255, 0.94)' : 'rgba(236, 240, 248, 0.94)';
    ctx.beginPath();
    ctx.arc(0, 0, radius + 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = meta.ring;
    ctx.lineWidth = Math.max(2, radius * 0.1);
    ctx.stroke();
  } else if (!noShadow) {
    // Gövde ile yumuşak derinlik birleşimi (çene altı hafif gölge)
    ctx.fillStyle = 'rgba(20, 22, 40, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, radius * 0.86, radius * 0.56, radius * 0.19, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (photo) {
    // Sticker 320x320 çene-tabanlı hizalanmıştır; gövdeye oranlı temiz çizim
    const size = framed ? radius * 2.12 : radius * 2.48;
    const align = charId === 'zelda' && expression === 'mutlu' ? .55 :
      charId === 'enes' && expression === 'mutlu' ? .556 : .57;
    const drawY = framed ? -size * .53 : -size * align;

    ctx.save();
    if (facing < 0 && options.mirrorWithFacing) {
      ctx.scale(-1, 1);
    }
    // Keep the photographed collar inside the neckline of the drawn outfit.
    if (!framed && charId==='enes' && expression!=='saskin') {
      ctx.translate(-size/2,drawY);
      ctx.scale(size/320,size/320);
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(320,0);
      ctx.lineTo(320,226);
      ctx.lineTo(230,232);
      ctx.quadraticCurveTo(220,281,188,314);
      ctx.lineTo(130,314);
      ctx.quadraticCurveTo(106,288,96,244);
      ctx.lineTo(0,244);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(photo,0,0,320,320);
    } else {
      ctx.drawImage(photo, -size / 2, drawY, size, size);
    }
    ctx.restore();
  } else {
    drawPlaceholderFace(ctx, charId, expression, 0, 0, radius, facing, meta);
  }

  // Bölüme özel esnek baş aksesuarı (4. Bölüm güneş gözlüğü / 8. Bölüm kışlık bere)
  if (accessory === 'sunglasses' || options.removingGlasses > 0) {
    ctx.save();
    if (options.removingGlasses > 0) {
      const u = 1 - options.removingGlasses / .45;
      ctx.translate(radius*u, -radius*Math.sin(u*Math.PI)*.55);
      ctx.rotate(.55*u);
      ctx.globalAlpha *= 1-u*u;
    }
    drawHeadSunglasses(ctx, radius);
    ctx.restore();
  } else if (accessory === 'winter') {
    drawHeadWinterBeanie(ctx, radius, charId);
  }

  // Anlık duygu tepkisi süsleri (ter damlası 💧, ünlem !, parıltı ✦)
  if (showDecor) {
    const side = facing >= 0 ? 1 : -1;
    if (emotionCue === 'sweat') {
      drawSweatDrop(ctx, side * radius * 0.96, -radius * 0.44, radius * 0.34);
    } else if (expression === 'saskin' || emotionCue === 'exclaim') {
      ctx.fillStyle = '#ff5a6e';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.8;
      ctx.font = `900 ${Math.round(radius * 0.72)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const ex = side * radius * 0.98;
      const ey = -radius * 0.62;
      ctx.strokeText('!', ex, ey);
      ctx.fillText('!', ex, ey);
    } else if (expression === 'mutlu' && (options.showSparkle || emotionCue === 'sparkle')) {
      ctx.fillStyle = '#ffd55a';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.font = `${Math.round(radius * 0.56)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText('✦', side * radius * 0.95, -radius * 0.68);
      ctx.fillText('✦', side * radius * 0.95, -radius * 0.68);
    }
  }

  ctx.restore();
}

function drawSweatDrop(ctx, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#60c8ff';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.85, -size * 0.05, size * 0.9, size * 0.9, 0, size * 0.95);
  ctx.bezierCurveTo(-size * 0.9, size * 0.9, -size * 0.85, -size * 0.05, 0, -size);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath();
  ctx.arc(-size * 0.22, size * 0.16, size * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawHeadSunglasses(ctx, r) {
  // Kafanın üstüne (saçlara) tatlı şekilde takılı yazlık güneş gözlüğü — gerçek gözleri & ifadeyi kapatmaz!
  ctx.save();
  const y = -r * 0.68;
  const lensW = r * 0.42;
  const lensH = r * 0.25;

  // İnce altın-sıcak çerçeve ve koyu sahil camları
  ctx.fillStyle = 'rgba(24, 34, 58, 0.9)';
  ctx.strokeStyle = '#f8c85a';
  ctx.lineWidth = 2.0;

  ctx.beginPath();
  ctx.roundRect(-r * 0.54, y - lensH / 2, lensW, lensH, 6);
  ctx.roundRect(r * 0.12, y - lensH / 2, lensW, lensH, 6);
  ctx.fill();
  ctx.stroke();

  // Altın köprü ve kulak sapı uçları
  ctx.beginPath();
  ctx.moveTo(-r * 0.12, y - 0.5);
  ctx.quadraticCurveTo(0, y - 3.2, r * 0.12, y - 0.5);
  ctx.moveTo(-r * 0.54, y);
  ctx.lineTo(-r * 0.66, y + 3);
  ctx.moveTo(r * 0.54, y);
  ctx.lineTo(r * 0.66, y + 3);
  ctx.stroke();

  // Yaz güneşi cam parıltısı
  ctx.strokeStyle = 'rgba(255, 250, 224, 0.72)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-r * 0.44, y - 2.6);
  ctx.lineTo(-r * 0.3, y + 2.4);
  ctx.moveTo(r * 0.22, y - 2.6);
  ctx.lineTo(r * 0.36, y + 2.4);
  ctx.stroke();
  ctx.restore();
}

function drawHeadWinterBeanie(ctx, r, charId) {
  ctx.save();
  const topY = -r * 0.82;
  ctx.fillStyle = charId === 'zelda' ? '#e66c8a' : '#355078';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, topY + r * 0.18, r * 0.72, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Katlı bere manşeti
  ctx.fillStyle = '#fff5ea';
  ctx.beginPath();
  ctx.roundRect(-r * 0.76, topY + r * 0.08, r * 1.52, r * 0.24, 6);
  ctx.fill();
  ctx.stroke();

  // Ponpon
  ctx.fillStyle = '#fff8ee';
  ctx.beginPath();
  ctx.arc(0, topY - r * 0.54, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPlaceholderFace(ctx, charId, expression, cx, cy, r, facing, meta) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = meta.skin;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  const eyeShift = facing * r * 0.06;
  const eyeY = cy + r * 0.02;
  const eyeOffsetX = r * 0.32;

  ctx.strokeStyle = '#34344e';
  ctx.fillStyle = '#34344e';
  ctx.lineWidth = Math.max(2, r * 0.09);
  ctx.lineCap = 'round';

  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(cx + dir * eyeOffsetX + eyeShift, eyeY, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
  }

  const mouthX = cx + eyeShift;
  const mouthY = cy + r * 0.34;
  ctx.strokeStyle = '#7a3e48';
  ctx.beginPath();
  ctx.arc(mouthX, mouthY - r * 0.04, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.restore();
}
