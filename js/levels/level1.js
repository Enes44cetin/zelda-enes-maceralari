// 1. Bölüm: "İlk Buluşma" (21–30 Nisan — Yenilenmiş Indie Sürüm!)
// Oynanabilir karakter: Enes (siyah sweatshirt & siyah pantolon, 3 fok balığı canı).
// Müzik: 1. Bölüme özel sıcak Nisan akşamı melodisi ('april') -> İstanbul yürüyüşü ('istanbul')
//        -> Mackbear kafe ara sahnesi ('mackbear') -> Yıldızlı gece yurt yolu ('april').
//
// 3 Bölge + Mackbear Ara Sahnesi + Zelda Yoldaş (Follower) Modu:
//   1. Düzce'de İlk Kıvılcım (Taş kaldırım + çimen/ağaçlar, Psikopat Kaz "VAK!",
//      dinamik yaylanan & ✓✓ kayan Instagram DM balonları, 5 samimi "Ortak Yön!",
//      Düzce/Bolu tabelası, Sinop Mantısı Tabağı)
//   2. İstanbul Gezisi: 80 Bin Adım! (Boğaz sahil rıhtımı, ışıklı Boğaz denizi,
//      canlı Ortaköy Kumpircileri & Tezgahları, Gerçek Marmaray Treni, Boğaz Vapuru &
//      Baca Buharı zıplamasıyla Mavi Bileklik, Görkemli Yıldız Sarayı + İlk Story flaş anısı)
//   Ara Sahne — 28 Nisan: Mackbear İlk Buluşma (Ahşap veranda, Mavi Çiçek tesadüfü,
//      18:30->19:15 saat, minik Düzce Belediyesi otobüsü, Zelda inişi & Mackbear diyaloğu)
//   3. Yurtlara Beraber Dönüş (Zelda Yoldaş/Follower modu, beraber yürüyüş sohbeti,
//      SkyView gece uçağı sürprizi, Kız Yurdu vedası -> 30 Nisan WhatsApp Geçidi finali!)

export const level1 = {
  id: 1,
  title: 'İlk Buluşma',
  character: 'enes',
  allowCharacterSwitch: false,
  bgmMode: 'april',
  width: 5860,
  spawn: { x: 75, y: 372 },

  // Bölgeye göre dinamik arka plan müziği
  zoneBgm: [
    { startX: 0, mode: 'april' },
    { startX: 1920, mode: 'istanbul' },
    { startX: 4460, mode: 'april' },
  ],

  // Açılış tanışma kıvılcımı (çakışmayan sırayla akar!)
  introSequence: [
    { delay: 0.2, kind: 'bubble', text: 'selam', duration: 1.45 },
    {
      delay: 1.5,
      kind: 'zelda_dm',
      sender: 'Zelda • DM',
      text: 'selamm',
      expression: 'mutlu',
      duration: 1.85,
    },
    {
      delay: 3.4,
      kind: 'bubble',
      text: 'Hadi bakalım, ortak yön avı başlasın!',
      duration: 2.6,
    },
  ],

  hurtLines: ['Eyvah, dikkat etmeliyim!'],
  respawnLines: ['Bi internet gitti ya kusura bakmaa!', 'Çantayı sıkıştırdım, hemen geliyorum!'],
  winBubble: '30 Nisan... WhatsApp geçidi açıldı! 💚',

  // Yumuşak, geniş gradyanlı gökyüzü, Boğaz denizi ve parallax geçişleri
  zones: [
    {
      name: 'duzce_april_evening',
      startX: 0,
      skyTop: '#1c1b42',
      skyMid: '#372e6b',
      skyBottom: '#6a4c8c',
      hillFar: '#272454',
      hillNear: '#1d1c42',
      seaColor: 'rgba(0, 0, 0, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.24,
      housesAlpha: 0,
      starsAlpha: 0.78,
      sunAlpha: 0,
      sunYRatio: 0.22,
      campusAlpha: 0,
      mountainsAlpha: 0,
      seaAlpha: 0,
      dormsAlpha: 0.96,
      istanbulAlpha: 0,
      bosphorusSeaAlpha: 0,
      firefliesAlpha: 0.22,
    },
    {
      name: 'istanbul_sunset',
      startX: 1980,
      blendWidth: 680,
      skyTop: '#4a336b',
      skyMid: '#cf6b7e',
      skyBottom: '#ffbe82',
      hillFar: '#6b426a',
      hillNear: '#472c52',
      seaColor: 'rgba(0, 0, 0, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.78,
      housesAlpha: 0,
      starsAlpha: 0.22,
      sunAlpha: 0.92,
      sunYRatio: 0.38,
      campusAlpha: 0,
      mountainsAlpha: 0,
      seaAlpha: 0,
      dormsAlpha: 0,
      istanbulAlpha: 1,
      bosphorusSeaAlpha: 1,
      firefliesAlpha: 0,
    },
    {
      name: 'duzce_mackbear_night',
      startX: 4160,
      blendWidth: 620,
      skyTop: '#111a3b',
      skyMid: '#1f2e61',
      skyBottom: '#3c4a7d',
      hillFar: '#1b264d',
      hillNear: '#141e3d',
      seaColor: 'rgba(0, 0, 0, 0)',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.45,
      housesAlpha: 0,
      starsAlpha: 0.96,
      sunAlpha: 0,
      sunYRatio: 0.22,
      campusAlpha: 0,
      mountainsAlpha: 0,
      seaAlpha: 0,
      dormsAlpha: 0.92,
      istanbulAlpha: 0,
      bosphorusSeaAlpha: 0,
      firefliesAlpha: 0.95,
    },
  ],

  // Arka plan yapıları: Ortaköy Kumpir tezgahları, Görkemli Yıldız Sarayı,
  // Mackbear Verandası, Kız Yurdu girişi & 30 Nisan WhatsApp Geçidi!
  landmarks: [
    { type: 'string_lights', x1: 110, y1: 164, x2: 430, y2: 170 },
    { type: 'string_lights', x1: 2060, y1: 146, x2: 2450, y2: 152 },
    { type: 'kumpir_stall', x: 2155, y: 372 },
    { type: 'kumpir_stall', x: 3260, y: 372 },
    { type: 'yildiz_palace', x: 3725, y: 372 },
    { type: 'mackbear_cafe', x: 4235, y: 372 },
    { type: 'string_lights', x1: 4215, y1: 154, x2: 4575, y2: 154 },
    { type: 'girls_dorm', x: 5450, y: 372 },
    { type: 'whatsapp_portal', x: 5720, y: 372 },
  ],

  // Ön-arka plan çevre detayları
  props: [
    // 1. Bölge: Düzce akşam ağaçları, sıcak sarı sokak lambaları, banklar & Düzce/Bolu tabelası
    { type: 'april_tree', x: 118, y: 372 },
    { type: 'streetlamp', x: 185, y: 372, alwaysLit: true },
    { type: 'bench', x: 350, y: 372 },
    { type: 'april_tree', x: 545, y: 372 },
    { type: 'streetlamp', x: 615, y: 372, alwaysLit: true },
    { type: 'april_tree', x: 825, y: 372 },
    { type: 'streetlamp', x: 1010, y: 372, alwaysLit: true },
    { type: 'bench', x: 1190, y: 372 },
    { type: 'april_tree', x: 1375, y: 372 },
    { type: 'streetlamp', x: 1565, y: 372, alwaysLit: true },
    { type: 'bolu_duzce_sign', x: 1755, y: 372 },

    // 2. Bölge: Nostaljik İstanbul fenerleri & Ortaköy tabelası
    { type: 'istanbul_lamp', x: 1995, y: 372 },
    { type: 'highway_sign', x: 2075, y: 372, lines: ['ORTAKÖY', '80 BİN ADIM 👟'] },
    { type: 'istanbul_lamp', x: 2410, y: 372 },
    { type: 'istanbul_lamp', x: 3215, y: 372 },
    { type: 'istanbul_lamp', x: 3702, y: 372 },
    { type: 'istanbul_lamp', x: 4070, y: 372 },

    // 3. Bölge: Huzurlu gece yurt yürüyüş yolu sokak lambaları & ağaçları
    { type: 'streetlamp', x: 4655, y: 372, alwaysLit: true },
    { type: 'april_tree', x: 4770, y: 372 },
    { type: 'streetlamp', x: 4885, y: 372, alwaysLit: true },
    { type: 'streetlamp', x: 5435, y: 372, alwaysLit: true },
  ],

  // Bölgeye Özel 4 Ayrı Zemin + Dinamik & Yaylanan Kayan DM Balonu Platformları
  platforms: [
    // --- 1. BÖLGE: DÜZCE'DE İLK KIVILCIM (0 -> 1920) ---
    { x: 0, y: 372, w: 660, h: 120, style: 'april_road' },
    {
      x: 255,
      y: 292,
      w: 138,
      h: 22,
      oneWay: true,
      style: 'dm_special',
      tailSide: 'left',
      traitText: 'İkimiz de aşırı inatçıyız!',
      shortLabel: 'İnatçı',
    },
    // Dinamik kayan DM #1: Basılınca ✓✓ yanar ve sağa kayarak 1. boşluğa taşır!
    {
      x: 445,
      y: 242,
      w: 140,
      h: 22,
      oneWay: true,
      style: 'dm_special',
      tailSide: 'right',
      traitText: 'Çaylar hep şekersiz!',
      shortLabel: 'Şekersiz Çay',
      slideOnLand: { dx: 118, dy: -12, speed: 96 },
    },

    // Tatlı boşluk (85px) -> Psikopat Kaz #1 & Sinop Mantısı alanı
    { x: 745, y: 372, w: 690, h: 120, style: 'april_road' },
    {
      x: 880,
      y: 288,
      w: 140,
      h: 22,
      oneWay: true,
      style: 'dm_special',
      tailSide: 'left',
      traitText: 'Pasta dediğin çikolatalı!',
      shortLabel: 'Çikolatalı',
    },
    // Dinamik dikey kayan DM #2: Basılınca ✓✓ yanar ve yukarı çıkarak Sinop Mantısı'na yükseltir!
    {
      x: 1055,
      y: 268,
      w: 122,
      h: 22,
      oneWay: true,
      style: 'dm_bubble',
      tailSide: 'right',
      slideOnLand: { dx: 26, dy: -74, speed: 88 },
    },
    // Sinop Mantısı üst DM platformu
    { x: 1185, y: 186, w: 124, h: 22, oneWay: true, style: 'dm_bubble', tailSide: 'left' },
    {
      x: 1265,
      y: 292,
      w: 144,
      h: 22,
      oneWay: true,
      style: 'dm_special',
      tailSide: 'left',
      traitText: 'İkimizi de kaz kovaladı!',
      shortLabel: 'Kaz Travması',
    },

    // Tatlı boşluk (85px) -> Psikopat Kaz #2 + 5. Ortak Yön + Düzce/Bolu tabelası + 1. Checkpoint
    { x: 1520, y: 372, w: 400, h: 120, style: 'april_road' },
    // Dinamik yatay kayan DM #3: Basılınca ✓✓ yanar ve kazın üstünden tabelaya doğru kayar!
    {
      x: 1538,
      y: 280,
      w: 146,
      h: 22,
      oneWay: true,
      style: 'dm_special',
      tailSide: 'right',
      traitText: 'Yurtta yıllarımız geçti!',
      shortLabel: 'Yurt Yılları',
      slideOnLand: { dx: 96, dy: 0, speed: 94 },
    },

    // --- 2. BÖLGE: İSTANBUL GEZİSİ — 80 BİN ADIM! (1920 -> 4115) ---
    // Ortaköy Sahil Rıhtımı + Kumpirci #1 + Marmaray Treni #1
    { x: 1920, y: 372, w: 770, h: 120, style: 'bosphorus_quay' },
    { x: 2155, y: 278, w: 142, h: 20, oneWay: true, style: 'kumpir_awning', tint: '#e76f51' },
    { x: 2350, y: 226, w: 126, h: 18, oneWay: true, style: 'cumba_ledge' },

    // --- İSTANBUL BOĞAZI SUYU & VAPUR BOŞLUĞU (x: 2690 -> 3180) ---
    // (Boğaz Vapuru x: 2780..3075 arasında dalgalanır; bacasından yükselen sıcak buhar
    //  Enes'i havadaki martıların arasından yüksekteki Mavi Bileklik'e taşır!)

    // Boğaz Karşı Kıyısı: Ortaköy Devamı + Kumpirci #2 + Marmaray Treni #2 + Görkemli Yıldız Sarayı!
    { x: 3180, y: 372, w: 935, h: 120, style: 'bosphorus_quay' },
    { x: 3260, y: 278, w: 140, h: 20, oneWay: true, style: 'kumpir_awning', tint: '#2a9d8f' },

    // --- ARA SAHNE & 3. BÖLGE: MACKBEAR VERANDASI -> ZELDA YOLDAŞ İLE YURT YOLU (4115 -> 5860) ---
    // Mackbear sıcak ahşap veranda zemini
    { x: 4115, y: 372, w: 485, h: 120, style: 'cafe_deck' },

    // Huzurlu gece yurt yürüyüş yolu (beraber yürüyüş sohbeti!)
    { x: 4600, y: 372, w: 345, h: 120, style: 'dorm_night_path' },

    // Yıldızlı gecede Zelda'nın da seke seke takip ettiği 3 keyifli gece DM balonu!
    { x: 4995, y: 318, w: 126, h: 22, oneWay: true, style: 'dm_bubble', tailSide: 'left' },
    { x: 5165, y: 272, w: 126, h: 22, oneWay: true, style: 'dm_bubble', tailSide: 'right' },
    { x: 5315, y: 318, w: 122, h: 22, oneWay: true, style: 'dm_bubble', tailSide: 'left' },

    // Kız Yurdu Vedası & 30 Nisan WhatsApp Geçidi Final Meydanı
    { x: 5410, y: 372, w: 450, h: 120, style: 'dorm_night_path' },
  ],

  // 2 Adet Kontrol Noktası
  checkpoints: [
    {
      x: 1875,
      y: 372,
      message: null,
    },
    {
      x: 4255,
      y: 372,
      message: null,
    },
  ],

  // Etkileşimli Mekanikler:
  // - Gerçek Marmaray Trenleri (#1 & #2)
  // - Boğaz Vapuru & Baca Buharı Zıplaması (Mavi Bileklik'e yükselir!)
  // - Yıldız Sarayı "İlk Story" Kamera Flaşı Noktası
  interactives: [
    {
      type: 'marmaray_train',
      x: 2525,
      y: 372,
      w: 66,
      h: 106,
      period: 4.3,
      openRatio: 0.49,
      warnRatio: 0.2,
      phase: 0.2,
      hurtMessage: 'Lan noluyo, çantayı kapıya sıkıştırdım!',
    },
    {
      type: 'bosphorus_ferry',
      x: 2780,
      y: 344,
      w: 295,
      steamHeight: 182,
      period: 3.35,
      phase: 0.6,
    },
    {
      type: 'marmaray_train',
      x: 3530,
      y: 372,
      w: 66,
      h: 106,
      period: 4.1,
      openRatio: 0.48,
      warnRatio: 0.2,
      phase: 1.7,
      hurtMessage: 'Lan noluyo, çantayı kapıya sıkıştırdım!',
    },
    {
      type: 'story_spot',
      x: 3880,
      y: 372,
      enesText: 'İlk defa hikaye attım, sen beğenicek misin diye!',
      zeldaText: 'Beğenimi attımm, güzel güzel!',
    },
  ],

  // 1. Bölüm Düşmanları:
  // - 1. Bölge: Psikopat Kazlar ("VAK!" kanat çırpıp kovalar!)
  // - 2. Bölge: Ortaköy Kumpircileri ("Gel bakalım!")
  hazards: [
    {
      type: 'psycho_goose',
      motion: 'patrol',
      x: 825,
      y: 326,
      w: 46,
      h: 46,
      minX: 775,
      maxX: 1045,
      speed: 72,
      aggroSpeed: 120,
      hurtMessage: 'Yine kaz kovaladı ya!',
    },
    {
      type: 'psycho_goose',
      motion: 'patrol',
      x: 1625,
      y: 326,
      w: 46,
      h: 46,
      minX: 1555,
      maxX: 1735,
      speed: 76,
      aggroSpeed: 124,
      hurtMessage: 'Yine kaz kovaladı ya!',
    },
    {
      type: 'kumpirci',
      motion: 'patrol',
      x: 2180,
      y: 312,
      w: 44,
      h: 60,
      minX: 2115,
      maxX: 2415,
      speed: 78,
      callOffset: 0.2,
      hurtMessage: 'Koşarak kaçtık valla ordan!',
    },
    {
      type: 'kumpirci',
      motion: 'patrol',
      x: 3320,
      y: 312,
      w: 44,
      h: 60,
      minX: 3235,
      maxX: 3455,
      speed: 84,
      callOffset: 2.1,
      hurtMessage: 'Koşarak kaçtık valla ordan!',
    },
  ],

  // 28 Nisan: Mackbear İlk Buluşma Ara Sahnesi (minik Düzce Belediyesi otobüsü korunur!)
  mackbearCutscene: {
    triggerX: 4325,
    tableX: 4395,
    groundY: 372,
    exitX: 4510,
    dialogue: [
      {
        speaker: 'enes',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Çok güzel eğlenceli bir akşamdı, uzun zamandır bu kadar güldüğümü hatırlamıyorum!',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        zeldaExpression: 'mutlu',
        enesExpression: 'mutlu',
        text: 'Benimm içindee!',
      },
    ],
  },

  // Mackbear sonrası Zelda Yoldaş (Follower) Modu -> Kız Yurdu önünde vedalaşır!
  zeldaFollower: {
    delay: 0.4,
    stopAtX: 5532,
    stopY: 372,
    farewellText: 'Görüşürüzz, dikkat et!',
  },

  // Toplanabilirler + 3 Özel Anı Yıldızı (objeler/ PNG'lerimiz aynen korunur!)
  collectibles: [
    // 1. Bölge (Düzce DM Balonları & Kalp Yayları)
    { type: 'heart', x: 205, y: 332, points: 10, color: '#f472b6' },
    { type: 'star_coin', x: 322, y: 250, points: 10 },
    { type: 'heart', x: 515, y: 198, points: 10, color: '#c084fc' },
    { type: 'star_coin', x: 682, y: 294, points: 10 },
    { type: 'heart', x: 716, y: 278, points: 10, color: '#f472b6' },
    { type: 'star_coin', x: 948, y: 246, points: 10 },
    { type: 'heart', x: 1118, y: 196, points: 10, color: '#60a5fa' },
    { type: 'star_coin', x: 1335, y: 250, points: 10 },
    { type: 'star_coin', x: 1460, y: 294, points: 10 },
    { type: 'heart', x: 1612, y: 236, points: 10, color: '#f472b6' },

    // 2. Bölge (İstanbul — Ortaköy, Boğaz Vapuru buhar yayı & Yıldız Sarayı)
    { type: 'star_coin', x: 2045, y: 330, points: 10 },
    { type: 'heart', x: 2225, y: 236, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 2412, y: 184, points: 10 },
    // Boğaz Vapuru baca buharı yükselme yıldız yayı -> Mavi Bileklik'e götürür!
    { type: 'star_coin', x: 2882, y: 188, points: 10 },
    { type: 'heart', x: 2925, y: 148, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 2974, y: 188, points: 10 },
    { type: 'heart', x: 3330, y: 236, points: 10, color: '#ff8eb3' },

    // 3. Bölge (Zelda Yoldaş ile yıldızlı gece zıplamaları)
    { type: 'star_coin', x: 5058, y: 274, points: 10 },
    { type: 'heart', x: 5228, y: 228, points: 10, color: '#6ee7b7' },
    { type: 'star_coin', x: 5376, y: 274, points: 10 },
    { type: 'heart', x: 5615, y: 326, points: 10, color: '#60a5fa' },

    // --- 3 ÖZEL ANI YILDIZI (objeler/ Hibrit Görsel Sistemi!) ---
    {
      type: 'memory',
      kind: 'manti',
      assetKey: 'sinop_mantisi',
      icon: '🥟',
      title: 'Sinop Mantısı Tabağı',
      note: 'En sevdiğim yemek mantı! Sinop mantısına kurban olayım!',
      x: 1248,
      y: 138,
    },
    {
      type: 'memory',
      kind: 'bracelet',
      assetKey: 'mavi_bileklik',
      icon: '📿',
      title: 'Mavi Bileklik',
      note: "En sevdiği rengi bilmeden İstanbul'dan aldığım mavi bileklik!",
      x: 2928,
      y: 112,
    },
    {
      type: 'memory',
      kind: 'blue_flower',
      assetKey: 'mavi_cicek',
      icon: '💠',
      title: 'Mavi Çiçek',
      note: 'Mavi rengi seviyor musunn? — En sevdiğim renk!',
      x: 4175,
      y: 306,
    },
  ],

  // Çakışmayan Sıralı Hikaye & Diyalog Tetikleyicileri
  triggers: [
    // 1. Bölge sonu: Düzce/Bolu tabelası atışması (önce Zelda DM kartı biter, sonra Enes cevap verir!)
    {
      x: 1685,
      zeldaDm: {
        sender: 'Zelda • DM',
        text: "Yaka Bolu'nun başkenti yalnız 🤙",
        expression: 'mutlu',
        duration: 2.1,
      },
      followUp: {
        delay: 2.2,
        kind: 'bubble',
        text: 'İlk defa duydum ya!',
        duration: 1.9,
      },
    },
    // 2. Bölge girişi: İstanbul 80 bin adım
    {
      x: 2025,
      text: "İstanbul'dayız, 80 bin adım başlıyor!",
      duration: 2.7,
    },
    // 3. Bölge: Mackbear sonrası beraber yurt yürüyüşü sohbeti
    {
      x: 4620,
      text: 'Çok güldüm bu akşam ya!',
      duration: 2.05,
      followUp: {
        delay: 2.15,
        kind: 'zelda_follower_bubble',
        text: 'Benimm içindee, çok iyiydi!',
        duration: 2.1,
      },
    },
    // 3. Bölge: Gece Gökyüzü Sürprizi (SkyView Easter Egg — kayan uçak silüeti!)
    {
      x: 4990,
      skyPlane: true,
      zeldaFollowerBubble: 'Yıldız kaydı! ...Ay yok uçakmış!',
      duration: 2.3,
      followUp: {
        delay: 2.4,
        kind: 'bubble',
        text: 'Boşuna YBS okumuyoruz!',
        duration: 2.2,
      },
    },
  ],

  // Bölüm Sonu Sahnesi — 30 Nisan WhatsApp Geçidi (Zelda hemen soldaki Kız Yurdu kapısında el sallıyor!)
  finale: {
    celebrationStyle: 'whatsapp',
  },

  goal: {
    x: 5685,
    y: 248,
    w: 115,
    h: 126,
  },

  // 30 Nisan Final Diyaloğu (gerçek mesajlarımızdan, birebir korunmuştur!)
  endDialogue: [
    {
      speaker: 'enes',
      expression: 'normal',
      zeldaExpression: 'normal',
      enesExpression: 'normal',
      text: 'İstersen numaramı veriyim bi şey olursa ararsın, gerçi bana sıra gelmez de... Numaranı almak için bi şansımı deniyim dedim 😄',
    },
    {
      speaker: 'zelda',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'normal',
      text: 'Ay patladım buna, komik çocuksun he! Buyur: ZELDA KARAHAN 📱',
    },
    {
      speaker: 'enes',
      expression: 'saskin',
      zeldaExpression: 'mutlu',
      enesExpression: 'saskin',
      text: 'Aa cidden verdin! Umudum yoktu sorarken!',
    },
    {
      speaker: 'zelda',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: 'E istedin, beklemiyordun herhalde, bayıl birde 😄',
    },
    {
      speaker: 'enes',
      expression: 'mutlu',
      zeldaExpression: 'mutlu',
      enesExpression: 'mutlu',
      text: "Kaydettim kaydettimm! Şimdi WhatsApp'tan mı konuşmamız lazım?",
    },
  ],
};
