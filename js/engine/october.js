import { box, oval, fade, glow, label, planter } from './may_art.js';
import { drawCharacterHead } from '../assets.js';
import { drawCharacterSprite, drawGoldStarfishNecklace } from './player.js';
import { knitter, parkBench } from './october_front.js';
import { seatedShirt, arm, sneaker } from './wardrobe.js';
import { drawDuyguHeadPortrait, drawSalihHeadPortrait } from './okey_minigame.js';

const clamp = n => Math.min(1,Math.max(0,n));
function stroke(c,x,y,u,v,color,w=2) {
  c.strokeStyle=color; c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.lineTo(u,v); c.stroke();
}
function lamp(c,x,y,r) {
  glow(c,x,y,r,'#ffb343a6');
  oval(c,x,y,5,7,'#fff5bc');
}
export function maple(c,x,y,variant='gold',s=1) {
  const colors = variant==='red' ? ['#763449','#ad4053','#ea6053','#ffad69']:
    variant==='orange'?['#823d38','#bb5036','#f5823d','#ffbc57']:['#99552c','#db8027','#ffb934','#ffdf74'];
  c.save(); c.translate(x,y); c.scale(s,s);
  oval(c,0,0,51,5,'#391d452b');
  box(c,-7,-112,14,112,'#633741',5);
  box(c,-5,-98,4,98,'#995447',2);
  for(const d of [-1,1]) stroke(c,0,-43,d*44,-99,'#633741',7);
  for(let i=0;i<15;i++){
    const a=i*2.4, dx=Math.sin(a)*Math.sqrt(i)*14, dy=-105+Math.cos(a)*Math.sqrt(i)*12;
    oval(c,dx,dy,28,25,colors[0]);
    oval(c,dx-3,dy-7,26,23,colors[1]);
    oval(c,dx-7,dy-14,20,16,colors[2]);
    for(let k=0;k<3;k++) oval(c,dx-16+k*8,dy-23+5*Math.cos(k+i),4,2,colors[3],a+k);
  }
  for(let i=0;i<15;i++) oval(c,Math.sin(i*5)*61,-3-i%4,5,2,colors[1+i%3],i);
  c.restore();
}

// Zahidül Kevseri: beyaz bloklar, mavi sundurma, baklava pencereler ve saha.
export function dorm(c,x,y,t,off,withDiningHall=false) {
  c.save(); c.translate(x,y);
  if(withDiningHall){
    box(c,502,-203,486,203,'#b8a286',6);
    box(c,499,-205,492,14,'#793e4e',3);
    for(let i=0;i<8;i++){
      const dx=517+i*59;
      box(c,dx,-175,47,160,'#304159');
      box(c,dx+4,-170,39,88,fade(c,-170,88,'#fff3a8','#e59048'));
      box(c,dx+23,-170,3,88,'#485362');
      box(c,dx,-138,47,4,'#485362');
    }
    box(c,667,-198,158,33,'#263d59',6);
    label(c,'Yurt Yemekhanesi',746,-181,14,'#fff6d7');
  }
  box(c,0,-243,370,243,fade(c,-243,243,'#c5bfd4','#737695'));
  box(c,17,-254,305,105,'#ddd6da');
  box(c,10,-258,320,6,'#884757');
  box(c,0,-144,370,18,'#913f4d');
  box(c,0,-126,370,7,'#3267a3');
  for(let i=0;i<7;i++) for(let j=0;j<3;j++){
    c.save(); c.translate(43+i*43,-226+j*47+(j===2?32:0));
    const lit=(i+j)%3!==0 && !(i===2 && j===0 && off);
    if(lit) glow(c,0,0,29,'#ffc05271');
    if((i===1||i===4)&&j<2)c.rotate(Math.PI/4);
    box(c,-12,-12,24,24,'#535679');
    box(c,-10,-10,20,20,lit?'#ffe6a8':'#292d50');
    box(c,-1,-10,2,20,'#58607c'); box(c,-10,-1,20,2,'#58607c');
    c.restore();
  }
  box(c,266,-61,178,58,'#488d88',3);
  box(c,271,-44,168,22,'#a47c90');
  c.strokeStyle='#fff8db';c.lineWidth=1.4;c.strokeRect(270,-58,169,52);
  c.beginPath();c.ellipse(355,-32,19,10,0,0,Math.PI*2);c.stroke();
  stroke(c,355,-58,355,-6,'#fff8db',1);
  box(c,416,-96,4,75,'#464764');box(c,392,-95,32,19,'#ede2cc');box(c,389,-76,21,4,'#e56248');
  for(let i=0;i<29;i++)box(c,10+i*9,-67,2,67,'#203a45');
  for(const h of [-62,-19])box(c,8,h,256,4,'#253c51');
  for(const dx of [6,260])box(c,dx,-139,7,139,'#b5b9bf');
  box(c,0,-151,274,32,'#fff6e1',3);box(c,0,-151,42,32,'#243d7c',2);
  label(c,'KYK',21,-135,13,'#fff');
  label(c,'ZAHİDÜL KEVSERİ KIZ ÖĞRENCİ YURDU',158,-135,11,'#1b3355',218);
  lamp(c,267,-107,58);
  if(withDiningHall) {
    box(c,289,-259,94,35,'#242548',14);
    label(c,'22.30  ☾',336,-241,17,'#ffeaa2');
  }
  c.restore();
}

function sitter(c,id,x,y,t,s=2,tilt=0,expr='mutlu'){
  c.save();c.translate(x,y);c.scale(s,s);
  const z=id==='zelda';
  for(const k of [-1,1]){
    stroke(c,k*7,20,k*10,42,'#24263f',8);
    sneaker(c,k*11,42,'#f8fafc','#fff',0,k);
  }
  c.translate(0,21);c.rotate(tilt);c.translate(0,-21);
  seatedShirt(c,0,0,id,t,1,'october');
  const reach = z?1:-1;
  for(const d of [-1,1]){
    arm(c,13*d,6,d*(d===reach?9:14),22+Math.sin(t*2+d)*.75,
      z?'#2b65c8':'#303343',z?'#9acfff':'#535767','#ffdabd');
  }
  if(z)drawGoldStarfishNecklace(c,0,1,t,.98,.08);
  drawCharacterHead(c,id,expr,0,-21+Math.sin(t*2)*.6,23,z?1:-1,{showDecor:false,headTilt:tilt*.4});
  c.restore();
}
function leaves(c,w,t){
  for(let i=0;i<22;i++){
    const x=(i*127+25*t)%w,y=(i*47+32*t)%460;
    oval(c,x+12*Math.sin(t+i),y,6,2.6,i%2?'#ef924a':'#ffcc63',i+t*2);
  }
}
export function drawIremMoment(c,w,t) {
  const m=w/2, turn=t>2.3 , lean=clamp((t-.45)*2)*clamp((2.66-t)*3);
  box(c,0,0,w,460,fade(c,0,460,'#76c7e4','#ffe9ad'));
  glow(c,m-210,109,170,'#ffedaa');
  for(let i=-4;i<=4;i++)maple(c,m+154*i,288,i%2?'orange':'gold',1.35);
  box(c,0,285,w,175,fade(c,285,175,'#e5ae62','#a36452'));
  parkBench(c,m,386,true);
  knitter(c,m+54,386,t,turn,4.06);
  if(turn)label(c,'?',m+119,103,45,'#fff1aa');
  sitter(c,'zelda',m-72-42*clamp(1-t*2),239+16*lean,t,2.55,lean*.64,turn?'saskin':'mutlu');
  leaves(c,w,t);
  if(turn)label(c,'!',m-126,102,52,'#fff5c1');
  const message=t<2.3?'ben de örgü örmek istiyorum!':t<3.15?'Efendim?! Tanışıyor muyuz? 😳':'tanımadığım kızı irem sandım ya, inş bi daha görmem!';
  box(c,m-284,382,568,60,'#fff5e9',28);
  label(c,message,m,412,19,'#512941',540);
}

export function friend(c,x,y,t,duygu,speaking=false,s=3){
  c.save();c.translate(x,y);c.scale(s,s);
  const coat=duygu?'#f5dfae':'#344f8a',edge=duygu?'#cc9868':'#739bce';
  box(c,-14,-1,28,29,fade(c,0,27,coat,duygu?'#dca573':'#172957'),7);
  if(duygu){
    for(let j=0;j<4;j++)for(let k=-2;k<=2;k++){
      const ax=4*k,ay=7+j*4;
      stroke(c,ax-1.7,ay,ax,ay+1.6,'#ffedc5',1);
      stroke(c,ax,ay+1.6,ax+1.7,ay,'#b5775677',1);
    }
    box(c,-8,-2,16,6,'#fff1cb',3);
  }else{
    box(c,-5,1,10,23,'#e6e0d2');
    for(const d of [-1,1]){
      stroke(c,d*4,0,d*9,5,edge,3);
      stroke(c,d*9,5,d*5,13,edge,2);
    }
    box(c,7,13,5,3,'#e2a05e',1);
  }
  for(const d of [-1,1]){
    const lift=speaking&&!duygu&&d===1?11:0;
    arm(c,d*12,5,d*9,20-lift+Math.sin(t*2+d),coat,edge,'#ffcdac');
  }
  c.restore();
}
export function drawBiscuit(c,w,t,index){
  const m=w/2;
  box(c,0,0,w,460,fade(c,0,460,'#472536','#ab6247'));
  for(let i=0;i<13;i++)for(let x=-50+(i%2)*40;x<w;x+=88)box(c,x,i*24,85,21,'#f5a65c21',3);
  for(const d of [-1,1]){
    const x=m+d*334;
    box(c,x-96,65,192,213,'#3c2635',7);
    box(c,x-88,74,176,195,fade(c,74,195,'#343559','#e99477'));
    for(let i=0;i<12;i++)oval(c,x-78+i*14,184+Math.cos(i*6.6)*36,4,5,'#ffe5a5');
    box(c,x-4,71,8,200,'#45293a');box(c,x-88,122,176,7,'#45293a');
    planter(c,x,327,1.18);
    stroke(c,m+d*209,0,m+d*209,63,'#31212c',5);
    lamp(c,m+d*209,75,132);
    oval(c,m+d*209,63,34,13,'#344342');
  }
  box(c,m-137,25,274,61,'#224541',10);
  label(c,'B I S C U I T',m,46,23,'#ffe5ab');
  label(c,'14 Ekim   •   101 gecesi',m,70,14,'#ffe5ab');
  for(let i=0;i<4;i++){
    const x=m+(i-1.5)*143, y=177+Math.sin(t*2+i)*2;
    box(c,x-60,206,120,143,'#6a342b',19);
    box(c,x-54,211,108,114,'#99503a',15);
    if(i===1||i===2) friend(c,x,y+43,t,i===1,index===2);
    if(!i||i===3)sitter(c,i?'enes':'zelda',x,y+44,t,2.33,0,index===(i?1:0)?'mutlu':'normal');
    if(i===1)drawDuyguHeadPortrait(c,x,y,53,false);
    if(i===2)drawSalihHeadPortrait(c,x,y,53,index===2,false);
  }
  box(c,m-364,276,728,118,'#774124',24);
  box(c,m-350,282,700,86,'#22675b',20);
  for(let i=-2;i<=2;i++){
    if(!i)continue;
    const x=m+i*118;
    box(c,x-34,269,74,27,'#ce8041',4);
    for(let j=0;j<4;j++)box(c,x-28+16*j,260,14,21,'#fff7cf',3);
    oval(c,x+51,313,20,6,'#f9e3cc');box(c,x+41,291,20,21,'#b35027',6);
    oval(c,x+51,291,10,3,'#732d26');
  }
}

function bouquet(c,x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  for(let i=-2;i<=2;i++){
    c.save();c.rotate(i*.38);box(c,-22,-80,44,99,i%2?'#e43373':'#ff6694',5);c.restore();
  }
  for(let i=0;i<23;i++){
    const x=Math.sin(i*2.4)*Math.sqrt(i)*12,y=-57+Math.cos(i*2.4)*Math.sqrt(i)*8;
    for(let k=0;k<7;k++)oval(c,x,y,11,3,i%2?'#f3bdd8':'#fffae2',k*.45);
  }
  for(const [x,y] of [[-34,-56],[8,-72],[44,-48],[-4,-34]]){
    for(let i=0;i<15;i++){
      const a=i*.42;
      oval(c,x+9*Math.cos(a),y+9*Math.sin(a),12,4,i%2?'#fff5ca':'#fffef2',a);
    }
    oval(c,x,y,6,6,'#ffc85c');
  }
  box(c,-19,1,38,7,'#ffdb99',4);
  c.restore();
}
export function drawMeeting(c,w,t,line){
  const m=w/2;
  box(c,0,0,w,460,fade(c,0,460,'#21234c','#cb8591'));
  for(let i=0;i<74;i++)oval(c,i*123%w,i*63%182,1.5,1.5,'#ffebbb');
  box(c,0,309,w,151,'#624758');
  dorm(c,m-146,304,t,false);
  for(const d of [-1,1]){
    maple(c,m+325*d,310,d===1?'orange':'gold',1.65);
    lamp(c,m+d*223,162,89);
    c.save();
    c.translate(m+d*107,329);c.scale(2.12,2.12);
    drawCharacterSprite(c,{outfit:'october',charId:d<0?'zelda':'enes',footX:0,footY:0,facing:-d,time:t,onGround:true,
      expression:line===0&&d<0?'saskin':'mutlu',showHeart:line===1});
    c.restore();
  }
  const p=line?1:clamp(t/1.1);
  const handX=m+55-96*p;
  c.lineCap='round';
  stroke(c,m+80,237,handX+16,272,'#28283c',16);
  oval(c,handX+16,272,10,10,'#ffdfc5');
  if(p>.5)stroke(c,m-81,247,handX-18,279,'#3475bf',14);
  bouquet(c,m+55-96*p,291-17*Math.sin(Math.PI*p),.94);
  leaves(c,w,t);
}
function waffle(c,x,y) {
  oval(c,x,y+5,76,24,'#c19f85');
  oval(c,x,y,76,24,'#fffdf2');
  c.save();c.translate(x,y-4);c.scale(1,.5);
  oval(c,0,0,58,37,'#e9a447');c.clip();
  for(let i=-5;i<=5;i++){
    stroke(c,i*11,-40,i*11,40,'#b56b33',3);
    stroke(c,-60,i*11,60,i*11,'#b56b33',3);
    stroke(c,i*15-30,-40,i*15+30,40,'#673423',5);
  }
  c.restore();
  for(let i=-2;i<=2;i++)oval(c,x+i*19,y-12+6*Math.sin(i*2),9,6,i%2?'#eb3d53':'#fff1ac',i*.2);
}
export function drawTerrace(c,w,t,served,outro){
  const m=w/2, zoom=clamp(outro/3);
  box(c,0,0,w,460,fade(c,0,460,'#191938','#a45b66'));
  for(let i=0;i<65;i++)oval(c,i*131%w,i*71%291,1.6,1.6,'#fff8ce');
  c.save();c.translate(m,230+zoom*25);c.scale(1-.42*zoom,1-.42*zoom);c.translate(-m,-230);
  box(c,-40,-26,w+80,540,'#30212d',12);
  c.save();c.beginPath();c.rect(0,0,w,460);c.clip();
  box(c,0,0,w,460,fade(c,0,460,'#292c46','#e59871'));
  box(c,0,216,w,244,fade(c,216,244,'#9f725e','#e5bd96'));
  for(let i=-7;i<=7;i++){
    const x=m+i*98;
    box(c,x,121+Math.sin(i)*23,95,103,'#44364d');
    for(let j=0;j<6;j++)oval(c,x+j*16,172+16*Math.cos(i*j),5,6,j%3?'#ffe19e':'#ef906b');
    box(c,x-5,0,9,239,'#2a2029');
    stroke(c,m+i*51,216,m+i*167,460,'#88585588');
  }
  box(c,0,0,w,89,fade(c,0,89,'#221a23','#564044'));
  for(let i=-9;i<=9;i++) stroke(c,m+i*115,0,m+i*50,89,'#261e29',4);
  for(let i=-3;i<=3;i++){
    const x=m+i*129;
    lamp(c,x,88,80);oval(c,x,78,23,9,'#251f27');
  }
  for(const d of [-1,1]){
    for(let j=0;j<3;j++){
      const x=m+d*(220+88*j),y=215+j*22;
      box(c,x-27,y-17,54,68,'#d1ae8b',17);
      box(c,x-4,y,8,79,'#846458');
      oval(c,x,y,56,12,'#ffe2c7');
    }
    planter(c,m+d*308,284,1.25);
    const x=m+d*134;
    box(c,x-79,205,158,184,'#ecd5b8',35);
    sitter(c,d<0?'zelda':'enes',x,226+(d<0?9:0),t,2.93,d*.04);
  }
  oval(c,m,333,239,48,'#b3897a');oval(c,m,324,240,48,'#fff1de');
  for(let i=-4;i<=4;i++) stroke(c,m+i*38,296,m+i*35+26,348,'#b5998728');
  if(served){waffle(c,m-108,306);waffle(c,m+108,306);}
  bouquet(c,m,294,.65);
  if(!served){
    c.save();c.translate(m-82,295);c.rotate(-.14);box(c,-42,-21,84,42,'#d2e8a6',4);
    label(c,'E ♡ Z',0,0,17,'#ac4665');c.restore();
  }
  c.restore();
  if(zoom){
    c.globalAlpha=zoom;
    box(c,0,0,w,460,'#ffbe7017');
    for(const d of [-1,1])box(c,m+d*260,0,16,460,'#382737');
    box(c,-30,-35,w+60,86,'#3d2631',10);
    label(c,'WAFFLE  KITCHEN',m,10,38,'#ffd891');
  }
  c.restore();
  if(zoom){
    leaves(c,w,t);
    box(c,m-205,381,410,54,'#342138df',27);
    label(c,'21 Ekim 2026   •   6. ayımız 💚',m,408,23,'#fff2d1');
  }
}
