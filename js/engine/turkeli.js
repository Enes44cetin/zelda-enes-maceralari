import {box, oval, glow, fade} from './may_art.js';
import {drawAprilTree} from './renderer_level1.js';

function path(c, points, color) {
  c.beginPath();
  for(const [x,y] of points) c.lineTo(x,y);
  c.closePath();
  c.fillStyle=color;
  c.fill();
}

function boat(c,x,y,t,night=false) {
  c.save();
  c.translate(x,y+2*Math.sin(t+x));
  c.rotate(.05*Math.sin(t*2+x));
  const paint=night?'#302e59':'#fff2d2';
  oval(c,1,5,34,3,'#10385450');
  box(c,-10,-13,20,14,paint,2);
  box(c,-8,-11,15,6,night?'#ffca83':'#357ba2');
  box(c,-14,-16,27,3,'#bc4e50');
  box(c,8,-32,1,19,paint);
  path(c,[[8,-32],[20,-28],[8,-25]],'#ff635a');
  path(c,[[-30,-4],[29,-4],[18,5],[-22,5]],paint);
  box(c,-26,-2,49,3,'#ee7061');
  if(night)glow(c,2,-8,24,'#ffcb64aa');
  c.restore();
}

function reflection(c,x,y,t,length,color) {
  for(let j=0;j<48;j++){
    const u=j/48;
    const shift=Math.sin(j*2.39+t*1.5)*(9+u*31)+Math.sin(j*.42+t)*u*9;
    oval(c,x+shift,y+length*u,7+u*22+5*Math.cos(j+t),1.2,color);
  }
}

export function coast(c,g,a) {
  const w=g.viewW,t=g.elapsed,cam=g.camera.x;
  const dusk=a.warmGlow>.24?Math.min(1,(a.warmGlow-.24)/.21):0;
  const night=a.moonYakamozAlpha||0;
  c.save();
  // Uzak mahalleler ve küçük balıkçı limanı.
  const offset=cam*.22;
  const sunX=w*.78-(cam*.015)%220;
  for(let layer=0;layer<2;layer++){
    c.beginPath();
    c.moveTo(0,301);
    for(let x=0;x<=w+10;x+=10){
      const u=x+cam*(.13+layer*.04);
      const depth=1-.94*Math.exp(-(((x-sunX)/135)**2));
      c.lineTo(x,301-depth*(64-layer*25+Math.cos(u/67)*18+Math.sin(u/16)*4));
    }
    c.lineTo(w,301);
    c.fillStyle=night>.45?'#213254':dusk>.4?(layer?'#593e67':'#915676'):(layer?'#257e74':'#55a397');
    c.fill();
  }
  if(dusk && a.sunAlpha>0){
    c.globalAlpha=dusk*a.sunAlpha;
    oval(c,sunX,g.viewH*a.sunYRatio,27,27,'#fff2af');
    c.globalAlpha=1;
  }
  for(let j=Math.floor(offset/49)-1;j<(offset+w)/49;j++){
    if(j%11>5) continue;
    const x=j*49-offset,y=273-12*Math.sin(j*4)-8*(j%4);
    if(Math.abs(x+20-sunX)<117 || night>.58)continue;
    box(c,x,y,40,307-y,dusk>.36||night>.15?'#34315a':['#ffddb4','#f2b599','#fff2dc'][j%3],2);
    path(c,[[x-4,y],[x+12,y-9],[x+30,y-9],[x+44,y]],'#bd655d');
    for(let v=y+5;v<299;v+=15){
      for(let k=0;k<3;k++)box(c,x+5+11*k,v,6,8,dusk+night>.35?'#ffdb88':'#6194aa');
      box(c,x+2,v+7,36,2,'#92525566');
    }
  }
  const sea=fade(c,300,155,'#2b95c1','#59ead8');
  box(c,0,301,w,159,sea);
  if(dusk)box(c,0,301,w,159,fade(c,301,140,'rgba(226,129,138,'+dusk+')','rgba(73,66,139,'+dusk+')'));
  if(night)box(c,0,301,w,159,'rgba(12,38,83,'+night+')');
  for(let i=0;i<w/6;i++){
    const x=(i*71+7000-cam*.49+Math.cos(t+i)*6)%(w+34)-17;
    box(c,x,303+i*47%103+Math.sin(i+t*2),7+i%18,1.5,'#fff5e167');
  }
  reflection(c,night>.5?w*.78-(cam*.025)%240:sunX,302,t,89,dusk>.45?'#ffd58eaa':'#fff9ca6b');
  if(dusk>.1){
    c.globalAlpha=dusk;
    glow(c,sunX,290,88,'#ffb256c7');

    c.globalAlpha=1;
  }
  for(let i=0;i<3;i++)boat(c,(i*507+3200-cam*.39)%1521-50,312+i*8,t,night>.5);
  c.translate(-Math.round(cam),0);
  for(const x of [52,546,885,1440,1752,1930,4380,4814,5030,5410,5730]){
    if(x<cam-90||x>cam+w+90)continue;
    c.save();
    c.translate(x,372);
    c.scale(1.12,1.22);
    drawAprilTree(c,0,0,t+x);
    c.restore();
  }
  for(const p of g.platforms){
    if(p.x+p.w<cam||p.x>cam+w)continue;
    if(p.style==='sunset_sand'){
      for(let x=p.x+14;x<p.x+p.w-12;x+=32){
        const y=p.y+9+Math.sin(x)*5;
        oval(c,x,y,4,2,'#cb7657');
        oval(c,x+2,y-1,3,2,x%3?'#ffeab1':'#f79a88');
      }
    }
    if(p.style==='beach_deck'){
      for(const x of [p.x+8,p.x+p.w-18]){
        box(c,x,p.y+10,10,362-p.y,'#57384a');
        box(c,x+2,p.y+15,3,357-p.y,'#bb7e62');
        box(c,x-2,p.y+22,14,6,'#f8c884',2);
      }
    }
    if(p.style==='sinop_promenade'){
      for(let x=p.x+10;x<p.x+p.w-5;x+=51)box(c,x,337,4,35,'#436a7c');
      for(const y of [337,350])box(c,p.x+4,y,p.w-8,3,'#fff0d2');
    }
  }
  for(const x of [2109,2249]){
    box(c,x,333,9,40,'#895942');
    box(c,x-2,341,13,6,'#ffe4bc',2);
    oval(c,x+5,352,12,12,'#f76a49');
    oval(c,x+5,352,7,7,'#36728c');
  }
  c.restore();
}

export function waterLife(c,g) {
  const left=Math.max(2270,g.camera.x),right=Math.min(4155,g.camera.x+g.viewW);
  if(right<=left)return;
  const t=g.elapsed;
  for(let i=0;i<32;i++){
    const x=2280+(i*137+t*30)%1860;
    if(x<left||x>right)continue;
    const y=398+Math.sin(t*2+i)*9+i%4*12;
    const color=['#ffbd77','#b5fff6','#ff8f89'][i%3];
    oval(c,x,y,9,4,color);
    path(c,[[x-7,y],[x-15,y+5],[x-15,y-5]],color);
    oval(c,x+5,y-1,1,1,'#204966');
    oval(c,x+15,y-8-(t*15+i)%16,2,2,'#eaffff91');
  }
  const p=g.player;
  if(p.vehicle!=='kayak')return;
  const x=p.x+p.w/2;
  if(p.onGround && Math.abs(p.vx)>35){
    for(let j=0;j<16;j++){
      const u=(t*2+j/16)%1;
      oval(c,x-p.facing*(32+u*54),p.y+p.h+5+Math.sin(j*5)*5,6-5*u,2,'#ffffff99');
    }
  }
  if(x>2670&&x<3610){
    const sx=x-72+Math.sin(t*2)*12,sy=397+Math.sin(t*3)*8;
    glow(c,sx,sy,28,'#ffd76999');
    const points=[];
    for(let j=0;j<10;j++){
      const a=j*Math.PI/5+t*.5,r=j%2?5:14;
      points.push([sx+Math.cos(a)*r,sy+Math.sin(a)*r]);
    }
    path(c,points,'#ffda69');
  }
}

export function kiosk(c,x,y,time,waffle) {
  c.save();
  c.translate(x,y);
  box(c,6,-22,121,6,'#74403e',2);
  for(let i=0;i<9;i++){
    const u=16+i*12;
    box(c,u,-33,9,11,['#ee5955','#ffc242','#7dc664'][i%3],2);
    oval(c,u+4,-33,5,2,'#fff0ca');
    oval(c,u+4,-35,3,3,waffle?'#f55469':'#e6a75a');
    oval(c,u+4,-58+Math.sin(i+time)*2,2,3,'#fff7ad');
    if(!waffle)oval(c,u,-38-(i*13+time*12)%17,3,5,'#fff9e675');
  }
  for(const side of [-6,138]){
    box(c,side-9,-19,18,19,'#cc7152',4);
    for(let j=-2;j<=2;j++){
      oval(c,side+j*5,-22,4,11,'#35865e',j*.52);
      oval(c,side+j*5,-29+Math.sin(j)*4,4,4,j%2?'#ff86ab':'#ffdf84');
    }
  }
  c.restore();
}

export function moonCove(c,w,t) {
  const moon=w*.73;
  box(c,0,0,w,460,fade(c,0,246,'#111739','#685896'));
  for(let i=0;i<w/5;i++){
    const r=1+.55*Math.sin(t*2+i);
    oval(c,i*173%w,8+i*79%184,r,r,'#fff7dbcc');
  }
  glow(c,moon,108,104,'#fff7bb87');
  oval(c,moon,108,29,29,'#fff7d6');
  for(let i=0;i<6;i++)oval(c,moon+Math.sin(i*17)*17,108+Math.cos(i*3)*13,3+i%5,4,'#dfcdac47');
  for(const side of [-1,1]){
    c.save();
    c.translate(side<0?0:w,0);c.scale(-side,1);
    for(let i=0;i<2;i++){
      const end=w*(side<0?.55:.22)-i*55;
      c.beginPath();c.moveTo(0,242);
      for(let x=0;x<end;x+=5)c.lineTo(x,241-(1-x/end)*(78-i*24+15*Math.sin(x/53+i)+6*Math.cos(x/14)));
      c.lineTo(end,242);c.fillStyle=i?'#1e2952':'#393d73';c.fill();
    }
    for(let i=0;i<endLights(w,side);i++){
      const x=i*13,y=235-4*Math.cos(i*7);
      box(c,x,y,4,3,'#ffd796');
      glow(c,x,y,12,'#ffa85d70');
    }
    c.restore();
  }
  box(c,0,242,w,218,fade(c,242,218,'#376398','#091c42'));
  for(let i=0;i<w/3;i++)oval(c,(i*197)%w,245+i*61%214+Math.sin(i+t)*2,4+i%19,1,'#87daff45');
  reflection(c,moon,242,t,204,'#ffedc8bd');
  boat(c,w*.53,258,t,true);
  const edge=w*.3;
  box(c,0,317,edge,143,'#131d37');
  for(let i=0;i<4;i++){
    const x=edge+i*44,y=301+i*38;
    path(c,[[0,y],[x-39,y-9],[x+22,y],[x+43,y+54],[x+15,460],[0,460]],i%2?'#17203d':'#202b50');
    path(c,[[0,y],[x-39,y-9],[x+22,y],[x-22,y+12],[0,y+14]],'#52628a');
    path(c,[[x+22,y],[x+43,y+54],[x-22,y+12]],'#354370');
  }
  for(let j=0;j<26;j++){
    const x=(j*79)%(edge+75),y=321+(j*53)%126;
    const r=13+j%6*5;
    path(c,[[x-r,y],[x-r*.6,y-14],[x+r*.42,y-17],[x+r,y],[x+r*.6,y+25],[x-r,y+19]],j%2?'#172346':'#1c3055');
    path(c,[[x-r,y],[x-r*.6,y-14],[x+r*.42,y-17],[x+r,y],[x,y-5]],'#475e89');
    path(c,[[x+r,y],[x,y-5],[x+r*.6,y+25]],'#29406a');
  }
  for(let j=0;j<24;j++)oval(c,j*23%edge,305+Math.sin(j*9+t)*31,2,2,'#ffe68dad');
}

function endLights(w,side) {
  return Math.floor(w*(side<0?.44:.17)/13);
}
