import { box, oval, fade, label, glow, flame } from './may_art.js';
import { drawCharacterSprite } from './player.js';
import { drawAprilTree } from './renderer_level1.js';
import { drawSalihNpc, drawZorbBall, drawMiniHeartBalloon } from './renderer_level3.js';
import { getStoryObjectImage } from '../assets.js';
import { sound } from '../audio.js';

function person(c,id,x,y,s,t,expression='mutlu',wave=false,outfit=null) {
  c.save();
  c.translate(x,y);
  c.scale(s,s);
  drawCharacterSprite(c,{charId:id,footX:0,footY:0,time:t,expression,outfit,
    facing:id==='enes'?1:-1,waving:wave,shoeColorOverride:id==='zelda'?'#fff':null,
    pendantSwing:.1*Math.sin(t*2),headTilt:.04*Math.sin(t*3)});
  c.restore();
}

function crowd(c,x,y,n,t) {
  for(let i=0;i<n;i++){
    const u=x+i*18,v=y-26-5*Math.sin(i*71+t*3)-i%4*3;
    const color=['#261c39','#452742','#372544'][i%3];
    oval(c,u,v,8,10,color);
    box(c,u-10,v+7,20,y-v,color,7);
    if(i%3===0){
      box(c,u+8,v-11,4,32,color,2);
      box(c,u+6,v-17,8,12,'#fff6cd',2);
      glow(c,u+10,v-15,16,'#ffd88788');
    }
  }
}

function pines(c,x,y,n) {
  for(let i=0;i<n;i++){
    const u=x+i*32,h=65+Math.sin(i*31)*34;
    for(let j=0;j<3;j++){
      c.fillStyle=['#164855','#206058','#307c66'][j];
      c.beginPath();
      c.moveTo(u-31,y-j*h*.24);
      c.lineTo(u,y-h*(.6+j*.24));
      c.lineTo(u+31,y-j*h*.24);
      c.fill();
    }
  }
}

export function festivalWorld(c,g) {
  const t=g.elapsed, left=g.camera.x, right=left+g.viewW;
  c.save();
  if(left<1720){
    for(const x of [207,639,888,1280,1510]){
      if(x<left-130 || x>right+130) continue;
      c.save();
      c.translate(x,372);
      c.scale(1.32,1.32);
      drawAprilTree(c,0,0,t+x);
      c.restore();
    }
    for(const [x,y,w] of [[275,292,125],[470,248,125],[1065,206,130],[1470,332,115]]){
      for(const u of [x+9,x+w-14]) box(c,u,y+10,6,362-y,'#5f5256');
    }
    for(let x=18;x<1670;x+=33){
      if(x>650&&x<760||x>1370&&x<1630) continue;
      oval(c,x,366,16,7,'#388568');
      oval(c,x+5,360,3,3,x%2?'#ffe59b':'#ffabc6');
    }
  }
  if(right>1720 && left<3630){
    crowd(c,2099,369,21,t);
    crowd(c,3239,369,20,t);
    for(const x of [2102,2427,3260,3490]){
      box(c,x,155,5,215,'#422846');
      box(c,x-10,151,25,9,'#fff7df',3);
      glow(c,x,155,65,'#ffdc9ca8');
    }
    person(c,'zelda',2183,370,1,t,'mutlu',true);
    label(c,'✦',2169,304+Math.sin(t*4)*3,14,'#ffe78d');
    for(let i=0;i<8;i++) {
      box(c,3140+9*i,307,6,17,i%2?'#a53946':'#3d8058',2);
      box(c,3141+9*i,303,4,5,'#f6e2ab');
    }

  }
  if(right>3630 && left<4650){
    pines(c,4150,372,15);
    for(let x=3690;x<4120;x+=90){
      box(c,x,253,4,118,'#72789055');
      box(c,x,349,7,10,'#ffda81');
      glow(c,x,261,51,'#ffcc6455');
    }
    if(g.busRace.isWaiting){
      box(c,4610,321,7,51,'#404051');
      for(let i=0;i<6;i++) box(c,4584+i*10,320,10,14,i%2?'#fd6558':'#fff');
    }
  }
  if(right>4815){
    pines(c,4815,372,9);
    for(const x of [5140,5370]){
      for(let j=0;j<3;j++) box(c,x+j*14,234,6,62,'#ffffff55');
    }
    box(c,5444,337,24,32,'#984465',5);
    box(c,5450,322,12,17,'#382c49',3);
    for(const x of [5448,5464]) oval(c,x,369,3,3,'#302c43');
  }
  c.restore();
}

const scenes={
  tea:['8 Mayıs  •  Hatmi çayı', ['Zelda','hasta hasta sen mi yürüyecenn'],['Enes','çayı çookk güzel yapmışsınn eşekk ederümm']],
  zorb:['12 Mayıs  •  Şenlik alanı',['Salih','olm üstüm başım toz oldu ya'],['Enes','ahahahah pardon prenses']],
  grass:['14 Mayıs  •  DÜFEST',
    ['Enes','bak sana ne aldımm'],
    ['Zelda','eşek ederimm 🥰'],
    ['Enes','ya bi şey söylicem sana'],
    ['Enes','niye bu kadar heyecanlandım şimdi ahahah 🙈'],
    ['Enes','ben senden çok hoşlanıyorum yaa'],
    ['Enes','benimle çıkar mısın? ❤️'],
    ['Zelda','olurr ben de senden çok hoşlanıyorum zaten 🥹❤️']],
  dufest:['DÜFEST  •  Mayıs 2026'],
  terminal:['31 Mayıs  •  Düzce Otogarı',['Zelda','ben kazandımmm'],['Enes','önce giden kaybeder'],['Zelda','heee kim dedi onu'],['Enes','yaptım oldu ahahahah']],
  night:['4 Haziran  •  00.00',['Zelda','Yeni mesaj   •   Aç  ›'],['Zelda','doğumm günüünn kutluu olsunn askımmm iyikii doğdunn iyikii varsınn seni seviyorumm💕💕💕🦭🦭🦭'],['Enes','esekkk ederimm aşkımm ben de seni seviyorummm ❤️ ❤️ 🦭🦭']],
  cake:['4 Haziran  •  Parkta',['Arkadaşlar','sürpriiiiz 🥳'],['Enes','ben anlamıştım yaa recep bana çaktırdı 😂'],['Zelda','hadiii pastayı keselim'],['Enes','iyi ki varsın askımm']],
  gift:['4 Haziran  •  Parkta',['Zelda','bi de şunu aç bakalımm'],['Enes','aaaa lego f1 arabasııı'],['Enes','eşekk ederimm askımm 🦭'],['Zelda','ica ederimm ♥']],
  park:['4 Haziran 2026  •  İyi ki varsın']
};

function raceCar(c,x,y) {
  c.save();
  c.translate(x,y);
  box(c,-84,-8,170,14,'#d63537',4);
  box(c,-66,-21,100,16,'#f14439',3);
  box(c,-79,-35,7,31,'#272234');
  box(c,-91,-38,32,7,'#df3a34');
  box(c,-18,-27,39,13,'#231f33',6);
  box(c,63,0,38,7,'#262338');
  for(let i=0;i<5;i++) box(c,-61+i*9,-24,6,4,'#ff7968',1);
  for(const u of [-53,53]){
    oval(c,u,0,19,19,'#171522');
    oval(c,u,0,11,11,'#ffd569');
    oval(c,u,0,8,8,'#474254');
  }
  c.restore();
}

function garland(c, y, t, flags=false) {
  const height=x=>y+25*Math.cos(x/121);
  c.strokeStyle='#492244';
  c.lineWidth=2;
  c.beginPath();
  for(let x=-900;x<=900;x+=12)c.lineTo(x,height(x));
  c.stroke();
  for(let j=-24;j<=24;j++){
    const x=j*37,v=height(x);
    if(flags && j%2){
      c.fillStyle=['#ff557e','#ffdc70','#60eddc','#bb94ff'][(j+25)/2%4];
      c.beginPath();
      c.moveTo(x-13,v); c.lineTo(x+13,v);
      c.lineTo(x+4*Math.sin(t*2+j),v+25); c.fill();
    } else {
      glow(c,x,v+6,23+3*Math.cos(t*3+j),'#ffbb5699');
      oval(c,x,v+5,3.6,5.5,'#fff7bb');
    }
  }
}

function fair(c,t){
  box(c,-900,0,1800,325,fade(c,0,280,'#7258ce','#ffb478'));
  glow(c,-255,155,128,'#ffdd85bb');
  oval(c,-255,155,37,37,'#fff6c5');
  for(let i=-14;i<=14;i++) oval(c,i*66,255,84,62+24*Math.cos(i*21),'#775599');
  for(const side of [-1,1]){
    const x=side*297;
    box(c,x-75,203,150,75,'#693a69');
    for(let k=0;k<9;k++){
      c.fillStyle=k%2?'#fff3cf':side<0?'#ff5779':'#24bdc3';
      c.beginPath();c.moveTo(x,147);c.lineTo(x-90+k*20,205);c.lineTo(x-69+k*20,205);c.fill();
      box(c,x-90+k*20,204,20,14,c.fillStyle,[0,0,9,9]);
    }
    box(c,x-58,222,116,30,'#ffcc79');
    for(let k=-2;k<=2;k++) oval(c,x+k*22,227,4,5,'#fffbe3');
  }
  crowd(c,-900,279,101,t);
  box(c,-900,274,1800,186,fade(c,274,108,'#81cd85','#308980'));
  oval(c,0,329,369,41,'#edaa6b');
  for(let j=-25;j<=25;j++) oval(c,j*15,328+Math.sin(j*21)*14,4,1.6,'#ffdf91');
  garland(c,69,t,true);
}

function picnic(c,t,gift,slice,open) {
  box(c,-900,0,1800,460,fade(c,0,320,'#332863','#f59682'));
  pines(c,-780,300,50);
  box(c,-900,294,1800,166,'#334b3d');
  box(c,-900,0,1800,32,'#261923');
  for(const x of [-310,299]) box(c,x,30,19,369,'#422a31');
  box(c,42,83,6,214,'#302338');
  oval(c,45,80,19,6,'#fff5b4');
  glow(c,45,80,161,'#ffcb6bc9');
  for(let j=-4;j<=4;j++){
    box(c,j*105,160+Math.abs(j)*6,97,122,'#211e31');
    for(let k=0;k<12;k++) box(c,j*105+10+k%4*21,192+Math.floor(k/4)*20,8,10,(k+j)%4?'#423849':'#ffd89a');
  }
  for(const x of [-480,-335,335,480]){
    c.save();c.translate(x,307);c.scale(1.6,1.62);drawAprilTree(c,0,0,t+x);c.restore();
  }
  garland(c,57,t);
  glow(c,45,80,180,'#ffdf9870');
  for(let j=-36;j<=36;j++){
    const x=j*14;
    if(Math.abs(x)>145) oval(c,x,125+Math.sin(j*28+t*.6)*62,1.6,2,'#ffeb96cc');
  }
  box(c,-285,250,570,40,'#a76641',6);
  for(const side of [-1,1]){
    for(let j=0;j<2;j++){
      const x=side*(190+j*69),y=212+Math.sin(t*2+j)*3+j*15;
      box(c,x-34,y+18,68,78,side<0?(j?'#2c8997':'#ba4e70'):(j?'#8761ac':'#38759e'),26);
      oval(c,x,y,25,29,'#2b2030');
      oval(c,x-side*10,y+1,17,22,'#b8775a');
      oval(c,x+side*6,y-18,24,12,j?'#49273d':'#34233b',side*.28);
      oval(c,x-side*14,y+6,4,2,'#ef937d');
      c.strokeStyle='#452238';c.lineWidth=1.6;c.beginPath();
      c.arc(x-side*15,y+8,5,.2,Math.PI-.2);c.stroke();
      oval(c,x-side*17,y+1,2,2,'#2e1926');

    }
  }
  person(c,'zelda',-86,333,2.05,t,'mutlu',false,'park');
  person(c,'enes',86,333,2.05,t,'mutlu',false,'park');
  for(let i=0;i<4;i++) box(c,-331,280+i*22,662,21,i%2?'#ae693e':'#c5834b',2);
  for(let j=0;j<64;j++){
    const x=j*193%620-310,y=284+j*11%63;
    oval(c,x,y,5+j%16,.9,'#612d2c48');
    if(j%3===0) oval(c,x,y+3,3,1.5,j%2?'#ffd865':'#ff93a1',j);
  }
  for(const x of [-181,185]){
    oval(c,x,320,49,12,'#72342960');
    oval(c,x,315,44,11,'#f8e5c5');
    oval(c,x,314,37,8,'#fff9dc');
    oval(c,x,314,30,6,'#ffe5bb');
    box(c,x+42,285,22,30,'#ebca92',4);
    label(c,'♥',x+53,302,13,'#c05554');
    oval(c,x+53,286,11,4,'#623825');
  }
  if(gift){
    if(open) {
      raceCar(c,0,314);
      for(let k=0;k<12;k++) label(c,'✦',Math.cos(k*2.4)*113,295+Math.sin(k*2.4)*38,11+3*Math.sin(t*4+k),'#fff3b5');
    }
    else {
      box(c,-71,256,142,74,'#b73352',6);
      box(c,-76,250,152,19,'#e95867',3);
      box(c,-8,250,16,80,'#ffd882');
      for(const side of [-1,1]) oval(c,side*14,245,18,7,'#ffd882',side*-.5);
    }
  } else {
    oval(c,0,321,81,14,'#fff2d9');
    box(c,-58,283,116,37,'#512835',7);
    box(c,-58,300,116,6,'#ffdac2');
    oval(c,0,283,58,11,'#fff1d6');
    for(let i=-3;i<=3;i++) oval(c,i*15,282+Math.sin(i)*4,5,5,'#cf3748');
    for(let j=-5;j<=5;j++){
      oval(c,j*10,290-Math.pow(j,2)*.19,5,4,'#fff1d3');
      if(j%2) oval(c,j*10-1,279+Math.sin(j)*4,2,1,'#ffb898');
    }
    glow(c,0,282,85,'#ffaa462b');
    if(slice){
      box(c,-38,284,8,35,'#331b29');
      box(c,-207,291,43,22,'#522b2a');
      box(c,-207,295,43,4,'#ffdcac');
    } else {
      box(c,-3,257,6,25,'#fd7393');
      flame(c,0,250,t);
    }
  }
}

function backdrop(c,key,i,t,age) {
  box(c,-900,0,1800,460,fade(c,0,350,'#493b98','#ff927b'));
  for(let k=0;k<100;k++) oval(c,k*97%1430-715,40+k*41%182,1,1,'#ffeaca');
  if(key==='cake'||key==='gift') return picnic(c,t,key==='gift',i>=4,i>1);
  if(key==='grass'){
    crowd(c,-520,251,60,t);
    garland(c,88,t);
    box(c,-900,252,1800,208,fade(c,252,200,'#58aa7c','#185569'));
    for(let j=0;j<155;j++) oval(c,j*83%1100-550,267+j*17%96,3,1,'#ffeca16b');
    const d=i===scenes.grass.length-1?51:84;
    for(const side of [-1,1]){
      c.save();
      c.beginPath();c.rect(-270,0,540,305);c.clip();
      person(c,side<0?'enes':'zelda',side*d,336,2.05,t,'mutlu',false,'fest');
      c.restore();
      oval(c,side*d,304,34,12,'#202442');
      oval(c,side*d+side*26,312,13,5,'#fff');
    }
    const x=i<2?-33:18;
    box(c,x,129,1,145,'#fff4c2');
    drawMiniHeartBalloon(c,x,113+Math.sin(t*2)*4,37);
    label(c,'✦',d+33,175,20,'#ffda81');
    if(i===scenes.grass.length-1) for(let j=0;j<9;j++) drawMiniHeartBalloon(c,(j%2?1:-1)*(118+Math.floor(j/2)*42),320-(t*60+j*91)%245,9);
  } else if(key==='zorb'){
    fair(c,t);
    const approach=Math.max(0,1-age*1.6);
    const impact=Math.max(0,age-.625);
    for(const side of [-1,1]){
      const x=side*(82+approach*130+19*(1-Math.exp(-impact*6)));
      const bounce=Math.abs(Math.sin(impact*8))*Math.exp(-impact*3)*25;
      oval(c,x,319,75-bounce,9,'#7c3c5266');
      c.save();c.translate(x,236-bounce);
      drawZorbBall(c,0,0,82,t,0,side*(approach*1.6+.13*Math.sin(t*2)));
      for(let k=0;k<14;k++){
        const angle=k*Math.PI/7+side*approach*1.6;
        oval(c,65*Math.cos(angle),65*Math.sin(angle),4,2.4,'#ffffffbb',angle);
      }
      if(side<0) person(c,'enes',0,49,1,t);
      else drawSalihNpc(c,{x:0,y:51},t);
      c.restore();
    }
    if(impact>0 && impact<1.3){
      c.globalAlpha=1-impact/1.3;
      for(let k=0;k<22;k++)oval(c,Math.sin(k)*72*impact,310-impact*(k*11%140),9+impact*8,9,'#ffe4af80');
    }
  } else if(key==='terminal'){
    box(c,-900,0,1800,460,fade(c,0,340,'#4eabd6','#fff4d1'));
    box(c,-323,88,646,245,'#f8e9c9',16);
    box(c,-335,78,670,48,'#27436a',9);
    label(c,'DÜZCE OTOGARI',0,103,23,'white');
    for(let j=-2;j<=2;j++) box(c,j*123-54,156,108,141,fade(c,156,141,'#7fbddd','#ffdbaf'),6);
    box(c,-900,331,1800,129,'#817071');
    person(c,'enes',-71-Math.max(0,1-age)*165,331,1.84,t);
    person(c,'zelda',71,331,1.84,t,'mutlu',i===1);
    box(c,123,274,43,54,'#995477',6);
  } else {
    const night=key==='night',tea=key==='tea';
    box(c,-900,0,1800,460,'#10133288');
    for(let j=-8;j<=8;j++){
      const y=181+j*j%51;
      box(c,j*74,y,70,170,'#212041');
      for(let k=0;k<9;k++) box(c,j*74+12+k%3*17,y+14+Math.floor(k/3)*24,8,10,(k+j)%3?'#ffcc8a':'#434968');
    }
    if(night||tea){
      box(c,-900,294,1800,166,'#684441');
      glow(c,-128,202,180,'#ffca6c88');
      person(c,'enes',-107,329,2,t,night&&i===2?'saskin':'mutlu');
      box(c,-235,289,470,54,'#a46542',6);
      if(tea){
        const img=getStoryObjectImage('hatmi_cayi');
        if(img)c.drawImage(img,15,151,150,150);
        for(let k=0;k<6;k++) oval(c,92+Math.sin(k+t*3)*7,183-(t*39+k*13)%78,6,10,'#fff7da44');
      } else {
        box(c,44,119,99,178,'#141225',15);
        box(c,50,126,87,162,'#355278',11);
        label(c,'00.00',94,162,23,'#fff');
        label(c,'Zelda ♥',94,204,16,'#ffd6df');
        if(i>1) label(c,'🦭 🦭 🦭',94,248,19,'#fff');

      }
    }
  }
}

export class JuneStory {
  constructor(game){
    this.g=game;
    this.seen=new Set();
    this.photos={};
    for(const key of ['dufest','park']){
      const img=new Image();
      img.src='fotolar/'+key+'.jpg';
      this.photos[key]=img;
    }
  }

  check(){
    const g=this.g,p=g.player,x=p.x+p.w/2;
    if(!p.onGround || g.heldBalloon || g.levelFinished) return;
    if(this.tea && !this.seen.has('tea')) return this.enter('tea');
    if(x>1880 && !this.seen.has('zorb')) return this.enter('zorb');
    if(x>3050 && p.y+p.h>=370 && !this.seen.has('grass')) return this.enter('grass');
    if(x>=g.level.goal.x && g.busRace.isDone) this.enter('terminal');
  }

  enter(key){
    this.active=key;
    this.index=1;
    this.age=this.wait=0;
    this.g.input.reset();
    this.g.bubble=null;
    this.g.callbacks.onBirthdayScene(!!key);
    if(key)this.seen.add(key);
  }

  update(dt){
    this.age+=dt;
    this.wait+=dt;
    if(this.finishing && this.wait>.32){
      const g=this.g;
      this.enter(null);
      g.levelFinished=true;
      g.setPaused(true);
      sound.playWin();
      g.callbacks.onLevelComplete({level:g.level,stars:g.starsCollected,score:g.score});
    }
  }

  next(){
    const g=this.g,key=this.active;
    if(this.finishing||g.paused||this.wait<.28||this.age<(this.photos[key]?1:key==='zorb'?.8:.35))return;
    this.wait=0;
    if(++this.index<scenes[key].length){
      if(key==='gift'&&this.index===2)sound.playStar();
      return;
    }
    if(key==='park'){
      // Dokunmanın ürettiği click, sonuç penceresindeki tekrar düğmesine geçmesin.
      this.finishing=true;
      return;
    }
    const next={grass:'dufest',terminal:'night',night:'cake',cake:'gift',gift:'park'};
    this.enter(next[key]||null);
    if(!this.active) {
      g.player.invincibleTimer=1;
    }
  }

  draw(c,w){
    const key=this.active,i=this.index,t=this.g.elapsed;
    const [title,...lines]=scenes[key];
    c.save();
    c.translate(w/2,0);
    const img=this.photos[key];
    if(img){
      backdrop(c,key==='park'?'gift':'grass',scenes.grass.length-1,t,2);
      box(c,-w/2,0,w,460,'#170d24c9');
      if(img.complete&&img.naturalWidth){
        c.save();
        c.translate(-91,230+115*Math.max(0,1-this.age*2)**3);
        c.rotate(-.043);
        box(c,-153,-211,306,422,'#fffaeb',4);
        c.drawImage(img,-142,-200,284,379);
        label(c,title,0,194,16,'#49313c',280);
        c.restore();
      }
      label(c,key==='park'?'iyi ki varsınn':'14 Mayıs',166,173,24,'#ffdb9b');
      label(c,key==='park'?'🦭 ♥ 🦭':'biz olduk ♥',166,209,23,'#fff');
      box(c,82,260,168,47,'#ffdc9d',23);
      label(c,key==='park'?'Bölümü bitir  ›':'Devam  ›',166,284,18,'#3f2940');
    } else {
      backdrop(c,key,i,t,this.age);
      box(c,-165,18,330,42,'#251b36e6',21);
      label(c,title,0,39,18,'#ffe5ac');
      const [speaker,line]=lines[i-1];
      const bw=Math.min(640,w-28);
      box(c,-bw/2,350,bw,99,'#fff6e9',21);
      label(c,speaker,0,370,16,speaker==='Zelda'?'#246391':'#9b4159');
      const split=line.length>67?line.indexOf(' ',39):-1;
      if(split>0){
        label(c,line.slice(0,split),0,397,19,'#322239',bw-62);
        label(c,line.slice(split+1),0,422,19,'#322239',bw-62);
      }else label(c,line,0,409,20,'#322239',bw-62);
      label(c,'›',bw/2-24,404,28,'#943853');
    }
    c.restore();
  }
}

