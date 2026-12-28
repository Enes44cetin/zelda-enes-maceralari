export const level8={
  id:8, character:'zelda', title:'Yılbaşı Finali', bgmMode:'night',
  spawn:{x:221,y:367},width:5460,
  platforms:[
    ...[[0,367,520],[520,318,330],[850,365,920],[1860,320,380],
        [2240,368,660],[2990,342,505],[3495,389,475],[4055,328,370],
        [4425,368,1035]].map(([x,y,w])=>({x,y,w,h:480-y,style:'snow'})),
    ...[[987,294,170],[1230,227,222],[1532,288,166],
        [2390,295,162],[2630,225,208],[3150,262,180],
        [3620,303,192],[4590,290,185]].map(([x,y,w])=>({x,y,w,h:19,oneWay:true}))
  ],
  checkpoints:[{x:1375,y:365},{x:2460,y:368},{x:3290,y:342},{x:4210,y:328}],
  collectibles:[
    {type:'memory',assetKey:'zelda_ajanda',title:"Zelda'nın Ajandası",note:'Neyi yargıladıysam alıp yapıyorum demiştin ya 😂'},
    {type:'memory',assetKey:'kirmizi_canta',title:'Kırmızı Çanta',note:'Annenin sürekli övdüğü o kırmızı çanta. Ah bi bilseee 😂'},
    {type:'memory',assetKey:'yilbasi_mektubu',title:'Yılbaşı Mektubu',note:'iyi ki o gün buluşmuşuz ❤️'}
  ]
};
export const opening=[
  ['zelda','askımm ajanda aldım'],
  ['enes','yeni yıl planları mı'],
  ['zelda','yook yaa günlük gibi tutcam'],
  ['zelda','fotolarımızı da çıkartıcam daha bir sürü fotoo'],
  ['enes','acaba benimle ilgili neler yazıcaksın çok merak ettim'],
  ['zelda','söylemem ki hayatta 😝'],
  ['enes','allah allaaahh']
];
export const boots=[
  ['zelda','offf yaa çizmelerim su aldı'],
  ['enes','çizmenin amacı ne 😂'],
  ['zelda','sus sinirim bozuk zaten'],
  ['enes','yedek çorap taşı istiyosan'],
  ['zelda','çok mantıklı ama o da ıslanıcak askım']
];

export const snowChats={
  together:[['zelda','napıyon la'],['enes','hiçç'],['zelda','askım bi durrr']],
  even:[['enes','nasıl kafanı kara gömdüm ama 😂'],['zelda','dayak isteme salak'],['zelda','ödeştik ki ağlama 😝']],
  stop:[['zelda','hadi yaa'],['enes','uçayım mı askım'],['zelda','uç'],['enes',"Mehmet Akif’in ordayım az kaldı"],['zelda','nerdwsin'],['zelda','ağaç oldum 🎄']],
  arrived:[['enes','geldimm askımm'],['enes','harbi ağaç olmuşsun'],['zelda','çok komiksin ya']]
};
export const snowPhotos=['gunduz','gece'].map((key,i)=>({
  levelId:8,unlock:'kirmizi_canta',title:'Bahçeşehir • '+(i?'Gece':'Gündüz'),
  src:'fotolar/bahcesehir_kar_'+key+'.png'
}));

export const eveningChats={
  campusExit:[
    ['enes','dersin bitti mii'],['zelda','bittii çıkıyom'],
    ['enes','tamam askımm bekliyom'],['zelda','bu sefer sen erken gelmişsin'],
    ['enes','ağaç olmayasın diye 😝']
  ],
  bus:[
    ['zelda','nereye gidiyoz'],['enes','merkeze'],
    ['zelda','onu biliyom zaten salak 😂'],['enes','gidince görürsünn'],
    ['zelda','allah allaaahh']
  ],
  gift:[
    ['enes','askımm'],['zelda','efendimm'],['enes','sana bi şey yaptım'],
    ['zelda','ne yaptınn'],['enes','al bakalımm ❤️']
  ],
  table:[
    ['enes','askım ben ilk defa sushi yicem he'],['zelda','ye bakalımm'],
    ['enes','beğenmezsem sen yersin artık'],['zelda','heee öyle mi olmuş 😝']
  ]
};

export const avenue={
  width:4820,spawn:{x:215,y:370},
  lights:[342,820,1290,1760,2220,2690,3150,3610],
  platforms:[
    ...[[0,370,615],[615,316,320],[935,370,590],[1600,326,465],
      [2065,376,454],[2600,335,355],[2955,376,340],[3295,317,370],
      [3665,370,1155]].map(([x,y,w])=>({x,y,w,h:480-y})),
    ...[[1100,286,164],[1325,216,172],[2160,295,145],[2375,224,169],[3020,294,157]]
      .map(([x,y,w])=>({x,y,w,h:18,oneWay:true}))
  ],
  checkpoints:[{x:1060,y:370},{x:2150,y:376},{x:3090,y:376}]
};
