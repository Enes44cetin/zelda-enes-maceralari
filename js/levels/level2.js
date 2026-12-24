// 2. Bölüm: "Zelda'nın Doğum Günü" (3 Mayıs — Karasu'dan The Muze'a)
// Oynanabilir karakter: Sadece Zelda.
// Akış: Karasu Sahil Gecesi -> Sigorta Kutusu & Mum Işığı -> Battaniye Trambolini (Stitch)
//       -> Şalter -> Karasu • Düzce Servis Minibüsü -> Düzce & The Muze Kafe -> 20. Yaş Günü Pastası & Enes

export const level2 = {
  id: 2,
  title: "Zelda'nın Doğum Günü",
  character: 'zelda',
  allowCharacterSwitch: false,
  width: 4980,
  spawn: { x: 75, y: 372 },

  introBubble: 'Yağmur rüzgarsız yağıyor, en sevdiğim!',
  mudBubble: 'Çamura battım çünkü!',
  hurtLines: ['Domatesten nefret ederim!'],
  respawnLines: ['Niyaaağ olmadı!', 'Yaralı bir slayim bugün...'],
  winBubble: 'Pasta!! 🥳🎂',

  // Soldan sağa yumuşak gökyüzü ve hava geçişi
  zones: [
    {
      name: 'karasu_night',
      startX: 0,
      skyTop: '#0e1f3e',
      skyMid: '#1c3a66',
      skyBottom: '#2d5687',
      hillFar: '#162f54',
      hillNear: '#102442',
      seaColor: 'rgba(34, 80, 132, 0.72)',
      rainAlpha: 0.92,
      darkness: 0,
      warmGlow: 0,
      housesAlpha: 0.92,
      starsAlpha: 0.88,
    },
    {
      name: 'blackout_zone_sky',
      startX: 1680,
      blendWidth: 260,
      skyTop: '#080e1f',
      skyMid: '#101b36',
      skyBottom: '#1a2c4f',
      hillFar: '#0d172e',
      hillNear: '#091124',
      seaColor: 'rgba(20, 44, 78, 0.78)',
      rainAlpha: 0.75,
      darkness: 0,
      warmGlow: 0,
      housesAlpha: 0.55,
      starsAlpha: 0.65,
    },
    {
      name: 'the_muze_cafe',
      startX: 3540,
      blendWidth: 320,
      skyTop: '#353156',
      skyMid: '#8a5865',
      skyBottom: '#f2a66d',
      hillFar: '#59425a',
      hillNear: '#453447',
      seaColor: 'rgba(240, 174, 114, 0.34)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 1,
      housesAlpha: 0,
      starsAlpha: 0.38,
    },
  ],

  // Arka plan dekorları: sallanan sıcak kafe ışıkları + detaylı The Muze Kafe
  landmarks: [
    { type: 'string_lights', x1: 3560, y1: 112, x2: 3980, y2: 120 },
    { type: 'string_lights', x1: 3980, y1: 120, x2: 4440, y2: 108 },
    { type: 'the_muze_cafe', x: 4505, y: 372 },
  ],

  // Ön-arka plan çevre detayları
  props: [
    { type: 'fence', x: 35, y: 372, w: 185 },
    { type: 'streetlamp', x: 160, y: 372 },
    { type: 'bench', x: 255, y: 372 },
    { type: 'streetlamp', x: 615, y: 372 },
    { type: 'fence', x: 805, y: 372, w: 150 },
    { type: 'streetlamp', x: 1090, y: 372 },
    { type: 'bench', x: 1140, y: 372 },
    { type: 'streetlamp', x: 1510, y: 372 },

    {
      type: 'sign',
      x: 1805,
      y: 372,
      lines: ["Elektrikçi 09:00'da gelir", '(gelmedi)'],
    },
    { type: 'streetlamp', x: 2020, y: 372 },
    { type: 'fence', x: 2295, y: 372, w: 105 },
    { type: 'streetlamp', x: 2635, y: 372 },
    { type: 'bench', x: 2770, y: 372 },

    { type: 'streetlamp', x: 3630, y: 372, alwaysLit: true },
    { type: 'bench', x: 3685, y: 372 },
    { type: 'streetlamp', x: 4070, y: 372, alwaysLit: true },
    { type: 'streetlamp', x: 4445, y: 372, alwaysLit: true },
  ],

  platforms: [
    // --- AŞAMA 1: KARASU SAHİL GECESİ (0 -> 1660) ---
    { x: 0, y: 372, w: 690, h: 120, style: 'karasu_road' },
    { x: 300, y: 292, w: 130, h: 20, oneWay: true, style: 'pier' },

    { x: 785, y: 372, w: 475, h: 120, style: 'karasu_road' },
    { x: 835, y: 286, w: 115, h: 20, oneWay: true, style: 'pier' },
    { x: 925, y: 206, w: 130, h: 20, oneWay: true, style: 'balcony' },

    { x: 1350, y: 342, w: 112, h: 20, oneWay: true, style: 'pier' },
    { x: 1495, y: 372, w: 380, h: 120, style: 'karasu_road' },

    // --- AŞAMA 2: ELEKTRİK KESİNTİSİ BÖLGESİ (1660 -> 3020) ---
    { x: 1965, y: 372, w: 410, h: 120, style: 'karasu_road' },
    { x: 2095, y: 288, w: 120, h: 20, oneWay: true, style: 'pier' },

    { x: 2395, y: 372, w: 625, h: 120, style: 'karasu_road' },
    { x: 2440, y: 186, w: 145, h: 20, oneWay: true, style: 'balcony' },
    { x: 2685, y: 292, w: 120, h: 20, oneWay: true, style: 'pier' },

    // --- KARASU -> DÜZCE "AKTARMALI SERVİS" MİNİBÜSÜ ---
    {
      x: 3055,
      y: 344,
      w: 128,
      h: 20,
      oneWay: true,
      moving: true,
      minX: 3045,
      maxX: 3355,
      speed: 98,
      endPause: 0.65,
      style: 'minibus',
      label: 'KARASU • DÜZCE',
    },

    // --- AŞAMA 3: DÜZCE — THE MUZE KAFE (3505 -> 4980) ---
    { x: 3505, y: 372, w: 465, h: 120, style: 'city_sidewalk' },
    { x: 3690, y: 290, w: 125, h: 22, oneWay: true, style: 'awning' },

    { x: 4055, y: 372, w: 335, h: 120, style: 'city_sidewalk' },
    { x: 4070, y: 286, w: 115, h: 20, oneWay: true, style: 'stone_ledge' },
    { x: 4165, y: 204, w: 125, h: 22, oneWay: true, style: 'awning' },

    { x: 4465, y: 372, w: 515, h: 120, style: 'city_sidewalk' },
  ],

  checkpoints: [
    {
      x: 1550,
      y: 372,
      message: '1. Kontrol Noktası! İleride sigorta kutusu cızırdıyor ⚡',
    },
    {
      x: 3570,
      y: 372,
      message: "2. Kontrol Noktası! Düzce'ye geldik, yağmur dindi ✨",
    },
  ],

  interactives: [
    {
      type: 'breaker',
      x: 1670,
      y: 372,
      message: 'Elektrikler yokmuşş, şarjım %27',
    },
    {
      type: 'trampoline',
      x: 2428,
      y: 338,
      w: 72,
      h: 34,
      boost: -780,
      message: 'Bu soğukta battaniyeler bi işe yaramıyorr!',
    },
    {
      type: 'power_switch',
      x: 2945,
      y: 372,
      message: 'Işıklar geri geldi! Şimdi Karasu • Düzce servisine binelim 🚐',
    },
  ],

  mudPuddles: [
    { x: 460, y: 372, w: 128 },
    { x: 2145, y: 372, w: 132 },
    { x: 3785, y: 372, w: 112 },
  ],

  // Bir tık daha çevik domatesler (üstten net zıplamayla ezilebilir)
  hazards: [
    {
      type: 'tomato',
      motion: 'patrol',
      x: 1020,
      y: 334,
      w: 36,
      h: 34,
      minX: 925,
      maxX: 1220,
      speed: 92,
      bobAmp: 5,
      hurtMessage: 'Domatesten nefret ederim!',
    },
    {
      type: 'tomato',
      motion: 'float',
      x: 1295,
      y: 280,
      w: 36,
      h: 34,
      ampY: 44,
      freq: 2.55,
      phase: 0.4,
      hurtMessage: 'Domatesten nefret ederim!',
    },
    {
      type: 'tomato',
      motion: 'bounce',
      x: 2045,
      y: 336,
      w: 36,
      h: 34,
      jumpH: 76,
      freq: 2.75,
      phase: 0,
      hurtMessage: 'Domatesten nefret ederim!',
    },
    {
      type: 'tomato',
      motion: 'patrol',
      x: 2665,
      y: 334,
      w: 36,
      h: 34,
      minX: 2550,
      maxX: 2870,
      speed: 96,
      bobAmp: 6,
      phase: 1.2,
      hurtMessage: 'Domatesten nefret ederim!',
    },
    {
      type: 'tomato',
      motion: 'patrol',
      x: 4165,
      y: 334,
      w: 36,
      h: 34,
      minX: 4080,
      maxX: 4340,
      speed: 95,
      bobAmp: 5,
      phase: 0.8,
      hurtMessage: 'Domatesten nefret ederim!',
    },
    {
      type: 'tomato',
      motion: 'bounce',
      x: 4415,
      y: 318,
      w: 36,
      h: 34,
      jumpH: 62,
      freq: 2.65,
      phase: 1.5,
      hurtMessage: 'Domatesten nefret ederim!',
    },
  ],

  collectibles: [
    { type: 'drop', x: 205, y: 332, points: 10 },
    { type: 'heart', x: 255, y: 332, points: 10, color: '#6ec4ff' },
    { type: 'heart', x: 340, y: 252, points: 10, color: '#ff8eb3' },
    { type: 'drop', x: 388, y: 248, points: 10 },

    { type: 'drop', x: 482, y: 298, points: 10 },
    { type: 'heart', x: 524, y: 278, points: 10, color: '#ff8eb3' },
    { type: 'drop', x: 566, y: 298, points: 10 },

    { type: 'heart', x: 705, y: 296, points: 10, color: '#6ec4ff' },
    { type: 'drop', x: 742, y: 276, points: 10 },
    { type: 'heart', x: 778, y: 296, points: 10, color: '#ff8eb3' },

    { type: 'drop', x: 1065, y: 332, points: 10 },
    { type: 'heart', x: 1125, y: 332, points: 10, color: '#6ec4ff' },
    { type: 'drop', x: 1405, y: 296, points: 10 },

    { type: 'drop', x: 1895, y: 292, points: 10 },
    { type: 'heart', x: 1932, y: 278, points: 10, color: '#6ec4ff' },
    { type: 'drop', x: 2128, y: 246, points: 10 },
    { type: 'heart', x: 2178, y: 246, points: 10, color: '#ff8eb3' },
    { type: 'heart', x: 2720, y: 250, points: 10, color: '#6ec4ff' },
    { type: 'drop', x: 2770, y: 250, points: 10 },

    { type: 'heart', x: 3165, y: 282, points: 10, color: '#ff8eb3' },
    { type: 'drop', x: 3255, y: 266, points: 10 },
    { type: 'heart', x: 3345, y: 282, points: 10, color: '#6ec4ff' },

    { type: 'heart', x: 3725, y: 248, points: 10, color: '#ff8eb3' },
    { type: 'heart', x: 3775, y: 248, points: 10, color: '#6ec4ff' },
    { type: 'heart', x: 4000, y: 292, points: 10, color: '#ff8eb3' },
    { type: 'heart', x: 4325, y: 332, points: 10, color: '#6ec4ff' },

    // 3 ÖZEL ANI YILDIZI
    {
      type: 'memory',
      kind: 'shell',
      assetKey: 'deniz_kabugu',
      icon: '🐚',
      title: 'Dönenli Deniz Kabuğu',
      note: 'Karasu sahilindenn',
      x: 990,
      y: 162,
    },
    {
      type: 'memory',
      kind: 'stitch',
      assetKey: 'stitch_anahtarlik',
      icon: '💙',
      title: 'Stitch Anahtarlığı',
      note: 'En sevdiğim! Aman kopmasın!',
      x: 2512,
      y: 140,
    },
    {
      type: 'memory',
      kind: 'hidirellez',
      assetKey: 'hidirellez_dilek',
      icon: '📜',
      title: 'Hıdırellez Dilek Kağıdı',
      note: "Gelecek Hıdırellez'e kadar sır!",
      x: 4228,
      y: 158,
    },
  ],

  triggers: [
    {
      x: 2990,
      text: 'Karasu • Düzce servisine atlayalım! 🚐',
      duration: 2.8,
    },
    {
      x: 4390,
      text: 'The Muze! Enes orada el sallıyor! 💛',
      duration: 2.8,
    },
  ],

  finale: {
    cake: { x: 4675, y: 372 },
    npc: { charId: 'enes', x: 4765, y: 372, facing: -1, expression: 'normal' },
  },

  goal: {
    x: 4625,
    y: 280,
    w: 98,
    h: 95,
  },

  endDialogue: [
    {
      speaker: 'enes',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'Doğum günün kutlu olsunn yeni yaşında her şey o güzel kalbine göre olsunn🥳🥳',
    },
    {
      speaker: 'zelda',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'Eşekk ederimm!',
    },
    {
      speaker: 'enes',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'İcaa ederimm!',
    },
  ],
};
