import { drawCharacterSprite } from './player.js';
import { box, oval, glow, fade, label, flame, planter } from './may_art.js';
import { sound } from '../audio.js';

function lounge(c,w,t) {
  const mid=w/2;
  box(c,0,0,w,460,fade(c,0,380,'#281931','#bf7850'));
  for(let i=-4;i<=4;i++) {
    const x=mid+i*188;
    box(c,x-91,53,182,266,'#74402f');
    box(c,x-86,58,172,252,'#ba7946');
    box(c,x-82,62,164,244,fade(c,62,236,'#38233c','#dc884b'));
    for(let j=0;j<15;j++) oval(c,x-72+j*10,196+Math.sin(j*8)*37,6,6,'#ffd77772');
    for(const side of [-1,1]) {
      for(let j=0;j<4;j++) {
        oval(c,x+side*(79-j*6),118,11,87,j%2?'#932944':'#671b34',side*.1);
        oval(c,x+side*(79-j*6),245,9,78,j%2?'#7b1d3a':'#56182e',-side*.1);
      }
      box(c,x+side*73-14,176,28,6,'#eaa950',3);
    }
  }
  box(c,0,35,w,8,'#b27f43');
  // Altın çerçeveli küçük sahil resmi.
  const frame=mid-408;
  box(c,frame,72,108,137,'#583120',3);
  box(c,frame+3,75,102,131,'#d1994e',3);
  box(c,frame+7,79,94,123,'#ffdc92',2);
  box(c,frame+10,82,88,117,fade(c,82,117,'#452f55','#e88756'));
  oval(c,frame+52,126,18,18,'#ffe79e');
  box(c,frame+10,146,88,53,fade(c,146,53,'#6f8696','#1a314b'));
  for(let j=0;j<12;j++) box(c,frame+45+Math.sin(j*3)*10,148+j*4,18,2,'#ffdb9070');
  box(c,0,308,w,152,'#39192a');
  for(const x of [mid-306,mid,mid+306]) {
    box(c,x-1,0,2,65,'#dfaa64');
    for(let j=-2;j<=2;j++) {
      const y=62+Math.abs(j)*7;
      box(c,x+j*16-1,y,2,34-Math.abs(j)*9,'#e8b366');
      oval(c,x+j*16,y,4,7,'#fff6bb');
      oval(c,x+j*16,101-Math.abs(j)*3,3,6,'#ffdc90');
      glow(c,x+j*16,y,36,'#ffbf4988');
    }
    box(c,x-34,91,68,4,'#dc9f58',3);
  }
  for(const side of [-1,1]) {
    planter(c,mid+side*245,367,1.94);
    box(c,mid+side*89-72,222,144,149,'#482033',24);
    box(c,mid+side*89-65,229,130,137,'#853e43',20);
  }
  glow(c,mid,213,260+Math.sin(t*3)*5,'#ffb46442');
}

function dessert(c,x,y,candle,t,blown) {
  oval(c,x,y+2,53,13,'#49243185');
  oval(c,x,y,49,11,'#f2cdaa');
  oval(c,x,y-3,47,10,'#fff4e1');
  box(c,x-30,y-33,60,31,'#481f23',7);
  oval(c,x,y-6,30,6,'#481f23');
  for(const d of [10,21]) {
    oval(c,x,y-d,30,6,'#bd774d');
    oval(c,x,y-d-3,30,6,'#613027');
  }
  oval(c,x,y-32,31,8,'#361621');
  for(let i=-2;i<=2;i++) box(c,x+i*12-3,y-32,6,8+Math.cos(i*4)*5,'#361621',3);
  oval(c,x-13,y-34,10,2,'#ae6753');
  oval(c,x+15,y-38,6,5,'#f54e56');
  oval(c,x+18,y-43,5,2,'#84a551',-.5);
  if(!candle) return;
  box(c,x-4,y-68,8,36,'#ff8498',3);
  for(let i=0;i<4;i++) oval(c,x,y-62+i*8,4.6,1.7,'#fff4dc',-.45);
  box(c,x-1,y-73,2,6,'#512e30');
  if(blown<0) flame(c,x,y-78,t);
  else if(blown<1.65) {
    c.save();
    c.globalAlpha=1-blown/1.65;
    for(let i=0;i<7;i++) oval(c,x+blown*26+Math.sin(i+blown*4)*5,y-74-i*4-blown*36,3+i,5,'#fffbf349');
    c.restore();
  }
}

function table(c,w,t,blown) {
  const mid=w/2;
  lounge(c,w,t);
  for(const side of [-1,1]) {
    c.save();
    c.translate(mid+side*95,354);
    c.scale(2.44,2.44);
    const lean=side<0 && blown>=0 ? Math.max(0,1-blown*2) : 0;
    drawCharacterSprite(c,{charId:side<0?'zelda':'enes',footX:0,footY:0,
      time:t,outfit:'cafe',facing:-side,expression:blown<0 && side>0?'normal':'mutlu',headTilt:side*.05+lean*.15,
      headOffsetX:lean*6,pendantSwing:Math.sin(t*2)*.08});
    c.restore();
  }
  if(blown<0) glow(c,mid-58,251,135+Math.sin(t*7)*5,'#ffbc434d');
  box(c,mid-244,322,488,120,'#442032',17);
  oval(c,mid,325,246,43,'#8c4937');
  oval(c,mid,319,246,42,fade(c,277,80,'#cc8554','#9e5038'));
  dessert(c,mid-58,334,true,t,blown);
  dessert(c,mid+58,334,false,t,blown);
}

function pill(c,x,y,text,color='#ffdc9c',width=242) {
  box(c,x-width/2,y-20,width,40,color,20);
  label(c,text,x,y,18,'#422238',width-20);
}

function messages(c,w,lines,n) {
  const x=w/2-241;
  box(c,x,29,482,401,'#fff1dd',24);
  box(c,x,29,482,55,'#155552',[24,24,0,0]);
  label(c,'3 Mayıs 2026   •   Enes',w/2,57,20,'white');
  let y=98;
  for(const [who,line] of lines.slice(0,n+1)) {
    const right=who==='zelda';
    c.font='800 17px Nunito, "Segoe UI", sans-serif';
    const rows=[''];
    for(const word of line.split(' ')) {
      const next=(rows.at(-1)+' '+word).trim();
      if(c.measureText(next).width>337) rows.push(word);
      else rows[rows.length-1]=next;
    }
    const bw=Math.max(...rows.map(row=>c.measureText(row).width))+32;
    const bx=right?x+464-bw:x+18;
    box(c,bx,y,bw,rows.length*22+15,right?'#c3ebcc':'#ffffff',13);
    rows.forEach((row,i)=>label(c,row,bx+bw/2,y+19+i*22,17,'#243c45'));
    y+=rows.length*22+24;
  }
  pill(c,w/2,399,n===lines.length-1?'Düzce’ye devam  →':'Mesajları oku  ›');
}

export class BirthdayFinale {
  constructor(data,game) {
    this.data=data;
    this.game=game;
    this.phase=null;
    this.read=false;
    this.prints=[];
    this.mudTime=0;
    this.step=0;
    this.photo=new Image();
    this.photo.src='fotolar/the_muze.jpg';
  }

  trackMud(dt,inMud) {
    const p=this.game.player;
    this.mudTime=inMud ? 1.1 : Math.max(0,this.mudTime-dt);
    this.step-=dt;
    for(const print of this.prints) print.life-=dt;
    while(this.prints.length && this.prints[0].life<=0) this.prints.shift();
    if(!inMud && this.mudTime && this.step<=0 && p.onGround && Math.abs(p.vx)>30) {
      this.prints.push({x:p.x+p.w/2,y:p.y+p.h+2,angle:p.facing*.17,life:1.35});
      this.step=.11;
    }
  }

  enter(phase) {
    this.phase=phase;
    this.index=0;
    this.timer=0;
    this.age=0;
    this.game.input.reset();
    this.game.callbacks.onBirthdayScene?.(!!phase);
    this.game.bubble=null;
  }

  update(dt) {
    this.timer+=dt;
    this.age+=dt;
    if(this.phase==='blow' && this.timer>=1.9) this.enter('after');
  }

  next() {
    if(!this.phase || this.timer<.24 || this.game.paused) return;
    if(this.phase==='blow'||(this.phase==='photo'&&this.timer<1)) return;
    this.timer=0;
    const lines=this.data[this.phase];
    if(lines && ++this.index<lines.length) return;
    switch(this.phase) {
      case 'messages':
        this.read=true;
        this.enter(null);
        break;
      case 'table': this.enter('wish'); break;
      case 'wish':
        this.enter('blow');
        sound.playWin();
        break;
      case 'after': this.enter('photo'); break;
      case 'photo': {
        const g=this.game;
        this.enter(null);
        g.levelFinished=true;
        g.setPaused(true);
        g.callbacks.onLevelComplete?.({level:g.level,stars:g.starsCollected,score:g.score});
        break;
      }
    }
  }

  draw(c,w,t) {
    const mid=w/2,phase=this.phase;
    if(phase==='messages') {
      box(c,0,0,w,460,'#101e36b0');
      messages(c,w,this.data.messages,this.index);
      return;
    }
    c.save();
    const progress=phase==='table'?Math.max(0,1-this.age/.65)**2:0;
    const zoom=1-.09*progress;
    if(progress) box(c,0,0,w,460,'#281931');
    c.translate(mid*(1-zoom),230*(1-zoom));
    c.scale(zoom,zoom);
    table(c,w,t,phase==='blow'?this.timer:phase==='table'||phase==='wish'?-1:2);
    c.restore();
    if(progress) box(c,0,0,w,460,'rgba(40,25,49,'+progress+')');
    if(phase==='photo') {
      const img=this.photo;
      box(c,0,0,w,460,'#1c1021c9');
      c.save();
      c.translate(mid-89,230+120*Math.max(0,1-this.timer*2)**3);
      c.rotate(-.052);
      box(c,-155,-212,310,424,'#fff8eb',4);
      if(img.complete && img.naturalWidth) c.drawImage(img,-142,-199,284,379);
      else {
        c.save();
        c.beginPath();
        c.rect(-142,-199,284,379);
        c.clip();
        c.translate(-mid,-230);
        table(c,w,t,2);
        c.restore();
      }
      label(c,'The Muze   •   4 Mayıs 2026',0,195,16,'#593638');
      c.restore();
      label(c,'iyi ki doğdunn',mid+167,177,23,'#ffdfb3');
      label(c,'Zelda  ♥',mid+167,213,30,'#fff6ee');
      pill(c,mid+167,290,'Bölümü bitir  ›','#ffdc9c',165);
      c.globalAlpha=Math.max(0,1-this.timer*2.5);
      box(c,0,0,w,460,'white');
      c.globalAlpha=1;
      return;
    }
    if(phase==='blow') {
      for(let i=0;i<65;i++) {
        const u=(i*53%101)/100;
        const x=mid+(u-.5)*Math.min(840,w)*this.timer;
        const y=306-(310+i%8*39)*this.timer+342*this.timer**2;
        oval(c,x,y,5,2,['#ff93b4','#ffe897','#71e5d1'][i%3],i+t*6);
      }
      pill(c,mid,402,'20 yaşına hoş geldinn ♥');
      return;
    }
    box(c,mid-144,13,288,36,'#331b2cda',18);
    label(c,'4 Mayıs 2026   •   The Muze',mid,31,17,'#ffdfaa');
    if(phase==='wish') pill(c,mid,402,'Dileğini tut ve mumu üfle  💨','#ffdc9c',316);
    else {
      const [who,line]=this.data[phase][this.index];
      const width=Math.min(w-40,622);
      box(c,mid-width/2,368,width,76,'#fff3e4',20);
      label(c,who==='enes'?'Enes':'Zelda',mid,387,16,who==='enes'?'#984345':'#275397');
      label(c,line,mid,417,20,'#402234',width-64);
      label(c,'›',mid+width/2-21,410,30,'#8f4054');
    }
  }
}
