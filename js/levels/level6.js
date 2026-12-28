// 6. Bölüm: "Düzce'ye Dönüş & 6. Ay" — Eylül–Ekim 2026!
// Oynanabilir karakter: Zelda (3 deniz yıldızı ⭐ can simgesi, kraliyet mavisi hırka/ceket,
// beyaz tişört, koyu pantolon, hiç çıkarmadığı altın deniz yıldızı kolyesi;
// 1-2-4. etaplarda beyaz ayakkabı, 3. etap yağmurda kırmızı ayakkabı!)
//
// 4 Etaplı Akış (4 checkpoint):
//  1) Eylül Sonu: KYK Kız Yurdu (22:30 ışık kapanma) -> Sonbahar Kampüsü ("YOL GÖSTER! 👉" & "İrem sandım!")
//  2) 14 Ekim: Biscuit — 4 Kişilik Eşli 101 Okey Masası (Zelda, Enes, Duygu, Salih) + okey_istakasi.png
//  3) 15 Ekim: Sağanak Düzce Yağmuru ("Kırmızı Ayakkabıyı Islatma!" — derin su birikintileri, ters şemsiyeler)
//  4) 21 Ekim (Final — YAĞMURSUZ Berrak Akşam): yesil_ani_karti.png + WAFFLE KITCHEN + kasimpati_buketi.png + İnteraktif Kart!

export const level6 = {
  id: 6,
  title: "Düzce'ye Dönüş & 6. Ay",
  subtitle: 'Eylül–Ekim 2026 • Sonbahar Kampüsü, 101 Okey & Waffle Kitchen',
  character: 'zelda',
  allowCharacterSwitch: false,
  defaultShoeColor: '#f8fafc',
  redShoeZone: {
    startX: 3175,
    endX: 5365,
    color: '#dc2626',
  },
  bgmMode: 'autumn_campus',
  zoneBgm: [
    { startX: 0, mode: 'autumn_campus' },
    { startX: 2220, mode: 'waffle_warm' },
    { startX: 3190, mode: 'duzce_rain' },
    { startX: 5380, mode: 'waffle_warm' },
  ],
  width: 7180,
  spawn: { x: 88, y: 372 },

  // Kız Yurdu (Saat 22:30): Penceredeki ışık ÇAT diye kapanır -> Zelda tepkisi -> Enes WhatsApp bildirimi!
  dormLightOffDelay: 0.82,
  introSequence: [
    {
      delay: 0.93,
      kind: 'bubble',
      text: 'kız yine ışığı kapattı kuruldum kıza yaa, karanlıktan korkuyom ben!',
      duration: 2.9,
    },
    {
      delay: 3.94,
      kind: 'enes_dm',
      sender: 'Enes • WhatsApp (22:30)',
      text: 'düzcemm de düzcem diyordun askımm, hoş geldin yurda ahaha',
      expression: 'mutlu',
      duration: 3.2,
    },
  ],

  hurtLines: [
    'off kırmızı ayakkabılarım mahvoldu!',
    'bi dur ya ne rüzgar çıktı!',
  ],
  respawnLines: [
    'bi dur askımm hemen geliyorum!',
    'off şanssızlık, bi daha geçelim!',
  ],
  winBubble: '6. ayımız kutlu olsunn ❤️',

  // 5 aşamalı pürüzsüz atmosfer geçişi:
  // 0) 22:30 Kız Yurdu Gecesi -> 1) Sonbahar Sabahı Kampüs -> 2) Biscuit Akşamı -> 3) 15 Ekim Sağanak -> 4) 21 Ekim Berrak Gece (rainAlpha: 0!)
  zones: [
    {
      // 1A: Eylül sonu saat 22:30 — KYK Kız Yurdu önü GERÇEK GECE!
      startX: 0,
      skyTop: '#081028',
      skyMid: '#16254e',
      skyBottom: '#2d3c66',
      hillFar: '#16203d',
      hillNear: '#101830',
      seaColor: 'rgba(15, 23, 42, 0.92)',
      platformBody: '#523b31',
      platformTop: '#a97e61',
      platformBorder: '#2f201a',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.22,
      starsAlpha: 0.96,
      moonAlpha: 0.92,
      sunAlpha: 0,
      sunYRatio: 0.92,
      seaAlpha: 0,
      autumnCampusAlpha: 0.14,
      autumnLeavesAlpha: 0.28,
      rainyCityAlpha: 0,
      clearAutumnNightAlpha: 0.85,
      firefliesAlpha: 0.18,
    },
    {
      // 1B: Yurt bölgesinden çıkınca altın sarısı ferah SONBAHAR SABAHI kampüsüne yumuşak geçiş!
      startX: 490,
      blendWidth: 280,
      skyTop: '#2e68a6',
      skyMid: '#8db8dc',
      skyBottom: '#fde4b8',
      hillFar: '#8c6249',
      hillNear: '#6e4934',
      seaColor: 'rgba(60, 44, 34, 0.85)',
      platformBody: '#6b4c3b',
      platformTop: '#d98a3c',
      platformBorder: '#432d22',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.26,
      starsAlpha: 0,
      moonAlpha: 0,
      sunAlpha: 0.88,
      sunYRatio: 0.24,
      seaAlpha: 0,
      autumnCampusAlpha: 1,
      autumnLeavesAlpha: 0.95,
      rainyCityAlpha: 0,
      clearAutumnNightAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      // 2. Etap: 14 Ekim Biscuit sıcak akşamüstü / iç mekan
      startX: 2215,
      blendWidth: 260,
      skyTop: '#2b2442',
      skyMid: '#68445c',
      skyBottom: '#d98c5f',
      hillFar: '#3d2b3d',
      hillNear: '#2a1d2e',
      seaColor: 'rgba(32, 22, 34, 0.9)',
      platformBody: '#5c3f2e',
      platformTop: '#b57b52',
      platformBorder: '#362318',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.48,
      starsAlpha: 0.35,
      moonAlpha: 0.2,
      sunAlpha: 0,
      sunYRatio: 0.85,
      seaAlpha: 0,
      autumnCampusAlpha: 0.25,
      autumnLeavesAlpha: 0.3,
      rainyCityAlpha: 0,
      clearAutumnNightAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      // 3. Etap: 15 Ekim sağanak yağmurlu gri Düzce caddesi
      startX: 3175,
      blendWidth: 260,
      skyTop: '#1e293b',
      skyMid: '#334155',
      skyBottom: '#64748b',
      hillFar: '#273449',
      hillNear: '#1b2536',
      seaColor: 'rgba(30, 41, 59, 0.92)',
      platformBody: '#334155',
      platformTop: '#64748b',
      platformBorder: '#1e293b',
      rainAlpha: 0.96,
      darkness: 0.08,
      warmGlow: 0.06,
      starsAlpha: 0,
      moonAlpha: 0,
      sunAlpha: 0,
      sunYRatio: 0.9,
      seaAlpha: 0,
      autumnCampusAlpha: 0,
      autumnLeavesAlpha: 0.65,
      rainyCityAlpha: 1,
      clearAutumnNightAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      // 4. Etap (FİNAL): 21 Ekim — KESİNLİKLE YAĞMURSUZ, berrak yıldızlı sonbahar akşamı & Waffle Kitchen!
      startX: 5365,
      blendWidth: 280,
      skyTop: '#0b132b',
      skyMid: '#1d2a52',
      skyBottom: '#4a3556',
      hillFar: '#16203d',
      hillNear: '#10172e',
      seaColor: 'rgba(15, 23, 42, 0.95)',
      platformBody: '#4a372d',
      platformTop: '#9c6f4e',
      platformBorder: '#291d17',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.34,
      starsAlpha: 1,
      moonAlpha: 0.94,
      sunAlpha: 0,
      sunYRatio: 0.95,
      seaAlpha: 0,
      autumnCampusAlpha: 0,
      autumnLeavesAlpha: 0.24,
      rainyCityAlpha: 0,
      clearAutumnNightAlpha: 1,
      firefliesAlpha: 0.35,
    },
  ],

  // 1. Etap "YOL GÖSTER! 👉" mobil aksiyon tuşu alanı
  guideZone: {
    startX: 980,
    endX: 2175,
  },

  // 3. Etap 15 Ekim Sağanağı: Karşıdan esen gerçek rüzgar fiziği alanı (duraklar & balkon altı siper!)
  windZone: {
    startX: 3340,
    endX: 5255,
    shelters: [
      { startX: 4218, endX: 4315 },
      { startX: 4645, endX: 4805 },
    ],
  },

  // Zeminler & temalı çift katmanlı platformlar
  platforms: [
    // --- 1. ETAP: Kız Yurdu Önü -> Kademeli Yükselen-İnen Yemekhane Merdivenleri -> Çift Katmanlı Sonbahar Kampüsü ---
    { x: 0, y: 372, w: 505, h: 110, style: 'autumn_campus_walk' },
    // Gerçek 3 farklı yükseklikte yükselen-inen taş yemekhane merdivenleri!
    { x: 505, y: 332, w: 170, h: 152, style: 'autumn_stairs' },
    { x: 675, y: 274, w: 178, h: 210, style: 'autumn_stairs' },
    { x: 853, y: 316, w: 162, h: 168, style: 'autumn_stairs' },
    // Alt Yol (Kampüs Caddesi)
    { x: 1015, y: 372, w: 165, h: 112, style: 'autumn_campus_walk' },
    { x: 1180, y: 336, w: 365, h: 148, style: 'autumn_campus_walk' },
    { x: 1545, y: 372, w: 170, h: 112, style: 'autumn_campus_walk' },
    { x: 1715, y: 330, w: 186, h: 154, style: 'autumn_campus_walk' },
    { x: 1901, y: 358, w: 192, h: 126, style: 'autumn_campus_walk' },
    { x: 2093, y: 372, w: 127, h: 112, style: 'autumn_campus_walk' },
    // Üst Yol: Yaylı Kampüs Tentesi -> Çınar Dalları & Fakülte Saçakları!
    { x: 1110, y: 318, w: 92, h: 20, oneWay: true, style: 'shop_awning', bouncy: true, supportY: 372, singlePost: true, boost: -735, label: 'KAFETERYA' },
    { x: 1245, y: 224, baseY: 336, w: 132, h: 18, oneWay: true, style: 'autumn_branch' },
    { x: 1425, y: 194, baseY: 336, w: 158, h: 18, oneWay: true, style: 'faculty_ledge' },
    { x: 1630, y: 232, w: 126, h: 18, oneWay: true, style: 'autumn_pergola' },
    { x: 1802, y: 204, baseY: 330, w: 138, h: 18, oneWay: true, style: 'autumn_branch' },
    { x: 1982, y: 244, baseY: 358, w: 128, h: 18, oneWay: true, style: 'faculty_ledge' },

    // --- 2. ETAP: 14 Ekim Biscuit (4 Kişilik 101 Okey Gecesi) ---
    { x: 2215, y: 372, w: 965, h: 110, style: 'beci_cafe_floor' },

    // --- 3. ETAP: 15 Ekim Sağanak Yağmurlu Çift Katmanlı Düzce Caddesi ---
    { x: 3175, y: 372, w: 270, h: 118, style: 'wet_boulevard' },
    { x: 3445, y: 332, w: 146, h: 158, style: 'wet_boulevard' },
    { x: 3591, y: 372, w: 203, h: 118, style: 'wet_boulevard' },
    { x: 3794, y: 402, w: 215, h: 88, style: 'wet_boulevard' },
    { x: 4009, y: 350, w: 128, h: 140, style: 'wet_boulevard' },
    { x: 4137, y: 372, w: 303, h: 118, style: 'wet_boulevard' },
    { x: 4440, y: 337, w: 170, h: 153, style: 'wet_boulevard' },
    { x: 4610, y: 372, w: 214, h: 118, style: 'wet_boulevard' },
    { x: 4824, y: 400, w: 196, h: 90, style: 'wet_boulevard' },
    { x: 5020, y: 354, w: 165, h: 136, style: 'wet_boulevard' },
    { x: 5185, y: 322, w: 110, h: 168, style: 'wet_boulevard' },
    { x: 5295, y: 372, w: 75, h: 118, style: 'wet_boulevard' },
    // Yaylı Pastane Tentesi -> 2. Kat Balkon & Işıklı Tabela -> Düzce Durağı Çatısı!
    { x: 3648, y: 318, w: 102, h: 20, oneWay: true, style: 'shop_awning', bouncy: true, supportY: 372, boost: -735 },
    { x: 3788, y: 214, w: 148, h: 16, oneWay: true, style: 'balcony_plat' },
    { x: 3975, y: 236, w: 136, h: 16, oneWay: true, style: 'neon_sign_plat', label: 'KİTAPÇI', wetFlex: true },
    { x: 4158, y: 292, w: 156, h: 18, oneWay: true, style: 'bus_stop_roof' },
    // Orta Checkpoint Sonrası: Yaylı Kahveci Tentesi -> Merkez Durağı Çatısı -> 2. Kat Balkon & Pastane Tabelası!
    { x: 4462, y: 281, w: 102, h: 20, oneWay: true, style: 'shop_awning', bouncy: true, supportY: 337, boost: -735 },
    { x: 4648, y: 292, w: 156, h: 18, oneWay: true, style: 'bus_stop_roof' },
    { x: 4840, y: 218, w: 148, h: 16, oneWay: true, style: 'balcony_plat', wetFlex: true },
    { x: 4880, y: 318, w: 104, h: 20, oneWay: true, style: 'street_bench_plat', supportY: 400 },
    { x: 5028, y: 242, w: 136, h: 16, oneWay: true, style: 'neon_sign_plat', label: 'PASTANE', wetFlex: true },

    // --- 4. ETAP (FİNAL): 21 Ekim Berrak Sonbahar Akşamı, Kavisli Park Köprüsü & Waffle Kitchen ---
    { x: 5365, y: 372, w: 1815, h: 110, style: 'waffle_evening_walk' },
    // Yükseltilmiş kavisli sonbahar park köprüsü basamakları (tepede yesil_ani_karti.png parlar!)
    { x: 5765, y: 344, w: 74, h: 14, oneWay: true, style: 'bridge_step' },
    { x: 5834, y: 314, w: 74, h: 14, oneWay: true, style: 'bridge_step' },
    { x: 5902, y: 284, w: 156, h: 14, oneWay: true, style: 'bridge_step' },
    { x: 6052, y: 314, w: 74, h: 14, oneWay: true, style: 'bridge_step' },
    { x: 6120, y: 344, w: 74, h: 14, oneWay: true, style: 'bridge_step' },
  ],

  // Süsler & tabelalar (tüm tabelalar checkpoint direklerinden en az 130–200 px ayrı ve net okunur!)
  props: [
    { type: 'autumn_tree', x: 483, y: 372, variant: 'gold' },
    { type: 'autumn_tree', x: 1085, y: 372, variant: 'orange' },
    { type: 'autumn_tree', x: 1755, y: 330, variant: 'gold' },
    { type: 'autumn_tree', x: 2125, y: 372, variant: 'red' },

    { type: 'autumn_sign', x: 2390, y: 372, lines: ['BISCUIT', '14 Ekim • 101 Okey ☕'] },

    { type: 'autumn_sign', x: 3375, y: 372, lines: ['DÜZCE CADDESİ', '15 Ekim Sağanağı 🌧️'] },
    { type: 'rain_street_lamp', x: 3560, y: 332 },
    { type: 'rain_street_lamp', x: 4045, y: 350 },
    { type: 'rain_street_lamp', x: 4545, y: 337 },
    { type: 'rain_street_lamp', x: 5045, y: 354 },

    { type: 'warm_autumn_lamp', x: 5545, y: 372 },
    { type: 'autumn_tree', x: 5715, y: 372, variant: 'gold' },
    { type: 'autumn_sign', x: 5620, y: 372, tall: true, lines: ['21 EKİM AKŞAMI', 'Waffle Kitchen • 6. Ay ❤️'] },
    { type: 'warm_autumn_lamp', x: 6250, y: 372 },
    { type: 'autumn_tree', x: 6320, y: 372, variant: 'orange' },
    { type: 'warm_autumn_lamp', x: 6890, y: 372 },
  ],

  // Sahne binaları & iç mekanlar
  landmarks: [
    { type: 'kyk_girls_dorm', x: 8, y: 372, w: 1000, withDiningHall: true },
    { type: 'beci_cafe_interior', x: 2465, y: 372, w: 660 },
    { type: 'duzce_bus_stop', x: 4158, y: 372, w: 156, label: '🚌 DÜZCE DURAĞI' },
    { type: 'duzce_bus_stop', x: 4648, y: 372, w: 156, label: '🚌 MERKEZ DURAĞI' },
    { type: 'park_bridge_arch', x: 5755, y: 372, w: 450, peakY: 278 },
    { type: 'kyk_girls_dorm', x: 6385, y: 372 },
  ],

  // Etkileşimli sahne karakterleri & 6. Bölüme özel mekanikler
  interactives: [
    // 1A: Yemekhane merdivenlerinde yoğun turuncu yapraklar (orta-iniş basamaklarında kayma!)
    { type: 'slippery_leaves', x: 706, y: 274, w: 104 },
    { type: 'slippery_leaves', x: 878, y: 316, w: 104 },

    // 1B: Zelda yaklaşınca küçük adımlarla yanına seğiren 1. sınıf öğrencileri -> "YOL GÖSTER! 👉"
    {
      type: 'freshman_student',
      variant: 0,
      x: 1255,
      minX: 1205,
      y: 336,
      question: 'abla merkezi derslikler nerde?',
      thanks: 'Çok sağ ol ablaa! 🏃',
      zeldaReply: 'heee aynen bayan çok bilir kişi olduk başlarına!',
      guided: false,
    },
    // 1C: Arkası dönük örgü ören kız ("İrem sandım!" komik anlık sahnesi)
    {
      type: 'fake_irem_npc',
      x: 1615,
      y: 372,
      triggered: false,
      phase: 'knitting', // 'knitting' -> 'zelda_hello' -> 'stranger_turn' -> 'done'
      timer: 0,
    },
    {
      type: 'freshman_student',
      variant: 1,
      x: 1995,
      minX: 1925,
      y: 358,
      question: 'abla yemekhane kartı nerden çıkıyo?',
      thanks: 'Süpersin abla yetiştik! ✨',
      zeldaReply: 'kampüs rehberi gibiyim valla bugün!',
      guided: false,
    },

    // 2: Biscuit 4 Kişilik Eşli 101 Okey Masası (Zelda, Enes, Duygu, Salih)
    {
      type: 'beci_okey_table',
      x: 2795,
      y: 372,
      triggered: false,
      completed: false,
    },

    // 3A: Sağanak Düzce Yağmurunda Derin Su Birikintileri (kırmızı ayakkabıyı ıslatma!)
    {
      type: 'deep_puddle',
      x: 3628,
      y: 372,
      w: 142,
      hurtMessage: 'off kırmızı ayakkabılarım mahvoldu, göl oldu ayaklarım!',
    },
    {
      type: 'deep_puddle',
      x: 4139,
      y: 372,
      w: 75,
      hurtMessage: 'off kırmızı ayakkabılarım mahvoldu, göl oldu ayaklarım!',
    },
    {
      type: 'deep_puddle',
      x: 4862,
      y: 400,
      w: 146,
      hurtMessage: 'off kırmızı ayakkabılarım mahvoldu, göl oldu ayaklarım!',
    },

  ],

  // 1. Etap telefona gömülmüş dalgın öğrenciler + 3. Etap katmanlı adil uçan şemsiyeler!
  hazards: [
    // 1. Etap Alt Yol: Telefona gömülmüş yürüyen dalgın kampüs öğrencileri (üstten atlanabilir veya üst yoldan geçilir!)
    {
      type: 'phone_walker',
      x: 1415,
      y: 280,
      w: 36,
      h: 56,
      motion: 'patrol',
      minX: 1320,
      maxX: 1498,
      speed: 62,
      color: '#4f46e5',
      hurtMessage: 'önüne baksana ya, telefona gömülmüş yürüyoo!',
    },
    {
      type: 'phone_walker',
      x: 1805,
      y: 274,
      w: 36,
      h: 56,
      motion: 'patrol',
      minX: 1740,
      maxX: 1855,
      speed: 66,
      color: '#0f766e',
      hurtMessage: 'telefondan kafanı kaldır bi ya!',
    },

    // 3. Etap: Katmanlı adil ters şemsiyeler (biri alt caddede -> üst balkon açık; diğeri üstte -> alt yol açık!)
    {
      type: 'flying_umbrella',
      x: 3915,
      y: 336,
      w: 44,
      h: 36,
      motion: 'umbrella_gust',
      gustSpan: 86,
      bobAmp: 14,
      freq: 1.85,
      phase: 0.2,
      color: '#ef4444',
      hurtMessage: 'rüzgardan şemsiye üstüme uçtu ya!',
    },
    {
      type: 'flying_umbrella',
      x: 4510,
      y: 210,
      w: 44,
      h: 36,
      motion: 'umbrella_gust',
      gustSpan: 82,
      bobAmp: 14,
      freq: 1.9,
      phase: 1.5,
      color: '#3b82f6',
      hurtMessage: 'bu yüzden şemsiye sevmiyom işte!',
    },
    {
      type: 'flying_umbrella',
      x: 5118,
      y: 288,
      w: 44,
      h: 36,
      motion: 'umbrella_gust',
      gustSpan: 86,
      bobAmp: 14,
      freq: 1.88,
      phase: 2.6,
      color: '#a855f7',
      hurtMessage: 'az daha şemsiyeyle uçuyoduk!',
    },
  ],

  // 4 Kontrol Noktası (Biscuit, 15 Ekim Cadde Girişi, 15 Ekim Cadde Ortası Ara Checkpoint, 21 Ekim Park Köprüsü)
  checkpoints: [
    {
      x: 2260,
      y: 372,
      message: "Biscuit’e geldik, 101 masası hazır! ☕",
      duration: 2.0,
    },
    {
      x: 3235,
      y: 372,
      message: '15 Ekim sağanağı bastırdı, kırmızı ayakkabılara dikkat! 🌧️',
      duration: 2.0,
    },
    {
      x: 4372,
      y: 372,
      message: 'Cadde yarılandı, rüzgara dikkat! 💨',
      duration: 2.0,
    },
    {
      x: 5445,
      y: 372,
      message: 'oh be sonunda yağmur durmuş, hava mis gibi!',
      duration: 2.5,
    },
  ],

  // Yürürken çakışmadan sırayla akan canlı WhatsApp şemsiye sohbeti!
  triggers: [
    {
      x: 3435,
      enesDm: {
        sender: 'Enes • WhatsApp',
        text: 'salih hâlâ senden korkuyomuş askımm ahaha... bu arada çok yağıyo, şemsiyeni aldın mı?',
        expression: 'mutlu',
        duration: 3.1,
      },
      followUp: {
        delay: 3.15,
        kind: 'bubble',
        text: 'şemsiye uçar benim elimden sevmiyom taşımayı, ıslanırım daha iyi!',
        duration: 2.5,
      },
    },
    {
      x: 3790,
      enesDm: {
        sender: 'Enes • WhatsApp',
        text: 'tamamm bekle geliyom, şemsiyeyi ben tutarım askımm',
        expression: 'mutlu',
        duration: 2.9,
      },
    },
  ],

  // Toplanabilir puanlar (üst & alt rotalar + kavisli park köprüsü!) + 3 Özel Anı Objesi
  collectibles: [
    // 1. Etap — Yemekhane kademeli merdivenleri & çift katmanlı üst kampüs yolu yıldızları
    { type: 'star_coin', x: 325, y: 326, points: 10 },
    { type: 'heart', x: 588, y: 290, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 758, y: 230, points: 15 },
    { type: 'heart', x: 932, y: 274, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 1310, y: 182, points: 15 },
    { type: 'star_coin', x: 1504, y: 152, points: 15 },
    { type: 'star_coin', x: 1692, y: 190, points: 15 },
    { type: 'star_coin', x: 1870, y: 162, points: 15 },
    { type: 'star_coin', x: 2046, y: 202, points: 15 },

    // 1. ÖZEL ANI OBJESİ: 101 Okey Istakası (mini-oyun bitiminde yıldız parıltısıyla otomatik toplanır!)
    {
      type: 'memory',
      kind: 'okey_istakasi',
      assetKey: 'okey_istakasi',
      icon: '🎲',
      title: '101 Okey Istakası',
      note: "14 Ekim Biscuit... Enes'in ilk 101 deneyimi ve Salih'in korkusu! 😝",
      autoOnOkeyComplete: true,
      x: 2795,
      y: 312,
    },

    { type: 'star_coin', x: 3500, y: 286, points: 10 },
    { type: 'drop', x: 4060, y: 305, points: 10 },
    { type: 'star_coin', x: 5240, y: 274, points: 10 },
    // 3. Etap — 2. kat balkonlar, ışıklı tabelalar & durak çatıları üst katman yıldızları
    { type: 'star_coin', x: 3862, y: 172, points: 15 },
    { type: 'star_coin', x: 4042, y: 194, points: 15 },
    { type: 'drop', x: 4236, y: 248, points: 15 },
    { type: 'drop', x: 4726, y: 248, points: 15 },
    { type: 'star_coin', x: 4914, y: 176, points: 15 },
    { type: 'star_coin', x: 5096, y: 200, points: 15 },

    // 4. Etap — Huzurlu kavisli park köprüsü boyunca dizili yıldızlar & TAM TEPEDE Açık Yeşil Anı Kartı!
    { type: 'star_coin', x: 5802, y: 306, points: 15 },
    { type: 'star_coin', x: 5872, y: 276, points: 15 },
    {
      type: 'memory',
      kind: 'yesil_ani_karti',
      assetKey: 'yesil_ani_karti',
      icon: '💚',
      title: 'Açık Yeşil 2 Sayfalık Anı Kartı',
      note: '21 Ekim akşamı için Zelda\'nın kendi elleriyle hazırladığı 6. ay anı kartı 💚',
      collectBubble: 'akşama yetiştim, elimle hazırladığım kartı götüriyim hemen!',
      x: 5980,
      y: 238,
    },
    { type: 'star_coin', x: 6088, y: 276, points: 15 },
    { type: 'star_coin', x: 6158, y: 306, points: 15 },
    { type: 'heart', x: 6295, y: 326, points: 10, color: '#ff8eb3' },

    // 4. Etap Finali — 3. ÖZEL ANI OBJESİ: Pembe Kağıtlı Kasımpatı Buketi (Yurt kapısında Enes uzatınca otomatik toplanır!)
    {
      type: 'memory',
      kind: 'kasimpati_buketi',
      assetKey: 'kasimpati_buketi',
      icon: '💐',
      title: 'Pembe Kağıtlı Kasımpatı Buketi',
      note: "Yurdun önünde, Waffle Kitchen’a gitmeden önce… 6. ayımızın kasımpatıları 💐❤️",
      autoOnBouquet: true,
      x: 6610,
      y: 312,
    },
  ],

  // 4. Etap Finali: 21 Ekim Berrak Sonbahar Akşamı & 6. Ay @ Waffle Kitchen + İnteraktif Yeşil Kart!
  waffleFinale: {
    triggerX: 6370,
    dialogue: [
      {
        speaker: 'enes',
        expression: 'mutlu',
        text: '6. ayımız kutlu olsunn askımm, bunu sana aldım ❤️🦭',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        text: 'yaaa çok güzell olmuşş, esekk ederimm bitanemm! 6. ayımız kutlu olsunn ⭐',
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        text: 'ica ederimm askımm... dur bakalım sen ne getirdin o kadar gizledin',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        text: 'bi dur açıp bakma hemen, al bakalım elimle yaptım bunu',
        openGreenCard: true,
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        text: 'oha valla efsane olmuş askımm, ellerine sağlıkk... ilk günden beri ne çabuk 6 ay oldu ya',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        text: 'heee valla göz açıp kapayıncaya kadar geçti... iyi ki varsın askımm ❤️',
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        text: 'sen de iyi ki varsın bitanem, nice 6 aylaraa 🦭⭐',
      },
    ],
  },

  goal: null,
  endDialogue: [],
};
