export const level7 = {
  id:7, character:'enes', title:'Vize Kaosu & Kalp Yastık',
  width:4100, spawn:{x:108,y:372}, bgmMode:'april',
  platforms:[
    ...[[0,372,480],[480,326,290],[770,372,1100],[1970,350,490],
        [2460,388,420],[2990,342,340],[3330,372,770]]
      .map(([x,y,w])=>({x,y,w,h:490-y,style:'floor'})),
    ...[[935,301,175],[1560,300,190],[2150,280,96,true],
        [2350,212,285],[2770,262,170],[3460,304,182]]
      .map(([x,y,w,spring])=>({x,y,w,h:20,oneWay:true,spring}))
  ],
  checkpoints:[{x:1410,y:372},{x:2550,y:388}],
  collectibles:[
    ['vize_notlari','Vize Notları & Kütüphane Kahvesi','Köşe, iki priz, bi de yanımda sen. İktisat beklesin ☕'],
    ['camurlu_kask','Çamurlu Motor Kaskı','Efteni’de mandalara selam verdik. Nisana kadar gezi yok 😂'],
    ['kalp_yastik','Kırmızı Örgü Kalp Yastık','Üç kere söküp yeniden ördüğün, senin gibi kokan o kırmızı kalp. ❤️']
  ].map(([assetKey,title,note])=>({type:'memory',assetKey,title,note,icon:'⭐'}))
};
export const chats={
  campus:[
    ['Zelda','off iktisatı nasıl vericem ya, beynim almıyo artık 😭'],
    ['Enes',"askımm slaytları notebooklm'e at yattığın yerden dinle"],
    ['Enes','ben de sana köşe prizli yer kapıcam 😎']
  ],
  found:[['Enes','askımm koşş köşe buldum bi de priz var'],['Zelda','geliyomm sakın verme kimseye']],
  desk:[['Enes','askımm nerde kaldın ya kadın geliyo 😭'],['Zelda','geldim geldimm'],
    ['Enes','ee söylemiycen mi hâlâ ne olduğunu'],['Zelda','hayır tahmin et bakalımm 😝']],
  lake:[
    ['Enes','askımm sorma motorlarla battık, ilk gittiğimiz yol çok fenaydı her yerde mandalar vardı!'],
    ['Zelda','aa arkadaşlarının yanına mı gittiniz ahaha... size acil beyin nakli yaa'],
    ['Enes','çamur balçık gibi bi çamur, nisana kadar bi yere gitmeme kararı aldık valla']
  ],
  rink:[['Zelda','hadi askımm gelsene'],['Enes','bi dur daha ayakta duramıyom'],['Zelda','AHAHAHAHA'],['Enes','gülme ya ilk defa giyiyom şunu']],
  cafe:[['Zelda','al bakalımm'],['Enes','ohaaa askımm bunu sen mi ördün'],['Zelda','heee üç kere söktüm yanlış yaptım diye dalga geçme bak 😭'],
    ['Enes','ne dalga geçicem ya çok güzel olmuşş'],['Enes','bi de senin gibi kokuyo bu'],
    ['Zelda','artık sarılıp uyursunn 😝'],['Enes','esekk ederimm askımm ❤️'],['Zelda','ica ederimm bitanemm']],
  morning:[['Enes','yaptığın yastıkla öyle iyi uyudum ki... sabah bi uyandım senin kokunu alıyorum, güne güzel başladım ❤️']]
};
export const mud=[650,1910,5350];
export const ramps=[1140,4710];
export const herd=[1260,4830];
export const cones=[630,1530,2430,3360];
export const bumps=[1060,2080,3020];
export const trailStart=2110, trailEnd=4200, roadEnd=5850;
// Kıyıdaki taşlar ve iskeleler. Aralıklarda oyuncu son kuru zemine döner.
export const trail=[
  [1980,365,480],[2540,322,245],[2860,358,395],[3255,308,236],
  [3580,339,298],[3878,365,492]
].map(([x,y,w],i)=>({x,y,w,h:490-y,planks:i===2||i===4}));
export const visitors=['burası boş mu?','oturan var mı burda?','arkadaşı yanında olmayan var mııı?'];
