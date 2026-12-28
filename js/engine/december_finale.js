import {box as b,oval as o,fade as f,label as l} from './may_art.js';
import {line,light,pill,ease,person,snowfall,ink,ivory,gold} from './december_shared.js';

export function envelope(c){
  c.save();c.lineJoin=c.lineCap='round';
  b(c,-110,-69,220,149,ivory,16);
  b(c,-104,-63,208,137,'#c14752',11);
  b(c,-89,-103,178,137,'#fff1cd',9);
  b(c,-78,-93,156,115,'#ffe6b3',6);
  l(c,'E  ♥  Z',0,-61,28,'#a43351');
  for(let i=0;i<3;i++)b(c,-58,-33+i*14,116-i*13,6,'#d89567',3);
  for(const d of [-1,1]){
    c.beginPath();c.moveTo(d*104,-57);c.lineTo(0,15);c.lineTo(d*104,71);c.closePath();
    c.fillStyle='#f88a7c';c.fill();
    line(c,'#ffd0a3',3,d*99,-49,d*22,7);
  }
  c.beginPath();c.moveTo(-102,70);c.lineTo(0,-1);c.lineTo(102,70);c.closePath();
  c.fillStyle='#ec5b62';c.fill();
  o(c,0,20,28,28,'#a12141');o(c,0,16,25,25,'#c72f44');
  l(c,'♥',0,16,33,gold);
  for(const d of [-1,1])l(c,'✦',85*d,42,19,ivory);
  c.restore();
}

export function drawPhone(c,s,x,y,k,on){
  c.save();c.translate(x,y);c.scale(k,k);
  b(c,-318,-151,636,343,'#210d2661',35);
  b(c,-318,-174,636,350,'#928b9e',35);b(c,-315,-172,630,344,'#171522',34);
  b(c,-300,-157,600,314,ink,24);c.clip();
  const bg=s.g.callbacks.titleCanvas;
  if(on){
    c.globalAlpha=on;
    if(bg.width&&bg.height)c.drawImage(bg,-300,-157,600,314);
    b(c,-300,-157,600,314,'#24132d28');
    c.save();c.shadowColor='#402044';c.shadowOffsetY=3;
    l(c,"Zelda & Enes'in",0,-76,36,ivory);
    l(c,'Maceraları',0,-31,48,gold);c.restore();
    b(c,-113,19,226,43,'#ee4b68',22);l(c,'Devam Et ▶',0,40,20,'white');
    b(c,-113,71,226,40,ivory,20);l(c,'Anı Defteri 📖',0,91,18,ink);
  }
  o(c,-287,0,5,5,'#131326');
  c.restore();
}

function night(c,w,t){
  b(c,0,0,w,460,f(c,0,460,'#14142f','#5a2447'));
  for(let i=0;i<77;i++){
    const x=i*197%w,y=13+i*71%443;
    const k=1+.5*Math.sin(i+t*1.7);
    if(i%8===0)l(c,'✦',x,y,10*k,gold);
    else o(c,x,y,k,k,'#fff3d1ac');
  }
}
function heart(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  c.moveTo(0,93);
  c.bezierCurveTo(-15,77,-112,13,-94,-43);
  c.bezierCurveTo(-85,-89,-24,-97,0,-54);
  c.bezierCurveTo(24,-97,85,-89,94,-43);
  c.bezierCurveTo(112,13,15,77,0,93);c.closePath();
  c.restore();
}
function restaurant(c,w,t,a,facade){
  const m=w/2,q=ease((a-.75)/4.2);
  c.save();c.translate(m,242);c.scale(2.84-1.96*q,2.84-1.96*q);
  c.translate(-m,-238);
  b(c,m-1000,303,2000,240,f(c,303,205,'#878cb2','#31365e'));
  for(let j=-4;j<5;j++){
    b(c,m+374*j-175,91,350,254,'#413551');
    for(let i=0;i<18;i++)b(c,m+j*374-150+i%6*52,118+Math.floor(i/6)*64,32,49,i%3?gold:'#766388',4);
  }
  facade(c,m,1,t);
  b(c,m-148,136,296,222,'#372330',6);
  b(c,m-139,145,278,204,f(c,145,204,'#f9b97d','#ad5054'));
  bulbs(c,m);
  person(c,'enes',m-47,253,t,1.49,.11,'mutlu');
  person(c,'zelda',m+48,258,t,1.42,-.1,'mutlu');
  b(c,m-139,287,278,62,'#aa6041');b(c,m-139,287,278,7,'#ebae75');
  o(c,m,302,66,7,'#703b41');b(c,m-30,287,60,12,'#2f263e',4);
  b(c,m-27,287,54,4,'#c8eaff',3);
  light(c,m,284,61);
  c.save();c.globalAlpha=q;
  line(c,'#ffffff47',6,m-130,231,m-67,149);
  line(c,'#ffffff47',2,m-129,249,m-49,149);
  for(const d of [-1,1]){
    b(c,m+134*d,139,6,208,ink);o(c,m+d*231,367,116,8,'#eef6ff');
  }
  c.restore();c.restore();
  c.save();c.globalAlpha=.15+.85*q;snowfall(c,w,t);c.restore();
}
function bulbs(c,m){
  for(let j=-5;j<=5;j++){
    const y=168-j*j*.65,x=m+j*24;
    line(c,ink,1,x,145,x,y);light(c,x,y,17);o(c,x,y,3,5,ivory);
  }
}
export function drawFinale(c,s,w,t,diningRoom,facade){
  const m=w/2,a=s.age;
  if(s.scene==='phone'||s.scene==='letter'){
    const zoom=ease((a-.23)/2.75);
    diningRoom(c,w,t);
    c.save();c.globalAlpha=zoom*.85;b(c,0,0,w,460,'#140f26');c.restore();
    drawPhone(c,s,m+101*(1-zoom),291-61*zoom,.196+(Math.min((w-52)/636,1.14)-.196)*zoom,ease((a-.38)/.6));
    if(a>3.65||s.scene==='letter'){
      c.save();c.globalAlpha=s.scene==='letter'?1:ease((a-3.65)/.7);
      night(c,w,t);c.restore();
    }
    return;
  }
  night(c,w,t);
  if(s.scene==='look'){
    c.save();c.globalAlpha=ease(a/.6);
    l(c,'Bir görevin daha kaldı...',m,106,22,gold);
    c.globalAlpha=ease((a-1)/.65);
    light(c,m,180,45);l(c,'♥',m,181,51+3*Math.sin(t*4),'#ff6880');
    l(c,'Karşındaki Enes’e bak ❤️',m,249,42,ivory,w-62);
    c.globalAlpha=ease((a-2)/.5);l(c,'bi de gerçek halime bak bakalım 😝',m,303,21,'#ffc7c4');
    c.globalAlpha=ease((a-3.4)/.5);pill(c,m,402,'Devam et  →',180);c.restore();
  }
  if(s.scene==='closing'){
    if(a<6.35){
      c.save();c.globalAlpha=ease(a/.53);
      if(a>4.91){
        c.beginPath();heart(c,m,232,(1-ease((a-4.91)/1.44))*w/78+.001);c.clip();
      }
      restaurant(c,w,t,a,facade);c.restore();
    }
    if(a>5.95){
      c.save();c.globalAlpha=ease((a-5.95)/.78)*(1-ease((a-9.45)/.55));
      l(c,"Zelda & Enes'in Maceraları",m,148,39,ivory,w-85);
      l(c,'21 Nisan 2026  —  ∞',m,211,25,gold);
      l(c,'mutlu yıllarr askımm ❤️',m,291,32,'#ffbfcc');c.restore();
    }
  }
}
