// 5. Bölüm: "Göynük & Kuma Savaşları" — Ağustos 2026!
// Oynanabilir karakter: Enes (3 fok balığı 🦭 can simgesi)
// 4 Etaplı Zenginleştirilmiş Akış (3 checkpoint, 6 özel engel mekaniği):
//  1) Sabah 08:30: Göynük Tarlası — 3 ritim (Saman balyaları -> Çürük kiremit çatılar -> Pike yapan sinekler)
//  2) Akşam: Göynük Düğün Meydanı (DJ Mikseri, Bolulu Dayı, yürüyen 3 kız & uçan bahşiş paraları 💵)
//     + 3 Aşamalı Uzatılmış Göynük Fitness Salonu (Ters koşu bandı -> Elektrikli makine ⚡ -> Bench press)
//  3) Gece: Emirhan (fotolar/emirhan_kafa.png) & "Ajan Operasyonu" (Gıcırdayan parke + şarj kablosu + Telefon Kilidi)
//  4) Final — Yıldızlı Gece: Ceviz Ağacı Salıncağı, Ağustos Meteor Yağmuru & 4. Ay WhatsApp Yazışması (21 Ağustos)

export const level5 = {
  id: 5,
  title: 'Göynük & Kuma Savaşları',
  subtitle: 'Ağustos 2026 • Göynük Tarlası, Düğün DJ & 4. Ay Salıncağı',
  character: 'enes',
  allowCharacterSwitch: false,
  bgmMode: 'goynuk_morning',
  zoneBgm: [
    { startX: 0, mode: 'goynuk_morning' },
    { startX: 1825, mode: 'wedding_beat' },
    { startX: 5025, mode: 'goynuk_night' },
  ],
  width: 7655,
  spawn: { x: 86, y: 372 },

  // Sabah 08:30 açılış WhatsApp bildirimi & Enes cevabı
  introSequence: [
    {
      delay: 0.25,
      kind: 'zelda_dm',
      sender: 'Zelda • WhatsApp (08:30)',
      text: 'sekiz buçukta nası kalkıyosun askımm, tavuksun bence sen 🐓',
      expression: 'mutlu',
      duration: 3.1,
    },
    {
      delay: 3.35,
      kind: 'bubble',
      text: 'yevmiyeci adamız askımm napalım!',
      duration: 2.7,
    },
  ],
  hurtLines: ['saçıma girdi ya!', 'bi dur askımm hallediyorum!'],
  respawnLines: ['pardon askımm hemen geliyorum!', 'bi dur ya tekrar deneyelim!'],
  winBubble: '4. ayımız kutlu olsunn ❤️',

  // 4 aşamalı pürüzsüz atmosfer geçişi: Sabah 08:30 -> Akşam Düğün & Spor -> Gece Odası -> Yıldızlı Bahçe
  zones: [
    {
      startX: 0,
      skyTop: '#38a6eb',
      skyMid: '#8ad8f8',
      skyBottom: '#fff3c4',
      hillFar: '#59a66b',
      hillNear: '#458f58',
      seaColor: 'rgba(65, 130, 82, 0.75)',
      platformBody: '#8a623c',
      platformTop: '#7cb55b',
      platformBorder: '#573d24',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.16,
      starsAlpha: 0,
      moonAlpha: 0,
      sunAlpha: 0.96,
      sunYRatio: 0.2,
      seaAlpha: 0,
      goynukHillsAlpha: 1,
      goynukNightAlpha: 0,
      weddingGardenAlpha: 0,
      milkyWayAlpha: 0,
      firefliesAlpha: 0,
    },
    {
      startX: 1815,
      blendWidth: 280,
      skyTop: '#1a133d',
      skyMid: '#3d225c',
      skyBottom: '#8c4460',
      hillFar: '#241a42',
      hillNear: '#191330',
      seaColor: 'rgba(26, 20, 50, 0.92)',
      platformBody: '#52475e',
      platformTop: '#a3899e',
      platformBorder: '#2e2638',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.45,
      starsAlpha: 0.68,
      moonAlpha: 0.34,
      sunAlpha: 0,
      sunYRatio: 0.9,
      seaAlpha: 0,
      goynukHillsAlpha: 0,
      goynukNightAlpha: 0.9,
      weddingGardenAlpha: 1,
      milkyWayAlpha: 0,
      firefliesAlpha: 0.22,
    },
    {
      startX: 4985,
      blendWidth: 260,
      skyTop: '#0a0f26',
      skyMid: '#141d3e',
      skyBottom: '#1e2a52',
      hillFar: '#121a36',
      hillNear: '#0d142b',
      seaColor: 'rgba(15, 22, 48, 0.95)',
      platformBody: '#4a3d38',
      platformTop: '#7d6352',
      platformBorder: '#2b221f',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.05,
      starsAlpha: 0.78,
      moonAlpha: 0.85,
      sunAlpha: 0,
      sunYRatio: 0.95,
      seaAlpha: 0,
      goynukHillsAlpha: 0,
      goynukNightAlpha: 1,
      weddingGardenAlpha: 0,
      milkyWayAlpha: 0.15,
      firefliesAlpha: 0.08,
    },
    {
      startX: 6585,
      blendWidth: 320,
      skyTop: '#070c26',
      skyMid: '#181e4b',
      skyBottom: '#2b285c',
      hillFar: '#111c3d',
      hillNear: '#0b142e',
      seaColor: 'rgba(12, 26, 54, 0.95)',
      platformBody: '#2b4738',
      platformTop: '#4e8a62',
      platformBorder: '#1b2e24',
      rainAlpha: 0,
      darkness: 0,
      warmGlow: 0.04,
      starsAlpha: 1,
      moonAlpha: 1,
      sunAlpha: 0,
      sunYRatio: 0.95,
      seaAlpha: 0,
      goynukHillsAlpha: 0.56,
      goynukNightAlpha: 1,
      weddingGardenAlpha: 0,
      milkyWayAlpha: 1,
      firefliesAlpha: 1,
    },
  ],

  // 2. Etap "Kuma Savaşları" aksiyon alanı (Düğün Meydanı + 3 Aşamalı Spor Salonu)
  kumaZone: {
    startX: 1860,
    endX: 4920,
  },

  // 3. Etap Gece Yarısı Gizlilik (Stealth) Odası
  stealthZone: {
    startX: 5500,
    endX: 6265,
    resetX: 5510,
    bedX: 6170,
    phoneX: 6097,
    groundY: 372,
  },

  // Zemin & temalı platformlar
  platforms: [
    // --- 1. ETAP: Sabah 08:30 Göynük Tarlası (3 ritim: Balyalar -> Çürük Kiremit Çatılar -> Düz Tarla) ---
    { x: 0, y: 372, w: 640, h: 110, style: 'goynuk_field' },
    { x: 345, y: 316, w: 72, h: 56, oneWay: true, style: 'hay_bale' },
    { x: 505, y: 282, w: 78, h: 90, oneWay: true, style: 'hay_bale' },

    // Orta boşluk üstünde 3 adet çürük ahşap-kiremit çatı platformu (basınca ~0.5 sn titreyip çöker, sonra geri gelir!)
    { x: 720, y: 312, w: 98, h: 22, oneWay: true, crumble: true, crumbleDelay: 0.52, respawnDelay: 2.6, style: 'rotten_roof' },
    { x: 928, y: 288, w: 98, h: 22, oneWay: true, crumble: true, crumbleDelay: 0.52, respawnDelay: 2.6, style: 'rotten_roof' },
    { x: 1138, y: 306, w: 98, h: 22, oneWay: true, crumble: true, crumbleDelay: 0.52, respawnDelay: 2.6, style: 'rotten_roof' },

    // 3. ritim: Düz tarla & pike yapan sinekten kaçış
    { x: 1335, y: 372, w: 495, h: 110, style: 'goynuk_field' },

    // --- 2A. ETAP: Akşam Göynük Düğün Meydanı & DJ Kabini (kızlar arası ferah!) ---
    { x: 1820, y: 372, w: 1625, h: 110, style: 'wedding_square' },
    { x: 3310, y: 322, w: 108, h: 20, oneWay: true, style: 'wedding_stage' },

    // --- 2B. ETAP: 3 Aşamalı Uzatılmış Göynük Fitness Salonu ---
    { x: 3440, y: 372, w: 1555, h: 110, style: 'gym_floor' },
    { x: 3765, y: 290, w: 106, h: 18, oneWay: true, style: 'gym_rack' },
    { x: 4320, y: 294, w: 106, h: 18, oneWay: true, style: 'gym_rack' },
    { x: 4780, y: 294, w: 106, h: 18, oneWay: true, style: 'gym_rack' },

    // --- 3. ETAP: Gece Ev Koridoru & Emirhan'ın Odası ---
    { x: 4990, y: 372, w: 1645, h: 110, style: 'home_floor' },

    // --- 4. ETAP (FİNAL): Yıldızlı Gece Ceviz Ağacı Bahçesi ---
    { x: 6630, y: 372, w: 1025, h: 110, style: 'goynuk_garden' },
  ],

  // Süsler & ortam detayları (tabelalar checkpoint direklerinden en az 115 px ayrı!)
  props: [
    { type: 'goynuk_sign', x: 175, y: 372, lines: ['GÖYNÜK TARLASI', 'Saat 08:30 🐓'] },
    { type: 'goynuk_tree', x: 270, y: 372 },
    { type: 'goynuk_tree', x: 1445, y: 372 },
    { type: 'goynuk_sign', x: 1985, y: 372, lines: ['GÖYNÜK DÜĞÜNÜ', 'Kuma Savaşları 🚫'] },
    { type: 'goynuk_sign', x: 3530, y: 372, lines: ['SPOR SALONU', 'Yardım Yok! 🏋️'] },
    { type: 'goynuk_sign', x: 5160, y: 372, lines: ['EV • GECE', 'Ajan Operasyonu 🕵️'] },
    { type: 'goynuk_sign', x: 6815, y: 372, lines: ['GÖYNÜK BAHÇESİ', '21 Ağustos • 4. Ay ✨'] },
    { type: 'garden_lantern', x: 6930, y: 372 },
    { type: 'garden_lantern', x: 7070, y: 372 },
    { type: 'garden_lantern', x: 7350, y: 372 },
  ],

  // Sahne yapıları & mekanlar
  landmarks: [
    { type: 'wedding_garden_backdrop', x: 1840, y: 372, w: 1590 },
    { type: 'goynuk_wedding_lights', x1: 1865, y1: 126, x2: 3415, y2: 126 },
    { type: 'wedding_dj_booth', x: 2145, y: 372 },
    { type: 'gym_interior', x: 3465, y: 372, w: 1500 },
    { type: 'home_corridor', x: 5000, y: 372, w: 490 },
    { type: 'pc_desk', x: 5240, y: 372 },
    { type: 'emirhan_bedroom', x: 5490, y: 372, w: 785 },
    { type: 'walnut_swing_spot', x: 7160, y: 372 },
  ],

  // Etkileşimli sahne karakterleri & 6 yeni engel mekaniği!
  interactives: [
    // 2A: "BOLULUYUM BOLULU!" diye yolu kapatan düğün dayısı (DJ masasında oyun havasıyla halay çekip yolu açar!)
    {
      type: 'bolulu_dayi',
      x: 2395,
      y: 372,
      djX: 2225,
      cleared: false,
    },
    // 2A: Yürüyen ve havadan bahşiş parası (💵) fırlatan 3 farklı abiyeli kız NPC (ferah aralıklı!)
    {
      type: 'kuma_girl',
      x: 2665,
      y: 372,
      minX: 2445,
      maxX: 2740,
      line: 'aşkım şu şarkıyı açsana 💸',
      speed: 62,
      throwInterval: 1.95,
      variant: 'red',
      hairStyle: 'wavy',
      repelled: false,
    },
    {
      type: 'kuma_girl',
      x: 2965,
      y: 372,
      minX: 2700,
      maxX: 3040,
      line: 'bi istek parçamız vardıı!',
      speed: 66,
      throwInterval: 1.85,
      variant: 'navy',
      hairStyle: 'bun',
      repelled: false,
    },
    {
      type: 'kuma_girl',
      x: 3255,
      y: 372,
      minX: 2980,
      maxX: 3320,
      line: 'aşkım şu şarkıyı açsana 💸',
      speed: 70,
      throwInterval: 1.8,
      variant: 'emerald',
      hairStyle: 'bob',
      repelled: false,
    },

    // 2B-1: Ters Çalışan Koşu Bandı (Enes'i geriye iter; ileri koşup ucundan zıplanır!)
    {
      type: 'treadmill',
      x: 3685,
      y: 372,
      w: 235,
      h: 18,
      pushSpeed: -112,
    },
    // 2B-2: Elektrik Kıvılcımlı Ağırlık Makinesi (uyarı -> mavi elektrik kıvılcımı ⚡)
    {
      type: 'electric_gym_machine',
      x: 4135,
      y: 372,
      w: 96,
      h: 118,
      period: 3.4,
      phase: 0.4,
      hurtMessage: 'salonda nereye dokunsam elektrik çarpıyor ya!',
    },
    // 2B-3: Spor Salonu Bench Press NPC ("pardon ağırlığı kaldıramadım yardımcı olur musun?")
    {
      type: 'gym_bench_npc',
      x: 4595,
      y: 372,
      w: 112,
      h: 58,
      cleared: false,
      warned: false,
    },

    // 3A: Bilgisayar başında elinde telefonla fırlayan Emirhan (fotolar/emirhan_kafa.png!)
    {
      type: 'emirhan_intro',
      x: 5350,
      y: 372,
      triggered: false,
    },
    // 3B: Gizlilik Odası Mini Engelleri — Gıcırdayan Parke Tahtası & Yerdeki Beyaz Şarj Kablosu!
    {
      type: 'creaky_board',
      x: 5685,
      y: 372,
      w: 54,
      h: 10,
      cooldown: 0,
    },
    {
      type: 'charger_cable',
      x: 5905,
      y: 372,
      w: 48,
      h: 12,
      cooldown: 0,
    },
  ],

  // 1. Etap Düşmanları: Yukarıda devriye gezip uyarıyla kavisli PİKE YAPAN dev sinekler!
  hazards: [
    {
      type: 'giant_fly',
      x: 675,
      y: 204,
      w: 36,
      h: 28,
      motion: 'fly_pike',
      patrolSpan: 56,
      diveDepth: 118,
      diveSpan: 115,
      freq: 1.9,
      phase: 0.2,
      hurtMessage: 'saçıma girdi ya!',
      hurtDuration: 1.2,
    },
    {
      type: 'giant_fly',
      x: 1085,
      y: 194,
      w: 36,
      h: 28,
      motion: 'fly_pike',
      patrolSpan: 60,
      diveDepth: 112,
      diveSpan: 120,
      freq: 2.0,
      phase: 1.4,
      hurtMessage: 'saçıma girdi ya!',
      hurtDuration: 1.2,
    },
    {
      type: 'giant_fly',
      x: 1585,
      y: 204,
      w: 36,
      h: 28,
      motion: 'fly_pike',
      patrolSpan: 68,
      diveDepth: 126,
      diveSpan: 125,
      freq: 2.1,
      phase: 2.3,
      hurtMessage: 'saçıma girdi ya!',
      hurtDuration: 1.2,
    },
  ],

  // 3 Kontrol Noktası (Düğün Meydanı, Gece Ev Koridoru, Yıldızlı Göynük Bahçesi)
  checkpoints: [
    {
      x: 1870,
      y: 372,
      message: 'Düğün başladı, mikseri kapıp DJ kabinine geçelim! 🎧',
      duration: 2.1,
    },
    {
      x: 5040,
      y: 372,
      message: 'Eve geldik ama bilgisayar açık kalmış?!',
      duration: 1.9,
    },
    {
      x: 6680,
      y: 372,
      message: 'Oh be, bahçe ne serinmiş... 🌌',
      duration: 2.2,
    },
  ],

  triggers: [
    {
      x: 3520,
      text: 'Akşam sporu zamanı, sakın kimseye karışma Enes! 💪',
      duration: 2.0,
    },
    {
      x: 5515,
      text: 'Emirhan uyuyor... Parke ve kablodan sessizce atla, sarı uyarıda DUR! 🤫',
      duration: 2.8,
    },
  ],

  // Toplanabilir puanlar + 3 Özel Anı Objesi (dj_mikser, ajan_telefon, ahsap_salincak)
  collectibles: [
    // 1. Etap — Göynük tarlası (3 ritim boyunca yayılan puanlar)
    { type: 'star_coin', x: 255, y: 328, points: 10 },
    { type: 'heart', x: 382, y: 274, points: 10, color: '#ff8eb3' },
    { type: 'star_coin', x: 544, y: 238, points: 10 },
    { type: 'star_coin', x: 769, y: 266, points: 10 },
    { type: 'heart', x: 977, y: 242, points: 10, color: '#7dd3fc' },
    { type: 'star_coin', x: 1187, y: 260, points: 10 },
    { type: 'star_coin', x: 1495, y: 318, points: 10 },
    { type: 'heart', x: 1685, y: 296, points: 10, color: '#ff8eb3' },

    // 1. ÖZEL ANI OBJESİ: Düğün DJ Mikseri — düğün etabının hemen başında, DJ kabininin önünde!
    {
      type: 'memory',
      kind: 'dj_mikser',
      assetKey: 'dj_mikser',
      icon: '🎧',
      title: 'Düğün DJ Mikseri',
      note: 'Boluluyum Bolulu! Düğün DJ kabininde Kuma Savaşları zaferi 🎧',
      collectBubble: 'DJ mikserini kaptık, düğün başlasın! 🎧',
      x: 2085,
      y: 316,
    },

    // 2. Etap — Düğün Meydanı & 3 Aşamalı Spor Salonu
    { type: 'note', x: 2530, y: 318, points: 15, color: '#ffd55a' },
    { type: 'note', x: 2820, y: 318, points: 15, color: '#ff8eb3' },
    { type: 'note', x: 3110, y: 318, points: 15, color: '#7dd3fc' },
    { type: 'note', x: 3364, y: 276, points: 25, color: '#ffd55a' },

    { type: 'star_coin', x: 3818, y: 246, points: 10 },
    { type: 'star_coin', x: 4372, y: 250, points: 10 },
    { type: 'heart', x: 4650, y: 238, points: 15, color: '#ff8eb3' },
    { type: 'star_coin', x: 4832, y: 250, points: 10 },

    // 3. Etap — 2. ÖZEL ANI OBJESİ: Kilitli Ajan Telefonu (yatak yanında boşlukta süzülmez; mini-oyun bitince otomatik toplanır!)
    {
      type: 'memory',
      kind: 'ajan_telefon',
      assetKey: 'ajan_telefon',
      icon: '📱',
      title: 'Kilitli Ajan Telefonu',
      note: 'Yüz tanıma yok, parmak izi yok... B planı: Palyaço notu! 🤡',
      autoOnLockComplete: true,
      x: 6097,
      y: 316,
    },

    // 4. Etap (Yıldızlı Bahçe) — 3. ÖZEL ANI OBJESİ: Ahşap Salıncak (salıncağa oturunca otomatik toplanır!)
    { type: 'star_coin', x: 6890, y: 326, points: 10 },
    {
      type: 'memory',
      kind: 'ahsap_salincak',
      assetKey: 'ahsap_salincak',
      icon: '🪵',
      title: 'Ahşap Salıncak',
      note: 'Kendi ellerimle yaptığım ceviz ağacı salıncağı... 4. ayımız kutlu olsun ❤️',
      autoOnSwing: true,
      x: 7190,
      y: 304,
    },
  ],

  // 4. Etap Finali: Ceviz Ağacı Salıncağı, Ağustos Meteor Yağmuru & 4. Ay WhatsApp Yazışması (21 Ağustos)
  swingFinale: {
    triggerX: 7095,
    swingX: 7190,
    groundY: 372,
    dialogue: [
      {
        speaker: 'enes',
        expression: 'normal',
        text: 'keşke zaman makinem olsa 1 ay sonrasına gitsem bitanemm... çok yoruldum valla',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        text: 'uzak mesafenin ben... zaman makinesiyle yanıma gel sinopta mis gibi. mental sağlığın bende senin',
      },
      {
        speaker: 'enes',
        expression: 'mutlu',
        text: 'askımm bir şey yapmana gerek yok, senin varlığın yeter. 4. ayımız kutlu olsunn ❤️',
      },
      {
        speaker: 'zelda',
        expression: 'mutlu',
        text: 'kutlu olsunn askımm... az kaldı, eylülde düzcedeyizz 🦭⭐',
      },
    ],
  },

  goal: null,
  endDialogue: [],
};
