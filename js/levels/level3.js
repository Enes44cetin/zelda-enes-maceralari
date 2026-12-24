// 3. Bölüm: "DÜFEST & 4 Haziran" (Tamamen Yenilenmiş Özgün Oynanış!)
// Oynanabilir karakter: Enes (siyah sweatshirt & siyah pantolon, 3 fok balığı canı).
// Müzik: Canlı bahar/festival melodisi ('festival') -> Otobüs yarışında hızlanır ('race').
//
// 3 Bölge:
//   1. Düzce Kampüsü (Aydınlık Bahar Gündüzü — Zamanlamalı Fıskiyeler & Uyuyan Kediler, Hatmi Çayı Termosu)
//   2. DÜFEST Meydanı (Gün Batımı — Kırmızı Balonla Süzülme, Ritmik Konser Hoparlörleri, Yuvarlanan Zorb, Prenses Salih, Kırmızı Kalpli Balon)
//   3. Bolu Dağı Tüneli & "Sinop vs. Bolu" Paralel Otobüs Yarışı (F1 Start, Muavin Tavan Kapağı, Fok Balığı Figürü, Zelda Nitro Zaferi) -> Düzce Otogarı Kavuşması

export const level3 = {
  id: 3,
  title: 'DÜFEST & 4 Haziran',
  character: 'enes',
  allowCharacterSwitch: false,
  bgmMode: 'festival',
  width: 5560,
  spawn: { x: 75, y: 372 },

  introBubble: "Hadi bakalım, DÜFEST'e yetişmem lazımm!",
  hurtLines: ['Eyvah, dikkat etmeliyim!'],
  respawnLines: ['Yine nazar değdirdim ya!', 'Pardon askımm, hemen geliyorum!'],
  winBubble: 'Sonunda geldim bitanemm! ❤️',

  // Yumuşak, geniş gradyanlı gökyüzü geçişleri (gün batımı -> Haziran gündüzü Bolu Tüneli içinde akar!)
  zones: [
    {
      name: 'duzce_campus',
      startX: 0,
      skyTop: '#4ea8de',
      skyMid: '#8ad4f5',
      skyBottom: '#d8f3ff',
      hillFar: '#7ec99b',
      hillNear: '#58b37c',
      seaColor: 'rgba(88, 179, 124, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0,
      housesAlpha: 0,
      starsAlpha: 0,
      sunAlpha: 0.95,
      sunYRatio: 0.18,
      campusAlpha: 0.95,
      mountainsAlpha: 0,
      seaAlpha: 0,
    },
    {
      name: 'dufest_sunset',
      startX: 1760,
      blendWidth: 720,
      skyTop: '#4d417a',
      skyMid: '#d9767a',
      skyBottom: '#ffc085',
      hillFar: '#6b4c73',
      hillNear: '#4c3859',
      seaColor: 'rgba(0, 0, 0, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.72,
      housesAlpha: 0,
      starsAlpha: 0.28,
      sunAlpha: 0.88,
      sunYRatio: 0.42,
      campusAlpha: 0.22,
      mountainsAlpha: 0,
      seaAlpha: 0,
    },
    {
      name: 'bolu_duzce_june',
      startX: 3920,
      blendWidth: 680,
      skyTop: '#3898d8',
      skyMid: '#7bcdf5',
      skyBottom: '#d9f4ff',
      hillFar: '#5ca986',
      hillNear: '#458f6e',
      seaColor: 'rgba(0, 0, 0, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0,
      housesAlpha: 0,
      starsAlpha: 0,
      sunAlpha: 1,
      sunYRatio: 0.17,
      campusAlpha: 0,
      mountainsAlpha: 0.96,
      seaAlpha: 0,
    },
  ],

  // Arka plan yapıları: Düzce Üniversitesi giriş kemeri, DÜFEST sahnesi, bayraklar, ışık zincirleri,
  // stantlar, çıkma teklifi balonları, uzun Bolu Dağı Tüneli, modern Düzce Otogarı
  landmarks: [
    { type: 'university_gate', x: 18, y: 372 },
    { type: 'bunting', x1: 1740, y1: 108, x2: 2140, y2: 118 },
    { type: 'string_lights', x1: 1760, y1: 146, x2: 2080, y2: 152 },
    { type: 'festival_booth', x: 1800, y: 372, color: '#ff8e7e', label: 'KAHVE' },
    { type: 'dufest_stage', x: 2080, y: 372 },
    { type: 'bunting', x1: 2440, y1: 104, x2: 2940, y2: 114 },
    { type: 'string_lights', x1: 2820, y1: 138, x2: 3260, y2: 146 },
    { type: 'proposal_spot', x: 3020, y: 372 },
    { type: 'festival_booth', x: 3115, y: 372, color: '#5fb4f2', label: 'DÜFEST' },
    { type: 'bunting', x1: 2940, y1: 114, x2: 3560, y2: 106 },

    // Estetik ve uzun hissedilir Bolu Dağı Tüneli (gün batımından güneşli Haziran'a geçiş!)
    { type: 'bolu_tunnel', x: 3630, y: 372, w: 520 },

    // Sıcak, modern ve temiz yerleşimli Düzce Otogarı
    { type: 'duzce_terminal', x: 5100, y: 372 },
  ],

  // Ön-arka plan çevre detayları
  props: [
    // Kampüs ağaçları, banklar & kampüs sokak lambaları
    { type: 'streetlamp', x: 222, y: 372, dayOff: true },
    { type: 'bench', x: 295, y: 372 },
    { type: 'campus_tree', x: 560, y: 372 },
    { type: 'streetlamp', x: 785, y: 372, dayOff: true },
    { type: 'campus_tree', x: 935, y: 372 },
    { type: 'bench', x: 1245, y: 372 },
    { type: 'streetlamp', x: 1360, y: 372, dayOff: true },
    { type: 'campus_tree', x: 1580, y: 372 },

    // Festival sıcak lambaları
    { type: 'streetlamp', x: 1755, y: 372, alwaysLit: true },
    { type: 'streetlamp', x: 2865, y: 372, alwaysLit: true },
    { type: 'streetlamp', x: 3525, y: 372, alwaysLit: true },

    // Otoyol yarış tabelası (tünel yanındaki gereksiz ikinci tünel tabelası kaldırıldı!)
    { type: 'highway_sign', x: 4205, y: 372, lines: ['DÜZCE', 'OTOBÜS YARIŞI 🏁'] },
    { type: 'campus_tree', x: 5045, y: 372 },
  ],

  // 3. Bölüme Özel Platformlar (2. bölümdeki tente/kopya bloklar tamamen kaldırıldı!)
  platforms: [
    // --- 1. BÖLGE: DÜZCE KAMPÜSÜ (0 -> 1720) ---
    { x: 0, y: 372, w: 660, h: 120, style: 'campus_path' },
    { x: 275, y: 292, w: 125, h: 18, oneWay: true, style: 'campus_bench_plat' },
    { x: 470, y: 248, w: 125, h: 18, oneWay: true, style: 'campus_canopy' },

    // Kampüs orta alanı + 1. Özel Obje (Hatmi Çayı Termosu)
    { x: 750, y: 372, w: 635, h: 120, style: 'campus_path' },
    { x: 960, y: 286, w: 120, h: 18, oneWay: true, style: 'stone_ledge' },
    { x: 1065, y: 206, w: 130, h: 20, oneWay: true, style: 'campus_canopy' },

    // Kampüs çıkışı + 1. Checkpoint
    { x: 1470, y: 332, w: 115, h: 18, oneWay: true, style: 'campus_bench_plat' },
    { x: 1625, y: 372, w: 465, h: 120, style: 'festival_ground' },

    // --- 2. BÖLGE: DÜFEST MEYDANI (1720 -> 3620) ---
    // Zorb yuvarlanma alanı & sahne iskelesi
    { x: 2105, y: 372, w: 375, h: 120, style: 'festival_ground' },
    { x: 2235, y: 284, w: 135, h: 24, oneWay: true, style: 'festival_scaffold' },

    // --- KIRMIZI KALPLİ BALONLA SÜZÜLME BOŞLUĞU (x: 2480 -> 2835) ---
    // (Enes kırmızı kalpli balonlara tutunarak bu 355px'lik geniş festival boşluğunu süzülerek geçer!)

    // Ritmik Konser Hoparlörü & Çıkma Teklifi Alanı + Yüksek Işık Truss'ı (Kırmızı Kalpli Balon objesi!)
    { x: 2835, y: 372, w: 345, h: 120, style: 'festival_ground' },
    { x: 2945, y: 182, w: 155, h: 18, oneWay: true, style: 'light_truss' },

    // Festival son düzlüğü (2. Yuvarlanan Zorb Topu + sahne iskelesi)
    { x: 3215, y: 372, w: 415, h: 120, style: 'festival_ground' },
    { x: 3325, y: 284, w: 135, h: 24, oneWay: true, style: 'festival_scaffold' },

    // --- 3. BÖLGE: BOLU DAĞI TÜNELİ -> 2. CHECKPOINT -> OTOBÜS YARIŞI -> DÜZCE OTOGARI ---
    // Bolu Dağı Tüneli & Yarış Başlangıç Peronu (Enes buradan BOLU • DÜZCE otobüsünün tavanına atlar!)
    { x: 3630, y: 372, w: 990, h: 120, style: 'highway_road' },

    // Düzce Otogarı Final Meydanı (Yarış bitince otobüs buraya yanaşır, Enes inip Zelda'ya kavuşur!)
    { x: 4815, y: 372, w: 745, h: 120, style: 'city_sidewalk' },
  ],

  // 2 Adet Kontrol Noktası
  checkpoints: [
    {
      x: 1685,
      y: 372,
      message: "1. Kontrol Noktası! DÜFEST ışıklarına geldik! 🎪",
    },
    {
      x: 4235,
      y: 372,
      message: '2. Kontrol Noktası! İlerideki otobüsün tavanına atla, yarış başlıyor! 🏁',
    },
  ],

  // Etkileşimli Mekanikler:
  // - 1. Bölge: Zamanlamalı Kampüs Fıskiyeleri & Uyuyan Kampüs Kedileri
  // - 2. Bölge: Prenses Salih NPC, Kırmızı Kalpli Süzülme Balonları, Ritmik Konser Hoparlörü
  interactives: [
    // Kampüs Kedileri
    {
      type: 'sleeping_cat',
      x: 245,
      y: 372,
      w: 40,
      color: '#f4a261',
      stripeColor: '#c96f2d',
      message: 'Pardon pisi pisi!',
    },
    {
      type: 'sleeping_cat',
      x: 845,
      y: 372,
      w: 40,
      color: '#94a3b8',
      stripeColor: '#64748b',
      message: 'Pardon pisi pisi!',
    },
    {
      type: 'sleeping_cat',
      x: 1205,
      y: 372,
      w: 40,
      color: '#e9a87c',
      stripeColor: '#b56a38',
      message: 'Pardon pisi pisi!',
    },

    // Zamanlamalı Kampüs Fıskiyeleri (fışkırmadan önce titreyen damlacık uyarısı verir!)
    {
      type: 'fountain',
      x: 420,
      y: 372,
      w: 30,
      jetHeight: 108,
      period: 3.2,
      phase: 0.2,
      hurtMessage: 'Islandım ya, tam da DÜFEST öncesi!',
    },
    {
      type: 'fountain',
      x: 1015,
      y: 372,
      w: 30,
      jetHeight: 108,
      period: 3.1,
      phase: 1.5,
      hurtMessage: 'Islandım ya, tam da DÜFEST öncesi!',
    },
    {
      type: 'fountain',
      x: 1315,
      y: 372,
      w: 30,
      jetHeight: 104,
      period: 3.0,
      phase: 0.7,
      hurtMessage: 'Islandım ya, tam da DÜFEST öncesi!',
    },

    // DÜFEST Yan Karakter: Toza Bulanmış Prenses Salih (çakışmayan sırayla konuşur!)
    {
      type: 'npc_salih',
      x: 1965,
      y: 372,
      npcMessage: 'Kanka üstüm başım toz oldu ya, prenses gibi kaldım burda!',
      replyMessage: 'Ah Salih ah, hiç şaşırtmıyorsun!',
    },

    // DÜFEST Kırmızı Kalpli Balonla Süzülme (geniş boşluk üstünde!)
    {
      type: 'glide_balloon',
      x: 2548,
      y: 245,
      maxDuration: 3.5,
      message: 'Kırmızı balonla uçuyorum, çok iyi! 🎈',
    },
    {
      type: 'glide_balloon',
      x: 2718,
      y: 235,
      maxDuration: 3.4,
    },

    // DÜFEST Ritmik Konser Hoparlörü (Bas Zıplatması -> Yüksek Kırmızı Kalpli Balon objesine!)
    {
      type: 'bass_speaker',
      x: 2910,
      y: 312,
      w: 58,
      h: 60,
      boost: -805,
      phase: 0,
      message: 'Baslar fena zıplatıyo! 🔊',
    },
  ],

  // Bölüm Düşmanları (Sadece DÜFEST yuvarlanan Zorb topları — Muavin artık sadece otobüs yarışında!)
  hazards: [
    {
      type: 'zorb_roll',
      motion: 'patrol',
      x: 2245,
      y: 320,
      w: 52,
      h: 52,
      minX: 2120,
      maxX: 2460,
      speed: 96,
      hurtMessage: 'Oha Zorb topu çarptı!',
    },
    {
      type: 'zorb_roll',
      motion: 'patrol',
      x: 3340,
      y: 320,
      w: 52,
      h: 52,
      minX: 3230,
      maxX: 3595,
      speed: 105,
      hurtMessage: 'Oha Zorb topu çarptı!',
    },
  ],

  // 3. Bölge Yıldız Etabı: "Sinop vs. Bolu" Paralel Otobüs Yarışı!
  // (3. Özel Obje olan objeler/fok_baligi.png yarış sırasında yıldız yayıyla birlikte gelir!)
  busRace: {
    startX: 4325,
    endX: 4845,
    roofY: 318,
    busW: 245,
    duration: 16.5,
  },

  collectibles: [
    // Kampüs yıldızları, kalpleri & müzik notaları
    { type: 'star_coin', x: 185, y: 332, points: 10 },
    { type: 'star_coin', x: 315, y: 250, points: 10 },
    { type: 'note', x: 360, y: 248, points: 10, color: '#c77dff' },
    { type: 'heart', x: 515, y: 206, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 560, y: 206, points: 10 },
    { type: 'star_coin', x: 678, y: 294, points: 10 },
    { type: 'heart', x: 712, y: 276, points: 10, color: '#6ec4ff' },
    { type: 'star_coin', x: 1525, y: 288, points: 10 },

    // DÜFEST müzik notaları, kalpleri & balonla süzülme yayı
    { type: 'note', x: 1845, y: 326, points: 10, color: '#ff8eb3' },
    { type: 'note', x: 2275, y: 242, points: 10, color: '#c77dff' },
    { type: 'heart', x: 2325, y: 242, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 2625, y: 226, points: 10 },
    { type: 'heart', x: 2665, y: 212, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 2785, y: 234, points: 10 },
    { type: 'note', x: 3365, y: 242, points: 10, color: '#ffd55a' },
    { type: 'star_coin', x: 3415, y: 242, points: 10 },

    // Bolu Dağı Tüneli içi parlayan yıldızlar
    { type: 'star_coin', x: 3790, y: 328, points: 10 },
    { type: 'star_coin', x: 3890, y: 328, points: 10 },
    { type: 'star_coin', x: 3990, y: 328, points: 10 },

    // --- 1. & 2. ÖZEL ANI YILDIZI (3. Özel Obje: fok_baligi.png otobüs yarışında gelir!) ---
    {
      type: 'memory',
      kind: 'thermos',
      assetKey: 'hatmi_cayi',
      icon: '🫖',
      title: 'Hatmi Çayı Termosu',
      note: 'Boğazına iyi gelsin diye, sıcacık hatmi çayı!',
      x: 1130,
      y: 158,
    },
    {
      type: 'memory',
      kind: 'balloon',
      assetKey: 'kalpli_balon',
      icon: '🎈',
      title: 'Kırmızı Kalpli Balon',
      note: 'DÜFEST 2. gün... O kırmızı kalpli balon!',
      x: 3022,
      y: 134,
    },
  ],

  // Otobüs yarışı sırasında dinamik doğan 3. özel anı objesi (Anı Defteri & Önizleme Kartı için)
  extraMemories: [
    {
      type: 'memory',
      kind: 'seal',
      assetKey: 'fok_baligi',
      icon: '🦭',
      title: 'Fok Balığı Figürü',
      note: "4 Haziran'ın imzası! 🦭",
    },
  ],

  triggers: [
    {
      x: 2855,
      text: 'DÜFEST 2. gün... Kalbim yerinden çıkıcak ya!',
      duration: 3.1,
    },
    {
      x: 3660,
      text: 'Bolu Dağı Tüneli! Güneşli Haziran otoyoluna çıkıyoruz 🏔️',
      duration: 2.8,
    },
  ],

  // Bölüm Sonu Sahnesi — Düzce Otogarı'nda 4 Haziran Kavuşması
  // Zelda sağ tarafta (x: 5418) el sallıyor, PERON 3 yazısı solunda (x: 5331) tertemiz görünüyor!
  finale: {
    celebrationStyle: 'june4',
    npc: { charId: 'zelda', x: 5418, y: 372, facing: -1, expression: 'normal' },
  },

  goal: {
    x: 5335,
    y: 280,
    w: 110,
    h: 95,
  },

  // Güncellenmiş 4 Haziran Kavuşma Diyaloğu (metinler birebir korunmuştur!)
  endDialogue: [
    {
      speaker: 'zelda',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'Sonunda geldin askımm, ben çoktan geldim bekliyorum 😝',
    },
    {
      speaker: 'enes',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'Şoför Max Verstappen gibi sürdü ama yine yetişemedik! Çok özledim bitanemm',
    },
    {
      speaker: 'zelda',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'Yaaa askımm Eşekk ederimm 🦭❤️',
    },
    {
      speaker: 'enes',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'İcaa ederimm bitanemm ❤️',
    },
  ],
};
