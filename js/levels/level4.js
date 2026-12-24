// 4. Bölüm: "Denizkızı'nın Yazı" — Temmuz 2026, Sinop!
// Oynanabilir karakter: Zelda (3 deniz yıldızı can, imza altın deniz yıldızı kolyesi + gündüz kafasında güneş gözlüğü)
// 3 bölge (~60–70 sn, 2 checkpoint):
//  1) Sinop Sahil Yolu, Aydın (gerçek yüzlü!) & Bisiklet Turu (kum rampaları, tümsekler, kasalar, şemsiyeler, arılar + Kano Rafı)
//  2) Turkuaz Sularda Kano Etabı (Altın Öğleden Sonra — 1. Checkpoint Ahşap İskele)
//  3) Gün Batımı Kumsalı, Kumpir & "Hoşt!" Yarasası (Turuncu-Mor Akşam — 2. Checkpoint Kumsal; akşam gözlüğü çıkarır!)
//  + Final: Zelda'nın Sahildeki Kendi Yeri & Sesli Telefon Görüşmesi (Doğal Kayalıklar, Yıldızlı Gece & Yakamoz)

export const level4 = {
  id: 4,
  title: "Denizkızı'nın Yazı",
  subtitle: 'Temmuz 2026 • Sinop Sahili, Kano & Yıldızlı Gece',
  character: 'zelda',
  characterAccessory: 'sunglasses',
  sunglassesEndX: 4165, // Gün batımı/yarasalar başladığında Zelda güneş gözlüğünü çıkarır!
  allowCharacterSwitch: false,
  bgmMode: 'summer',
  zoneBgm: [
    { startX: 0, mode: 'summer' },
    { startX: 5860, mode: 'sinop_night' },
  ],
  width: 6520,
  spawn: { x: 86, y: 372 },

  introBubble: 'Ohh sonunda Sinop ya, deniz kenarında oturmak bile yetiyor!',
  hurtLines: ['Ya yine arı geldi üstüme, bi rahat bırakın!'],
  respawnLines: ['Bi dur ya hemen geliyorum!', 'Off şanssızlık, bi daha deneyelim'],
  winBubble: 'Kapatma biraz daha konuşalım ✨',

  // Tek ve pürüzsüz gökyüzü geçişi (Güneş ufukta batar -> ardından Ay tek başına yükselir, asla çift daire olmaz!)
  zones: [
    {
      startX: 0,
      skyTop: '#2498e6',
      skyMid: '#68cbf5',
      skyBottom: '#c9f2ff',
      hillFar: '#4c9e82',
      hillNear: '#3b8c6e',
      seaColor: 'rgba(18, 145, 198, 0.85)',
      platformBody: '#d9c7a6',
      platformTop: '#fff5e0',
      platformBorder: '#9b7f5e',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.14,
      starsAlpha: 0,
      moonAlpha: 0,
      sunAlpha: 1,
      sunYRatio: 0.16,
      seaAlpha: 0.92,
      sinopHillsAlpha: 1,
      lighthouseAlpha: 1,
      kayakWaterAlpha: 0,
      moonYakamozAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      startX: 2220,
      blendWidth: 320,
      skyTop: '#2e9ee0',
      skyMid: '#8ad4ec',
      skyBottom: '#ffe6ad',
      hillFar: '#4f9c88',
      hillNear: '#3e867a',
      seaColor: 'rgba(14, 165, 196, 0.88)',
      platformBody: '#b6895b',
      platformTop: '#e0b889',
      platformBorder: '#6e4c2e',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.24,
      starsAlpha: 0,
      moonAlpha: 0,
      sunAlpha: 1,
      sunYRatio: 0.34,
      seaAlpha: 0,
      sinopHillsAlpha: 0.9,
      lighthouseAlpha: 0.82,
      kayakWaterAlpha: 1,
      moonYakamozAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      startX: 4180,
      blendWidth: 360,
      skyTop: '#3c2a6e',
      skyMid: '#cc607c',
      skyBottom: '#ffab6e',
      hillFar: '#52366d',
      hillNear: '#3f2854',
      seaColor: 'rgba(72, 50, 108, 0.78)',
      platformBody: '#c9936b',
      platformTop: '#f3c396',
      platformBorder: '#7c4e36',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.45,
      starsAlpha: 0.36,
      moonAlpha: 0, // Güneş batarken henüz Ay çıkmaz -> asla çift güneş görünmez!
      sunAlpha: 0.78,
      sunYRatio: 0.64,
      seaAlpha: 0.86,
      sinopHillsAlpha: 0.78,
      lighthouseAlpha: 0.22,
      kayakWaterAlpha: 0,
      moonYakamozAlpha: 0,
      firefliesAlpha: 0.18,
    },
    {
      startX: 5790,
      blendWidth: 360,
      skyTop: '#0a1430',
      skyMid: '#162857',
      skyBottom: '#264175',
      hillFar: '#14244a',
      hillNear: '#0e1b38',
      seaColor: 'rgba(14, 34, 74, 0.95)',
      platformBody: '#384664',
      platformTop: '#56698e',
      platformBorder: '#242e44',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0, // Gece sahnesinde gündüzden kalma sarı hale izi sıfır!
      starsAlpha: 1,
      moonAlpha: 1, // Güneş tamamen batar, tek ve pırıl pırıl bir Dolunay yükselir!
      sunAlpha: 0,
      sunYRatio: 0.95,
      seaAlpha: 0.96,
      sinopHillsAlpha: 0.62,
      lighthouseAlpha: 0,
      kayakWaterAlpha: 0,
      moonYakamozAlpha: 1,
      firefliesAlpha: 0.62,
    },
  ],

  // 2. Bölge Dalgalı Kano Etabı sınırları (game.js & renderer_level4.js ortak kullanır)
  kayakZone: {
    startX: 2265,
    endX: 4155,
  },
  bikeEndX: 2085, // İskele girişinde bisiklet park edilir, kano eşyası alınıp iskeleye geçilir

  // Zemin ve bölgeye özel platformlar (KOVA WAFFLE tabelası %100 açık ve okunaklı!)
  platforms: [
    // --- 1. BÖLGE: Sinop Sahil Yolu, Aydın & Zengin Bisiklet Turu ---
    { x: 0, y: 372, w: 1260, h: 110, style: 'sinop_promenade' },
    { x: 540, y: 292, w: 110, h: 20, oneWay: true, style: 'beach_umbrella', umbrellaColor: '#ff7b89' },

    // Bisiklet engelleri: sahil kasaları & açık plaj şemsiyeleri
    { x: 860, y: 334, w: 46, h: 38, oneWay: true, style: 'beach_crate' },
    { x: 960, y: 290, w: 114, h: 20, oneWay: true, style: 'beach_umbrella', umbrellaColor: '#38bdf8' },
    // Sarı şemsiye KOVA WAFFLE standının solunda (tabelayı hiç kapatmaz!)
    { x: 1125, y: 266, w: 120, h: 20, oneWay: true, style: 'beach_umbrella', umbrellaColor: '#fbbf24' },

    // Kova Waffle standı açık alanı & bisikletle sahil devamı
    { x: 1320, y: 372, w: 500, h: 110, style: 'sinop_promenade' },
    { x: 1478, y: 334, w: 46, h: 38, oneWay: true, style: 'beach_crate' },
    { x: 1565, y: 284, w: 118, h: 20, oneWay: true, style: 'beach_umbrella', umbrellaColor: '#f472b6' },
    { x: 1695, y: 334, w: 46, h: 38, oneWay: true, style: 'beach_crate' },

    // Bisiklet sonu (Kano Rafı) & Ahşap İskele girişi (1. Checkpoint)
    { x: 1885, y: 372, w: 215, h: 110, style: 'sinop_promenade' },
    { x: 2095, y: 372, w: 175, h: 110, style: 'sinop_pier' },

    // --- 2. BÖLGE (x: 2265..4155): Dalgalı Turkuaz Su (Zelda kanoda dalga üstünde kayar!) ---

    // --- 3. BÖLGE: Gün Batımı Kumsalı, Kumpir & "Hoşt!" Yarasası ---
    { x: 4155, y: 372, w: 695, h: 110, style: 'sunset_sand' },
    { x: 4460, y: 296, w: 112, h: 18, oneWay: true, style: 'beach_deck' },
    { x: 4680, y: 264, w: 116, h: 18, oneWay: true, style: 'beach_deck' },

    // Kumsal arası küçük koy & Kumpir terası
    { x: 4930, y: 372, w: 465, h: 110, style: 'sunset_sand' },
    { x: 5055, y: 266, w: 122, h: 18, oneWay: true, style: 'beach_deck' },

    // Son gün batımı kumsalı -> Zelda'nın sahildeki kendi yeri (doğal katmanlı deniz kayalıkları)
    { x: 5470, y: 372, w: 410, h: 110, style: 'sunset_sand' },
    { x: 5585, y: 292, w: 112, h: 18, oneWay: true, style: 'beach_deck' },
    { x: 5875, y: 372, w: 645, h: 110, style: 'quiet_rock' },
  ],

  // Süsler & sahil atmosfer detayları
  props: [
    { type: 'sinop_sign', x: 175, y: 372, lines: ['SİNOP SAHİLİ', 'Hoş Geldin ☀️'] },
    { type: 'beach_palm', x: 255, y: 372 },
    { type: 'beach_chair', x: 465, y: 372, color: '#38bdf8' },
    { type: 'beach_palm', x: 685, y: 372 },
    { type: 'beach_palm', x: 1110, y: 372 },
    { type: 'beach_chair', x: 1525, y: 372, color: '#fbbf24' },
    { type: 'beach_palm', x: 1795, y: 372 },
    { type: 'sinop_sign', x: 1965, y: 372, lines: ['KANO İSKELESİ', 'Kanonu Al & Açıl 🛶'] },
    // İskele girişinde şık ahşap Kano Askısı / Rafı (objeler/kano.png tam bunun üstünde!)
    { type: 'kayak_rack', x: 2045, y: 372 },

    // Gün batımı kumsalı süsleri
    { type: 'beached_kayak', x: 4195, y: 372 },
    { type: 'beach_lantern', x: 4320, y: 372 },
    { type: 'beach_palm', x: 4590, y: 372 },
    { type: 'beach_lantern', x: 4780, y: 372 },
    { type: 'beach_lantern', x: 5005, y: 372 },
    { type: 'beach_palm', x: 5320, y: 372 },
    { type: 'beach_lantern', x: 5530, y: 372 },
    { type: 'beach_lantern', x: 5790, y: 372 },
  ],

  // Sahil yapıları & final mekanı
  landmarks: [
    { type: 'sinop_waffle_stand', x: 1335, y: 372 },
    { type: 'sinop_kumpir_hut', x: 5185, y: 372 },
    { type: 'zelda_seaside_spot', x: 6040, y: 372 },
  ],

  // Etkileşimli objeler: Gerçek yüzlü Aydın NPC, Sahil Bisikleti, Kum Rampaları, Ahşap Tümsekler & Kano İskelesi
  interactives: [
    {
      type: 'npc_aydin',
      x: 335,
      y: 372,
      lines: ['Abla bak!', 'Abla şuna bak!', 'Abla nereye gidiyon?!'],
    },
    {
      type: 'bike_pickup',
      x: 735,
      y: 372,
      w: 62,
      h: 48,
    },
    // Bisiklete özel küçük kum rampaları & ahşap sahil tümsekleri!
    {
      type: 'beach_bump',
      variant: 'sand_ramp',
      x: 912,
      y: 372,
      w: 60,
      h: 20,
      boost: -615,
    },
    {
      type: 'beach_bump',
      variant: 'wood_bump',
      x: 1085,
      y: 372,
      w: 58,
      h: 18,
      boost: -665,
    },
    {
      type: 'beach_bump',
      variant: 'sand_ramp',
      x: 1210,
      y: 372,
      w: 58,
      h: 20,
      boost: -630,
    },
    {
      type: 'beach_bump',
      variant: 'wood_bump',
      x: 1755,
      y: 372,
      w: 58,
      h: 18,
      boost: -655,
    },
    // Ahşap iskelede Kano biniş noktası
    {
      type: 'kayak_dock',
      x: 2220,
      y: 372,
      w: 56,
      h: 44,
    },
  ],

  // Düşmanlar & engeller: Sinirli Yaz Arıları, Şamandıralar, Kayalıklar, Şirin Martılar & "Hoşt!" Yarasaları
  hazards: [
    // 1. Bölge — Sinirli Yaz Arıları
    {
      type: 'summer_bee',
      x: 1035,
      y: 304,
      w: 34,
      h: 28,
      motion: 'float',
      ampY: 22,
      ampX: 28,
      freq: 2.8,
      phase: 0.4,
      hurtMessage: 'Ya yine arı geldi üstüme, bi rahat bırakın!',
    },
    {
      type: 'summer_bee',
      x: 1510,
      y: 282,
      w: 34,
      h: 28,
      motion: 'float',
      ampY: 22,
      ampX: 38,
      freq: 2.5,
      phase: 1.5,
      hurtMessage: 'Ya yine arı geldi üstüme, bi rahat bırakın!',
    },
    {
      type: 'summer_bee',
      x: 1665,
      y: 256,
      w: 34,
      h: 28,
      motion: 'float',
      ampY: 24,
      ampX: 32,
      freq: 2.9,
      phase: 2.4,
      hurtMessage: 'Ya yine arı geldi üstüme, bi rahat bırakın!',
    },

    // 2. Bölge — Turkuaz Sularda Kano Engelleri (Şamandıralar, Kayalıklar, Arı & Süzülen Martılar)
    {
      type: 'buoy',
      x: 2565,
      y: 330,
      w: 32,
      h: 36,
      motion: 'wave_float',
      hurtMessage: 'Şamandıraya çarptık ya, dikkat!',
    },
    {
      type: 'sea_rock',
      x: 2835,
      y: 332,
      w: 44,
      h: 34,
      motion: 'static',
      hurtMessage: 'Kayalığa sürttüm ya, aman kano!',
    },
    {
      type: 'summer_bee',
      x: 3015,
      y: 268,
      w: 34,
      h: 28,
      motion: 'float',
      ampY: 20,
      ampX: 42,
      freq: 2.7,
      phase: 0.9,
      hurtMessage: 'Ya yine arı geldi üstüme, bi rahat bırakın!',
    },
    {
      type: 'buoy',
      x: 3165,
      y: 330,
      w: 32,
      h: 36,
      motion: 'wave_float',
      hurtMessage: 'Şamandıraya çarptık ya, dikkat!',
    },
    {
      type: 'sea_rock',
      x: 3455,
      y: 332,
      w: 44,
      h: 34,
      motion: 'static',
      hurtMessage: 'Kayalığa sürttüm ya, aman kano!',
    },
    {
      type: 'seagull',
      x: 3625,
      y: 248,
      w: 46,
      h: 26,
      motion: 'patrol',
      minX: 3530,
      maxX: 3775,
      speed: 96,
      bobAmp: 12,
      hurtMessage: 'Martı neredeyse kafama konacaktı ya!',
    },
    {
      type: 'buoy',
      x: 3845,
      y: 330,
      w: 32,
      h: 36,
      motion: 'wave_float',
      hurtMessage: 'Şamandıraya çarptık ya, dikkat!',
    },
    {
      type: 'seagull',
      x: 3990,
      y: 258,
      w: 46,
      h: 26,
      motion: 'patrol',
      minX: 3905,
      maxX: 4120,
      speed: 90,
      bobAmp: 10,
      hurtMessage: 'Martı neredeyse kafama konacaktı ya!',
    },

    // 3. Bölge — Gün Batımı "Hoşt!" Yarasaları (final sahnesinde uçup giderler!)
    {
      type: 'sunset_bat',
      x: 4545,
      y: 215,
      w: 40,
      h: 28,
      motion: 'bat_swoop',
      diveDepth: 110,
      swoopSpan: 85,
      freq: 1.9,
      phase: 0.2,
      hurtMessage: 'Ayy üstüme geldi ya, hoşt git şurdan!',
    },
    {
      type: 'sunset_bat',
      x: 4865,
      y: 205,
      w: 40,
      h: 28,
      motion: 'bat_swoop',
      diveDepth: 114,
      swoopSpan: 88,
      freq: 2.05,
      phase: 1.4,
      hurtMessage: 'Ayy üstüme geldi ya, hoşt git şurdan!',
    },
    {
      type: 'sunset_bat',
      x: 5295,
      y: 212,
      w: 40,
      h: 28,
      motion: 'bat_swoop',
      diveDepth: 110,
      swoopSpan: 84,
      freq: 2.1,
      phase: 2.3,
      hurtMessage: 'Ayy üstüme geldi ya, hoşt git şurdan!',
    },
    {
      type: 'sunset_bat',
      x: 5625,
      y: 208,
      w: 40,
      h: 28,
      motion: 'bat_swoop',
      diveDepth: 106,
      swoopSpan: 76,
      freq: 1.95,
      phase: 0.8,
      hurtMessage: 'Ayy üstüme geldi ya, hoşt git şurdan!',
    },
  ],

  // 2 Kontrol Noktası (Ahşap İskele & Gün Batımı Kumsalı)
  checkpoints: [
    {
      x: 2165,
      y: 372,
      message: 'İskeleye geldik, şimdi kano zamanı! 🛶',
    },
    {
      x: 4235,
      y: 372,
      message: 'Gün batımı harika olmuşş 🌅',
    },
  ],

  // Hikaye baloncuğu ve Enes'ten gelen mini mesaj tetikleyicileri
  triggers: [
    {
      x: 415,
      text: 'Aydın bi sus ya, başımda balon sektirip duruyor, imdat!',
      duration: 3.1,
    },
    {
      x: 2940,
      enesDm: {
        sender: 'Enes • Mesaj',
        text: 'Askımm yine sudasın, yüzme bilmeyen Bolulu olarak izliyorum işte',
        expression: 'mutlu',
        duration: 3.3,
      },
      followUp: {
        delay: 3.35,
        text: 'Gelince öğreticem sana merak etme!',
        duration: 2.7,
      },
    },
    {
      x: 5915,
      text: 'Sonunda kendi yerime geldim, ne sakin burası...',
      duration: 2.8,
    },
  ],

  // Toplanabilir yaz puanları + 3 Özel Anı Objesi (Kova Waffle, Kano Rafında Kano, Kumpir)
  collectibles: [
    // 1. Bölge — Sahil yolu & Bisiklet
    { type: 'star_coin', x: 240, y: 326, points: 10 },
    { type: 'heart', x: 565, y: 248, points: 10, color: '#ff8eb3' },
    { type: 'heart', x: 615, y: 248, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 882, y: 282, points: 10 },
    { type: 'star_coin', x: 980, y: 240, points: 10 },
    { type: 'star_coin', x: 1030, y: 234, points: 10 },

    // 1. ÖZEL ANI OBJESİ: Kova Waffle (objeler/kova_waffle.png — sarı şemsiyenin üstünde, tabela %100 açık!)
    {
      type: 'memory',
      kind: 'kova_waffle',
      assetKey: 'kova_waffle',
      icon: '🧇',
      title: 'Kova Waffle',
      note: 'Kova waffle görünce dayanamadım valla, en sevdiğim!',
      x: 1185,
      y: 214,
    },

    { type: 'star_coin', x: 1395, y: 322, points: 10 },
    { type: 'heart', x: 1595, y: 238, points: 10, color: '#ff8eb3' },
    { type: 'heart', x: 1645, y: 238, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 1835, y: 266, points: 10 },

    // 2. ÖZEL ANI OBJESİ: Kano (objeler/kano.png — tam iskele girişindeki Kano Rafı üzerinde!)
    {
      type: 'memory',
      kind: 'sinop_kano',
      assetKey: 'kano',
      icon: '🛶',
      title: 'Sinop Kano',
      note: "Sinop'ta dalgaların üstünde kano keyfi!",
      collectBubble: 'Kano eşyasını aldım, şimdi dalgalara açılma zamanı!',
      x: 2045,
      y: 306,
    },

    // 2. Bölge — Kano & Dalgalar (büyük dalga tepesinde zıplama ödül yayı!)
    { type: 'drop', x: 2440, y: 274, points: 10 },
    { type: 'star_coin', x: 2575, y: 232, points: 10 },
    { type: 'drop', x: 2710, y: 276, points: 10 },
    { type: 'star_coin', x: 2855, y: 236, points: 10 },
    { type: 'heart', x: 3175, y: 230, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 3275, y: 214, points: 15 },
    { type: 'heart', x: 3320, y: 186, points: 20, color: '#ffd55a' },
    { type: 'star_coin', x: 3365, y: 214, points: 15 },
    { type: 'drop', x: 3470, y: 234, points: 10 },
    { type: 'star_coin', x: 3730, y: 268, points: 10 },
    { type: 'star_coin', x: 3860, y: 232, points: 10 },
    { type: 'heart', x: 4070, y: 274, points: 10, color: '#ffd55a' },

    // 3. Bölge — Gün Batımı Kumsalı & Yarasalar
    { type: 'heart', x: 4510, y: 252, points: 10, color: '#ff9f68' },
    { type: 'star_coin', x: 4725, y: 220, points: 10 },
    { type: 'star_coin', x: 4770, y: 220, points: 10 },

    // 3. ÖZEL ANI OBJESİ: Kumpir (objeler/kumpir.png)
    {
      type: 'memory',
      kind: 'sinop_kumpir',
      assetKey: 'kumpir',
      icon: '🥔',
      title: 'Sahil Kumpiri',
      note: 'Yazın yediğim kaçıncı kumpir bilmiyorum ama baya iyiydi!',
      x: 5115,
      y: 214,
    },

    { type: 'heart', x: 5415, y: 286, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 5635, y: 248, points: 10 },
    { type: 'star_coin', x: 5790, y: 320, points: 10 },
  ],

  // Final: Zelda'nın Sahildeki Kendi Yeri & Normal Sesli Telefon Görüşmesi!
  phoneFinale: {
    triggerX: 6135,
    seatX: 6208,
    groundY: 372,
    callerName: 'Enes',
    dialogue: [
      {
        speaker: 'enes',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Alo askımm napıyorsunn, yine kendi yerine mi geçtin?',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Heee geldim oturdum denizi izliyorum. Bugün kanoya bindim, arılardan kaçtım, az önce de yarasaya hoşt dedim ya',
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Yarasaya hoşt mu dedin, senden beklenir valla 😄 kumpir de yedin mi bari?',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Yedim tabi, bi de kova waffle... Keşke sen de burda olsaydın ya',
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Az kaldı bitanem, ben de seni çok özledim, gelince bol bol gezeriz',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Tamamdırr bekliyorum seni, kapatma biraz daha konuşalım',
      },
    ],
  },

  goal: null,
  endDialogue: [],
};
