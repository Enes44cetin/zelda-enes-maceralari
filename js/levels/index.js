import { level1 } from './level1.js';
import { level2 } from './level2.js';
import { level3 } from './level3.js';
import { level4 } from './level4.js';
import { level5 } from './level5.js';
import { level8 } from './level8.js';
import { level7 } from './level7.js';
import { level6 } from './level6.js';

// "8 Aylık Yolculuğumuz" — 8 bölümün merkezi kayıt listesi ve dinamik Anı Defteri kataloğu.
// İlk 7 bölüm tamamen hazır; geliştirme & test kolaylığı için 1–7 doğrudan açık durumdadır.

export const LEVELS_META = [
  {
    id: 1,
    mapTitle: 'İlk Buluşma',
    period: 'Nisan 2026',
    shortMonth: 'Nisan',
    character: 'enes',
    subtitle: "Düzce'de ilk DM'ler, İstanbul'da 80 bin adım ve Mackbear akşamı",
    ready: true,
    forceUnlocked: true,
    data: level1,
  },
  {
    id: 2,
    mapTitle: "Zelda'nın Doğum Günü",
    period: 'Mayıs 2026',
    shortMonth: 'Mayıs',
    character: 'zelda',
    subtitle: "Karasu yağmuru, yazlıkta elektrik kesintisi ve The Muze’da iki çikolatalı tatlı",
    ready: true,
    forceUnlocked: true,
    data: level2,
  },
  {
    id: 3,
    mapTitle: 'DÜFEST & 4 Haziran',
    period: 'Mayıs – Haziran 2026',
    shortMonth: 'Haziran',
    character: 'enes',
    subtitle: 'Kampüs baharı, DÜFEST ışıkları ve Sinop vs. Bolu otobüs yarışı',
    ready: true,
    forceUnlocked: true,
    data: level3,
  },
  {
    id: 4,
    mapTitle: "Denizkızı'nın Yazı",
    period: 'Haziran – Temmuz 2026',
    shortMonth: 'Temmuz',
    character: 'zelda',
    subtitle: 'Sinop sahil bisikleti, turkuaz dalgalarda kano ve yıldızlı gece sohbeti',
    ready: true,
    forceUnlocked: true,
    data: level4,
  },
  {
    id: 5,
    mapTitle: 'Göynük & Kuma Savaşları',
    period: 'Ağustos 2026',
    shortMonth: 'Ağustos',
    character: 'enes',
    subtitle: 'Sabah tarlası, düğün DJ kabini, Emirhan ajan operasyonu ve 4. ay salıncağı',
    ready: true,
    forceUnlocked: true,
    data: level5,
  },
  {
    id: 6,
    mapTitle: "Düzce'ye Dönüş & 6. Ay",
    period: 'Eylül–Ekim 2026',
    shortMonth: 'Sonbahar',
    character: 'zelda',
    subtitle: 'Sonbahar kampüsü, 101 Okey gecesi, sağanak yağmur ve Waffle Kitchen 6. ay kutlaması',
    ready: true,
    forceUnlocked: true,
    data: level6,
  },
  {
    id: 7,
    mapTitle: 'Vize Kaosu & Kalp Yastık',
    period: 'Kasım – 2 Aralık 2026',
    shortMonth: 'Kasım',
    character: 'enes',
    subtitle: 'Köşe prizli masa, Efteni macerası ve buzda ilk adımlar',
    ready: true,
    forceUnlocked: true,
    data: level7,
  },
  {
    id: 8,
    mapTitle: 'Yılbaşı Finali',
    period: '4–30 Aralık 2026',
    shortMonth: 'Aralık',
    character: 'zelda',
    subtitle: 'Ajanda süsleri ve Bahçeşehir’de karlı bir yürüyüş',
    ready: true,
    forceUnlocked: true,
    data: level8,
  },
];

export function getLevelById(id) {
  return LEVELS_META.find((l) => l.id === id) || null;
}

/**
 * Bir bölümdeki 3 özel anı objesini dinamik olarak toplar (collectibles + extraMemories).
 * Henüz hazırlanmamış bölümler için 3 adet "yakında" gizem slotu döndürür.
 */
export function getLevelMemories(levelMeta) {
  if (!levelMeta) return [];
  const data = levelMeta.data;
  if (!data) {
    return [1, 2, 3].map((idx) => ({
      assetKey: `upcoming_lvl${levelMeta.id}_${idx}`,
      kind: 'mystery',
      icon: '✨',
      title: 'Gizli Anı',
      note: `Bu anıyı ${levelMeta.id}. Bölümde keşfet!`,
      levelId: levelMeta.id,
      levelTitle: levelMeta.mapTitle,
      period: levelMeta.period,
      upcoming: true,
    }));
  }

  const fromCollectibles = (data.collectibles || [])
    .filter((c) => c.type === 'memory')
    .map((c) => ({
      assetKey: c.assetKey,
      kind: c.kind || 'star',
      icon: c.icon || '⭐',
      title: c.title || 'Özel Anı',
      note: c.note || '',
      levelId: levelMeta.id,
      levelTitle: levelMeta.mapTitle,
      period: levelMeta.period,
      upcoming: !!c.upcoming,
    }));

  const fromExtra = (data.extraMemories || []).map((c) => ({
    assetKey: c.assetKey,
    kind: c.kind || 'star',
    icon: c.icon || '⭐',
    title: c.title || 'Özel Anı',
    note: c.note || '',
    levelId: levelMeta.id,
    levelTitle: levelMeta.mapTitle,
    period: levelMeta.period,
    upcoming: false,
  }));

  return [...fromCollectibles, ...fromExtra];
}

export function getAllMemoriesCatalog() {
  const list = [];
  for (const lvl of LEVELS_META) {
    list.push(...getLevelMemories(lvl));
  }
  return list;
}
