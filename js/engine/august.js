import { box, oval, glow, fade, label } from './may_art.js';
import { drawAprilTree } from './renderer_level1.js';
import { drawCharacterHead } from '../assets.js';
import { shirt, arm, sneaker } from './wardrobe.js';

function stroke(c,col,width,...pts) {
  c.strokeStyle=col;
  c.lineWidth=width;
  c.beginPath();
  for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);
  c.stroke();
}

function tractor(c,x,y) {
  c.save();
  c.translate(x,y);
  oval(c,0,0,81,6,'#32452f69');
  box(c,-53,-97,55,66,'#32404a',6);
  box(c,-47,-91,42,43,fade(c,-91,42,'#61919d','#d7edf1'),3);
  box(c,-59,-103,67,9,'#c33630',4);
  box(c,-55,-102,59,3,'#ff9260');
  stroke(c,'#2d3741',5,35,-56,35,-82,39,-85);
  stroke(c,'#52646d',4,-27,-90,-27,-46);
  box(c,-25,-60,86,38,fade(c,-60,38,'#fa6748','#9b2724'),7);
  box(c,1,-53,59,4,'#ffd981');
  box(c,53,-47,6,15,'#383542');
  box(c,52,-56,8,7,'#fff0b3',2);
  box(c,51,-27,19,6,'#313844',2);
  box(c,-71,-69,64,12,'#e44633',6);
  for(const [u,r] of [[-38,33],[44,21]]){
    oval(c,u,-r,r,r,'#252932');
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;
      oval(c,u+(r-2)*Math.cos(a),-r+(r-2)*Math.sin(a),4,r*.17,'#40404a',a+.4);
    }
    oval(c,u,-r,r*.62,r*.62,'#e6c999');
    oval(c,u,-r,r*.48,r*.48,'#ad3a29');
    oval(c,u,-r,5,5,'#ffd7ac');
  }
  c.restore();
}

function wheat(c,lo,hi,t) {
  for(let x=Math.ceil(lo/7)*7;x<hi;x+=7) {
    const y=360-11*Math.sin(x*.59)-8*Math.sin(x*.18);
    const sway=4*Math.sin(x*.035+t*2);
    stroke(c,'#bb8d35',1.6,x,375,x+sway,y);
    oval(c,x+sway,y,2.6,8,x%3?'#ffe392':'#ecae45',sway*.075);
    oval(c,x-4,y+10,1.9,7,'#93a345',-.75);
    if(x%5===0)oval(c,x,363,4,3,'#ff7755');
  }
}

function guest(c,x,y,color,t,dance) {
  const step=dance?Math.sin(t*6+x*.01):0;
  const v=y-44-Math.abs(step)*4;
  stroke(c,'#33273e',6,x-6,y,x,v+17,x+7+step*4,y);
  box(c,x-10,v,20,29,color,8);
  if(dance)stroke(c,color,5,x-15,v+step*6,x,v+11,x+15,v-step*6);
  oval(c,x,v-6,10,11,'#cb8e75');
  oval(c,x-2,v-11,11,7,'#302233',-.28);
  oval(c,x+4,v-6,1,1,'#38263d');
}

function party(c,left,right,t) {
  for(let x=1860;x<3420;x+=30){
    if(x<left-45||x>right+45||Math.abs(x-2600)<90||Math.abs(x-2225)<124)continue;
    guest(c,x,339+6*Math.sin(x),['#945678','#5e597e','#976347','#35435c'][x/30%4],t,true);
  }
  for(const x of [1930,2400,2835,3120,3370]){
    if(x<left-100||x>right+100)continue;
    for(const s of [-1,1]){
      box(c,x+s*54-13,316,26,46,'#c89289',7);
      box(c,x+s*54-10,320,20,20,'#ffddcb',4);
    }
    box(c,x-52,326,104,34,fade(c,326,34,'#e8bfbb','#9b7385'),7);
    for(let i=-45;i<50;i+=14)oval(c,x+i,341,5,17,'#ffead944');
    oval(c,x,326,52,8,'#ffe7cd');
    box(c,x-5,307,10,19,'#88a693',3);
    for(let j=-2;j<3;j++)oval(c,x+j*5,304+j*j,5,5,j%2?'#fa8da4':'#fff4d5');
    for(let j=-1;j<=1;j+=2)box(c,x+j*31,314,6,12,'#ee9e56',2);
  }
  guest(c,2585,354,'#272038',t,false);
  guest(c,2613,354,'#fff4dc',t,false);
  oval(c,2613,340,19,16,'#fff4dc');
  oval(c,2609,298,14,7,'#fff9efba');
}

export function augustWorld(c,g) {
  const left=g.camera.x,right=left+g.viewW,t=g.elapsed;
  c.save();
  c.lineCap='round';
  if(left<1820){
    for(let j=0;j<6;j++){
      const x=left*.57+((j*206+t*20)%1700)-35;
      if(x>1770)continue;
      const y=119+j*13+Math.sin(j+t)*8;
      const flap=Math.sin(t*5+j)*4;
      stroke(c,'#415674ad',1.7,x-8,y-flap,x,y+2,x+8,y-flap);
    }
    for(let x=24;x<1820;x+=117){
      if(x<left-130||x>right+130)continue;
      c.save();c.translate(x,370);c.scale(.54,.55+.16*Math.sin(x));drawAprilTree(c,0,0,t);c.restore();
    }
    for(const [x,end] of [[0,637],[1336,1820]]){
      box(c,x,331,end-x,41,fade(c,331,41,'#d4b74a','#efa953'));
      for(let k=0;k<6;k++)box(c,x,333+k*7,end-x,2,'#fff6be77');
      for(let k=x+9;k<end;k+=67)box(c,k,314,7,56,'#935839',2);
      for(let k=0;k<2;k++)box(c,x,322+k*18,end-x,6,'#bc8050');
      wheat(c,Math.max(left,x),Math.min(right,end),t);
    }
    if(left<1710 && right>1510)tractor(c,1615,369);
    for(const p of g.platforms){
      if(p.style!=='rotten_roof')continue;
      const y=p.y+20;
      box(c,p.x+9,y,p.w-18,460-y,fade(c,y,110,'#795348','#e6b476'));
      for(const s of [14,77])box(c,p.x+s,y,7,150,'#6b4034');
      box(c,p.x+27,y+23,43,44,'#5b3632',3);
      for(let j=0;j<2;j++)box(c,p.x+31+j*19,y+27,16,35,'#425571');
      box(c,p.x+24,y+66,50,6,'#8d513b');
      if(p.crumbleState==='shaking'){
        for(let j=0;j<6;j++)box(c,p.x+12+j*14,y+((t*165+j*19)%60),6,4,'#e47947');
      }
    }
    for(let i=0;i<28;i++){
      const x=left+((i*223+t*14)%g.viewW);
      if(x<1815)oval(c,x,160+(i*43)%197+7*Math.sin(t+i),1.6,1.6,'#fff5bacc');
    }
  }
  if(left<3440&&right>1840){
    party(c,left,right,t);
    // Çapraz ipler, sahne arkasındaki sıcak ampuller
    for(let j=0;j<2;j++){
      c.beginPath();c.moveTo(1840,157+j*72);
      for(let i=1;i<=42;i++){
        const u=i/42;
        c.lineTo(1840+1575*u,157+j*72+Math.sin(u*Math.PI)*63+u*72*(1-j*2));
      }
      c.lineWidth=1.6;c.strokeStyle='#3a2442';c.stroke();
      for(let i=1;i<=42;i++){
        const u=i/42,x=1840+1575*u,y=157+j*72+Math.sin(u*Math.PI)*63+u*72*(1-j*2);
        if(x<left-30 || x>right+30)continue;
        glow(c,x,y+6,20,'#ffbc6088');
        box(c,x-2,y-1,4,5,'#57394a');
        oval(c,x,y+6,3,4,'#fff2bd');
      }
    }
  }
  if(left<4960&&right>3465){
    for(let x=3510;x<4910;x+=224){
      if(Math.abs(x+69-4215)>154)box(c,x,178,138,4,'#d8fcff',2);
      glow(c,x+69,181,70,'#71cdf94d');
      if(x<left-190||x>right)continue;
      const v=280+6*Math.sin(t*3+x);
      guest(c,x+77,331,'#477393',t,false);
      stroke(c,'#7890aa',4,x+45,v,x+109,v);
      for(const s of [-1,1])box(c,x+74+s*27,v-10,6,20,'#101933',2);
      box(c,x+12,331,32,20,'#554781',6);
      box(c,x+49,331,10,22,'#7ee0ea',3);
      box(c,x+51,328,6,4,'#e4fbfa');
    }
  }
  if(left<6280 && right>5000){
    glow(c,5275,305,90,'#83ffcb44');
    box(c,5418,311,38,58,'#6f4640',5);
    box(c,5410,313,31,43,'#445599',8);
    stroke(c,'#a4ace9',3,5413,318,5421,340,5418,351);
    for(let i=0;i<3;i++)box(c,5455,361-i*6,26,5,['#b78162','#c8b574','#457fa3'][i]);
    glow(c,6098,319,70,'#ffbf6955');
    if(g.stealthState.phase==='peeking' && g.stealthState.active){
      c.fillStyle='#ffeea12b';c.beginPath();c.moveTo(6170,324);c.lineTo(5540,218);c.lineTo(5540,371);c.fill();
    }
  }
  c.restore();
}

function branch(c,x,y,l,w,a,depth,t){
  const u=x+Math.cos(a)*l,v=y+Math.sin(a)*l;
  stroke(c,'#241e37',w,x,y,u,v);
  stroke(c,'#51344b',w*.24,x+w*.24,y,u+w*.24,v);
  if(depth){
    branch(c,u,v,l*.68,w*.62,a-.52,depth-1,t);
    branch(c,u,v,l*.79,w*.6,a+.49,depth-1,t);
  }else{
    for(let j=0;j<10;j++){
      const dx=Math.sin(j*32+x)*36,dy=Math.cos(j*6.8+y)*19;
      oval(c,u+dx,v+dy+Math.sin(j+t)*2,27,18,['#162640','#19384a','#225257'][j%3],j);
      oval(c,u+dx+13,v+dy-7,7,3,'#618b79',j+t*.08);
    }
  }
}

function garden(c,w,t){
  box(c,0,0,w,460,fade(c,0,366,'#100f36','#836096'));
  glow(c,w*.69,157,253,'#729eff55');
  for(let i=0;i<156;i++){
    const x=i*191.7%w,y=(i*37.33)%280;
    oval(c,x,y,1+.45*Math.sin(t*2+i),1,'#fff6da');
  }
  const moon=w*.75;
  glow(c,moon,90,96,'#ffedb888');
  oval(c,moon,90,23,23,'#fff5cd');
  for(let j=0;j<3;j++){
    c.fillStyle=['#554577','#343564','#242845'][j];
    c.beginPath();c.moveTo(0,460);
    for(let x=0;x<=w+10;x+=10)c.lineTo(x,238+j*32+24*Math.sin(x/87+j*2)+8*Math.cos(x/38));
    c.lineTo(w,460);c.fill();
  }
  for(let i=0;i<w;i+=25){
    const y=285+13*Math.sin(i/67)+8*Math.cos(i);
    box(c,i,y,23,43,'#202342');
    for(let j=0;j<3;j++)if(Math.sin(i+j)>0){
      box(c,i+4+j*6,y+6,3,5,'#ffe699');glow(c,i+6+j*6,y+9,10,'#ffae5e60');
    }
  }
  box(c,0,319,w,141,fade(c,319,141,'#154048','#11142e'));
  c.lineCap='round';
  const root=w*.16;
  branch(c,root,355,145,62,-1.73,3,t);
  branch(c,root-17,222,86,40,-1.24,3,t);
  stroke(c,'#281e33',28,root-18,188,root+48,101,w*.44,65,w*.58,46);
  stroke(c,'#694056',4,root-12,191,root+50,108,w*.44,72);
  for(let i=0;i<84;i++){
    const x=i*87%(w*.61),y=22*Math.cos(i)+7+24*Math.sin(x/47);
    oval(c,x,y,42,26,['#12223f','#1c3649','#14454c'][i%3],.1*Math.sin(t+i));
    oval(c,x+6,y+22,9,4,'#527f74',Math.sin(t+i));
  }
  for(let i=0;i<w;i+=9){
    const y=356+Math.sin(i)*17;
    oval(c,i,y,4,12,'#1b5352',Math.sin(i+t*.3));
    if(i%4===0)oval(c,i,y-9,3,2,'#fac881');
  }
  for(let i=0;i<23;i++){
    const x=(i*171.7)%w+Math.sin(i+t)*11,y=210+(i*29)%145+Math.cos(i+t*1.4)*12;
    glow(c,x,y,10,'#f4e76466');
    oval(c,x,y,1.7,1.7,'#ffee89');
  }
}

export function walnutNight(c,w,t,elapsed,outro,smile){
  c.save();
  const zoom=1+.055*(1-Math.exp(-elapsed*3));
  c.translate(w*.43*(1-zoom),230*(1-zoom));
  c.scale(zoom,zoom);
  garden(c,w,t);
  const x=w*.43,scale=Math.min(1.85,w/390);
  const a=Math.sin(t*1.7)*.066;
  const dim=Math.max(0,1-outro*1.9);
  stroke(c,'#39273d',14,x-72*scale,75,x,62,x+74*scale,53);
  stroke(c,'#6f465a',3,x-72*scale,79,x,66,x+74*scale,57);
  for(let i=-6;i<=6;i++){
    const u=x+i*11*scale,v=63-i*1.85;
    oval(c,u,v-8,15,7,'#215052',-.4+Math.cos(i+t)*.1);
    glow(c,u,v+7,9,'#ffac4999');
    oval(c,u,v+7,2.4,2.8,'#fff2bc');
  }
  c.translate(x,64);c.rotate(a);c.translate(0,225);c.scale(scale,scale);
  oval(c,0,12,101,7,'#09112970');
  for(const d of [-1,1]){
    const end=(225+d*10)/scale;
    stroke(c,'#392433',5,81*d,1,65*d,-end);
    stroke(c,'#dcad75',2.8,81*d,1,65*d,-end);
    stroke(c,'#ffe49c',1,81*d+1,1,65*d+1,-end);
    for(let j=0;j<4;j++)box(c,81*d-4,-8+j*2,8,1.4,'#c99355');
  }
  box(c,-91,-1,182,12,'#603745',4);
  box(c,-92,-4,184,10,fade(c,-4,10,'#eda865','#9f593c'),3);
  for(let j=-80;j<=80;j+=20)oval(c,j,1,1.35,1.35,'#5b3c3d');
  // Reclining pose. Both heels rest on the same broad plank.
  stroke(c,'#13182b',12,-11,-11,21,-26,49,-10);
  stroke(c,'#262d47',12,-14,-10,27,-12,60,-10);
  stroke(c,'#596281',1,-9,-8,26,-10,55,-8);
  sneaker(c,52,-11,'#252936','#fff',-.55,1);
  sneaker(c,63,-9,'#252936','#fff',-.26,1);
  c.save();
  c.translate(-34,-30);c.rotate(-.86);
  shirt(c,0,'enes',null,0,0,t,false,'#e1d5ff');
  c.restore();
  arm(c,-39,-24,-27,-12,'#242837','#788297','#ffd3af');
  const handY=-45+15*(1-dim);
  arm(c,-25,-33,-5,handY,'#303447','#7e89a0','#ffd3af');
  drawCharacterHead(c,'enes',smile?'mutlu':'normal',-51,-45,26,1,
    {headTilt:-.55-.21*(1-dim),showDecor:false});
  c.save();c.translate(-3,handY-7);c.rotate(.35);
  box(c,-5,-9,10,18,'#8393ad',2);
  box(c,-4,-8,8,16,'#11172a',1);
  c.globalAlpha=dim;
  box(c,-4,-8,8,16,'#c8ffe7',1);
  glow(c,-8,0,31,'#b8e7ff77');
  c.restore();c.restore();
  if(elapsed<1.75){
    c.save();c.globalAlpha=Math.min(1,(1.75-elapsed)*3);
    box(c,w/2-109,14,218,34,'#181635cf',17);
    label(c,'★  Ahşap Salıncak',w/2,31,16,'#ffdd83');
    c.restore();
  }
}
