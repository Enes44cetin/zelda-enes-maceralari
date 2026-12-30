import {finale} from './november_finale.js';
import {storyCard} from './story_card.js';
import {drawSpeechBubble, drawZeldaDmNotification, drawEnesMessageNotification, drawHazards, drawFloatingTexts} from './renderer.js';
import {box as b,oval as o,fade as f,glow,label as l,planter} from './may_art.js';
import {drawCharacterHead as head,getNpcPhoto,getStoryObjectImage} from '../assets.js';
import {drawCharacterSprite,drawGoldStarfishNecklace} from './player.js';
import {arm} from './wardrobe.js';
import {maple} from './october.js';
import {student,parkBench,portrait} from './october_front.js';
import {mud,herd,ramps,bumps,cones,visitors,trail,trailStart,trailEnd,roadEnd} from '../levels/level7.js';

const ink='#31273e',cream='#fff5db',skin='#ffdbb7',gold='#ffd66c';
function ln(c,color,w,...p){
  c.beginPath();c.lineWidth=w;c.strokeStyle=color;
  for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.stroke();
}
function ring(c,x,y,r,h,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.stroke();
}
function plaque(c,x,y,text,width,color=ink,fg=cream){
  b(c,x-width/2,y-16,width,34,color,14);l(c,text,x,y+1,17,fg,width-18);
}
function gift(c,x,y,size){
  const img=getStoryObjectImage('kalp_yastik');
  if(img)c.drawImage(img,x-size/2,y-size/2,size,size);
}
function salih(c,x,y,r){
  const img=getNpcPhoto('salih');
  if(img)c.drawImage(img,x-r,y-r,r*2,r*2);
}
function bag(c,x,y,s,flowers=false){
  c.save();c.translate(x,y);c.scale(s,s);
  ring(c,0,-32,12,15,flowers?cream:ink,3);
  b(c,-26,-37,52,43,flowers?'#46465e':'#653735',flowers?2:10);
  if(flowers){
    for(let i=-1;i<2;i++)for(let j=0;j<2;j++){
      for(let a=0;a<7;a++)o(c,i*16+Math.sin(a)*5,-26+j*20+Math.cos(a)*5,2,4,'white',-a);
      o(c,i*16,-26+j*20,2.6,2.6,gold);
    }
  }else{
    b(c,-23,-33,46,33,'#bc6245',8);b(c,-18,-17,36,18,'#f49858',5);
    b(c,-9,-25,18,6,cream,2);ln(c,ink,2,-14,-12,14,-12);
  }
  c.restore();
}
function wood(c,x,y,w,h){
  b(c,x,y,w,h,'#5d3340',4);b(c,x+2,y+1,w-4,h-5,f(c,y,h,'#ffcc84','#ae583b'),3);
  for(let i=9;i<w-14;i+=34)ln(c,'#8e453984',1,x+i,y+6,x+i+12,y+6);
}
function cup(c,x,y){
  b(c,x-10,y-24,20,24,'#f7dcb7',4);b(c,x-12,y-25,24,5,ink,2);b(c,x-10,y-16,20,10,'#bb5933');l(c,'♥',x,y-11,9,cream);
}
function lamp(c,x,y){
  ln(c,ink,3,x,0,x,y);glow(c,x,y+14,85,'#ffdc7f95');o(c,x,y+5,12,9,'#ffec96');b(c,x-25,y-11,50,16,'#28635f',6);b(c,x-26,y+3,52,4,'#ffcd7d',2);
}
function shelf(c,x,y){
  b(c,x,y,175,263,'#46525e');
  for(let j=0;j<6;j++){
    for(let i=0;i<15;i++){
      const h=20+(j*31+i*5)%17,u=x+7+i*11,v=y+j*42+38-h;
      b(c,u,v,10,h,['#c3454d','#c3975a','#5c8183','#f0f3ec','#278770','#93b3b4'][(i*5+j*7)%6],2);
      b(c,u+1,v+4,8,2,'#ffdd9977');
    }
    b(c,x,y+j*42+38,175,8,'#e8edf1');
  }
  for(const u of [x,x+170])b(c,u,y,7,263,'#eff4f5');
}
function library(c,left,right){
  b(c,left,0,right-left,460,f(c,0,460,'#cad8da','#fffefa'));
  for(let x=left;x<right;x+=400){
    if((x-left)%1200===400){
      for(let u=0;u<10;u++)b(c,x+10+u*39,61,35,225,'#e9eff0',4);
      o(c,x+55,175,33,33,ink);o(c,x+55,175,29,29,cream);
      for(let j=0;j<12;j++)o(c,x+55+24*Math.sin(j*Math.PI/6),175+24*Math.cos(j*Math.PI/6),2,2,ink);
      ln(c,ink,3,x+55,158,x+55,175,x+66,180);
      planter(c,x+329,273,1.24);
    }else{shelf(c,x+5,63);shelf(c,x+188,63)}
    b(c,x+94,81,193,201,'#395566',5);
    b(c,x+102,89,177,185,f(c,89,185,'#6788ad','#ffd6a2'));
    for(let j=0;j<6;j++)o(c,x+112+j*30,252,23,38,j%2?'#ba654d':'#ce8944');
    for(let u=0;u<4;u++)b(c,x+98+u*60,86,6,187,'#536872');
    b(c,x+99,143,182,6,'#536872');lamp(c,x+188,90);
    b(c,x+40,237,312,41,'#267864',12);
    for(const u of [78,265]){
      if((x-left)%800===400&&u===265){
        b(c,x+u-20,247,50,26,'#346575',8);
        o(c,x+u-19,253,20,17,ink);l(c,'Zzz',x+u,218,16,cream);
        continue;
      }
      const px=x+u;
      o(c,px,226,17,18,'#ecac80');o(c,px,217,20,14,ink);
      b(c,px-19,240,38,36,u===78?'#af6445':'#317078',9);
      b(c,px-30,246,52,29,ink,4);o(c,px-4,258,3,3,cream);
      cup(c,px+37,273);
    }
    b(c,x+17,273,350,14,'#fff',3);
    b(c,x+17,287,350,4,'#318774');
    b(c,x+17,52,350,6,'#ce4652');
    for(const u of [37,335])b(c,x+u,286,11,79,'#38434a');
  }
  b(c,left,365,right-left,95,f(c,365,95,'#596169','#343940'));
  for(let x=left;x<right;x+=69)ln(c,'#89949566',2,x,366,x-42,460);
}
// Geri plandaki pencereler yumuşak pastel tonda, oynanabilir yüzeyler ve boşluklar net ayrışır.
function readingHall(c,left,w,x){
  c.save();
  b(c,1250,0,2900,460,f(c,0,420,'#b6c5cd','#dfe8eb'));
  for(let i=0;i<7;i++){
    const u=1250+i*420;
    if(u+420<left||u>left+w)continue;
    b(c,u,0,12,405,'#839299');
    b(c,u+18,42,380,310,'#e8eff1',8);
    if(i===2||i===4){
      shelf(c,u+25,60);shelf(c,u+216,60);
      b(c,u+18,40,385,305,'#cfdce068');
    }else{
      b(c,u+47,64,325,240,'#4c5e69',7);
      b(c,u+56,73,307,220,f(c,73,220,'#81bddb','#fff1bf'),4);
      glow(c,u+135,185,118,'#fff3b588');
      for(let j=0;j<7;j++)o(c,u+83+j*42,252,27,33+j*9%36,j%2?'#be6452':'#cf8647');
      for(let j=1;j<4;j++)b(c,u+51+j*77,75,7,215,'#556875');
      b(c,u+50,146,319,8,'#556875');b(c,u+38,282,345,14,'#d2dce0',4);
      if(i%2===0)planter(c,u+310,282,1);
      if(i===1||i===5){
        b(c,u+129,238,64,50,'#356266',17);
        portrait(c,u+159,231,i,true,false);
        b(c,u+119,251,65,31,ink,5);o(c,u+152,265,4,4,cream);
        cup(c,u+214,281);
      }
    }
    b(c,u+18,39,380,7,i%3?'#208674':'#c3414c');
    lamp(c,u+207,95);
    ln(c,'#ffffff42',9,u+83,172,u+153,82);
  }
  b(c,1250,0,2900,360,'#bfd0d83d');
  b(c,1250,0,2900,20,'#2c3842');
  // Kütüphane çukurlarında net okunan koyu alt kat / merdiven boşluğu derinliği
  b(c,1250,340,2900,130,f(c,340,130,'#1e2736','#0d131d'));
  for(let gx=1280;gx<4100;gx+=48){
    if(gx<left-50||gx>left+w+50)continue;
    b(c,gx,388,28,3,'#4a5c7333');
  }
  // Girişte hareketli cam paneller.
  const open=Math.max(0,1-Math.abs(x-1260)/185);
  for(const d of [-1,1]){
    const u=1250+(d<0?-72:0)+d*open*66;
    b(c,u,152,72,220,'#b5edff45');b(c,u,152,5,220,'#283e4b');
    b(c,u+68,152,4,220,'#283e4b');b(c,u+4,264,66,7,'#ffeed1');
  }
  b(c,1154,128,197,30,'#fefefe',4);b(c,1154,156,197,5,'#cc394f');
  l(c,'DÜ KÜTÜPHANE',1252,142,16,ink);
  c.restore();
}
function campus(c,s,w,t,left){
  b(c,0,0,w,460,f(c,0,370,'#739ccb','#ffe3ae'));
  glow(c,188,101,132,'#ffeeb6');o(c,188,101,36,36,'#ffefbd');
  for(let i=0;i<13;i++)o(c,i*163-left*.38,301,214,119,'#719894');
  for(let i=0;i<13;i++){
    const x=i*163-left*.38;
    b(c,x,178+(i%2)*30,151,159,'#ae7160');b(c,x+5,191+(i%2)*30,141,159,'#f6d7af');
    for(let j=0;j<4;j++)for(let k=0;k<3;k++){
      const u=x+13+j*34,v=222+k*32;
      b(c,u,v,21,23,k===1?gold:'#63758a',2);
      ln(c,'#ffffff69',3,u+3,v+15,u+14,v+3);
      b(c,u-2,v+22,25,3,'#b98e77');
    }
  }
  c.save();c.translate(-left,0);
  b(c,0,340,1300,120,f(c,340,120,'#d59a5d','#804337'));
  for(let i=0;i<5;i++){
    maple(c,44+244*i,352,['red','orange','gold'][i%3],.83+i%3*.16);
    for(let j=0;j<14;j++)o(c,i*147+j*11,357+Math.sin(j*31)*6,6,2,j%2?'#fcac35':'#bc4734',j);
  }
  parkBench(c,310,368);
  student(c,855,370,t,true,1,0,true,false);
  for(const col of ['#ffd760','#da6232']){
    c.fillStyle=col;c.beginPath();
    for(let i=col==='#ffd760'?0:1;i<44;i+=2){
      const lx=(i*137+1500-t*74%1500)%1500,ly=(i*37+t*31)%357;
      c.moveTo(lx+5,ly);c.ellipse(lx,ly,5,2,i+t,0,Math.PI*2);
    }
    c.fill();
  }
  readingHall(c,left,w,s.x);
  for(const p of s.g.platforms){
    if(p.x+p.w<left||p.x>left+w)continue;
    if(p.style==='floor'){
      const street=p.x<1250;
      b(c,p.x-3,p.y-2,p.w+6,p.h+4,'#18202c',6);
      b(c,p.x,p.y,p.w,p.h,f(c,p.y,112,street?'#9e6c4e':'#4a5663','#232933'));
      if(p.x<1250&&p.x+p.w>1250){
        b(c,1250,p.y,p.x+p.w-1250,p.h,f(c,p.y,112,'#4a5663','#232933'));
      }
      for(let x=p.x+6;x<p.x+p.w-37;x+=44)b(c,x,p.y+22,38,14,'#fff4cd24',3);
      b(c,p.x,p.y+10,6,p.h-10,'#ffffff26');
      b(c,p.x+p.w-6,p.y+10,6,p.h-10,'#0b0f1766');
      if(street)wood(c,p.x,p.y,p.w,16);
      if(p.x+p.w>1250)b(c,Math.max(1250,p.x),p.y,p.x+p.w-Math.max(1250,p.x),16,'#2f3a44');
      b(c,p.x,p.y,p.w,5,'#ffdf96',2);
      b(c,p.x,p.y+16,p.w,4,'#12182288');
      continue;
    }
    if(p.spring){
      const h=(350-p.y-7*Math.sin(p.bounceOffset*10))/7;
      for(let i=0;i<7;i++){
        let x=p.x+Math.sin(i)*6,y=350-h*(i+1);
        b(c,x-1,y-1,p.w+2,h+2,'#211524',4);
        b(c,x,y,p.w,h,['#a32a42','#295865','#392e55'][i%3],3);b(c,x+7,y+2,p.w-10,h-4,cream,1);
      }
      l(c,'↑',p.x+p.w/2,p.y-11,24,gold);
    }else{
      // Zıplanabilir çalışma masaları: beyaz duvardan keskin ayrılan sıcak meşe ahşap + koyu kontur
      b(c,p.x+3,p.y+6,p.w,20,'#131c2944',6);
      if(p.y>250)for(const u of [8,p.w-18])b(c,p.x+u,p.y+2,10,((p.x===2770)?388:372)-p.y-2,'#492429');
      else for(const u of [9,p.w-10])ln(c,'#462230',6,p.x+u,p.y+6,p.x+u,p.y+46,p.x+u+(u===9?34:-34),p.y+8);
      b(c,p.x-2,p.y-2,p.w+4,24,'#241925',6);
      b(c,p.x,p.y,p.w,20,f(c,p.y,20,'#e2a15f','#995534'),4);
      b(c,p.x+2,p.y+1,p.w-4,5,'#ffe1a6',3);
      b(c,p.x+4,p.y+13,p.w-8,4,p.y>265?'#178a78':'#d24150',2);
      if(p.y>265){
        const u=p.x+p.w-30;
        ln(c,ink,3,u,p.y,u+6,p.y-36,u-12,p.y-46);
        glow(c,u-15,p.y-30,36,'#ffdf71a6');b(c,u-26,p.y-48,23,10,'#176356',5);
      }
    }
  }
  for(const cp of s.g.checkpoints){
    ln(c,ink,4,cp.x,cp.y,cp.x,cp.y-68);
    b(c,cp.x,cp.y-69,37,24,cp.activated?'#46a986':'#6480b7',4);
    l(c,'★',cp.x+18,cp.y-56,14,cream);
  }
  for(let i=0;i<3;i++){
    if(s.visited.has(i))continue;
    const {x,y}=s.sheet(i);c.save();c.translate(x,y);c.rotate(.34*Math.sin(t*4+i));
    b(c,-34,-21,68,42,i===2?'#ff8983':'#fffae8',3);ln(c,'#c69975',2,22,-20,22,-10,33,-10);
    l(c,['VİZE SLAYTI','148 SAYFA','İKTİSAT (3. KEZ)','PDF'][i%4],0,-8,9,ink,63);
    for(let j=0;j<3;j++)b(c,-24,j*5,47-j*3,2,'#917776');
    c.restore();
  }
  for(const x of [3820,4025])b(c,x,293,13,79,'#58333b');
  b(c,3790,280,265,19,'#364650',4);b(c,3790,280,265,9,'#ffffff',3);cup(c,3930,280);
  b(c,3902,199,68,32,cream,5);
  for(const x of [3920,3952]){
    ring(c,x,215,11,11,'#ba9b85',2);
    for(const d of [-1,1])o(c,x+d*4,215,2,2,ink);
  }
  drawHazards(c,s.hazards||[],t,left,w);
  s.g.player.draw(c,t,'#ffdc9b');
  drawFloatingTexts(c,s.g.floatingTexts||[]);
  if(s.g.bubble&&s.y>236)drawSpeechBubble(c,s.g.bubble,s.x,s.y-126,left,w);
  if(s.x<1230)for(let i=0;i<3;i++)o(c,s.x+26+i*6,s.y-63-i*4+Math.sin(t*4),6,4,'#ffffff61');
  c.restore();
}
function desk(c,s,w,t){
  const m=w/2;
  library(c,0,w);
  b(c,0,0,w,460,'#283e4525');
  for(const d of [-1,1])b(c,m+d*96-51,216,102,123,'#23585b',23);
  if(s.scene==='steam'||s.lines&&s.index>0){
    const run=s.scene==='desk'&&s.index===1?Math.max(0,1-s.timer/.85):0;
    drawCharacterSprite(c,{footX:m+93+run*run*m,footY:352-13*run,charId:'zelda',time:t,expression:'mutlu',squashX:1.85,squashY:1.85,isMoving:run>0,walkCycle:t*12,facing:-1});
  }
  else if(!s.lines){
    const k=s.phase,dir=k%2?-1:1;
    const x=m+dir*(188+(s.saved?s.timer*340:Math.max(0,1.65-s.timer)*136));
    c.save();c.translate(x,343);c.scale(2,2);
    if(k===2){
      b(c,-15,-53,30,37,'#273655',7);b(c,-16,-27,32,25,'#24263b',4);
      portrait(c,0,-64,t,true,false);
      for(const d of [-1,1]){
        ring(c,5*d,-63,4,4,ink,1);
        arm(c,d*13,-44,d*16,-27,'#273655',ink,skin);
      }
      ln(c,gold,1,-7,-49,0,-37,7,-49);b(c,-6,-38,12,8,cream,1);b(c,-4,-36,8,2,'#437db1');
    }else student(c,0,0,t,k%2===0,-dir,3*Math.sin(10*t),false,s.saved);c.restore();
    if(!s.saved&&s.timer>.35)drawSpeechBubble(c,{text:visitors[k],duration:5,timer:5-s.timer},x,k===2?174:191,0,w);
  }
  c.save();c.translate(m-84,370);c.scale(1.97,1.97);
  drawCharacterSprite(c,{footX:0,footY:0,charId:'enes',time:t,expression:s.saved?'mutlu':'normal'});c.restore();
  for(const d of [-1,1])b(c,m+205*d,306,19,130,'#313b42',5);
  b(c,m-220,327,440,62,'#37454e',7);
  b(c,m-238,297,476,50,f(c,297,50,'#ffffff','#b9c8ce'),5);
  b(c,m-238,316,476,5,'#187762');cup(c,m-169,297);
  for(let j=0;j<3;j++)o(c,m-168+Math.sin(j+t*3)*4,266-(t*12+j*7)%24,4,6,'#fff5e467');
  b(c,m-55,282,110,17,cream,5);
  for(const x of [-25,25])for(const u of [-4,4])o(c,m+x+u,290,2,2,ink);
  // Çantayı tutup boş sandalyeye bırak.
  const lift=s.saved?Math.sin(Math.min(1,s.timer/.89)*Math.PI):0;
  const clear=s.scene==='steam'||s.lines&&s.index>0;
  const bx=clear?m+62+118*Math.min(1,s.timer*2+(s.index===1?0:1)):m+62-29*lift;
  const by=284-13*lift;
  bag(c,bx,by,1.45);
  if(lift){
    const hand=m-48+(bx-m+34)*lift;
    ln(c,ink,20,m-57,239,m-44,271-14*lift,hand,288-lift*46);
    o(c,hand,288-lift*46,9,9,skin);
  }
  for(let i=0;i<2;i++)b(c,m-231,319+i*17,462,2,'#713f3144');
  b(c,m-106,299,91,27,cream,4);
  for(let j=0;j<4;j++)b(c,m-99,303+j*6,54-j*4,2,'#ac856e');
  b(c,m-33,302,9,21,gold,2);
  if(!s.lines&&s.scene==='desk'){
    plaque(c,m,86,'Yeri koru  •  '+(s.phase+1)+' / 3',207);
    b(c,m-110,111,220,7,ink,4);b(c,m-110,111,220*(s.saved?1:Math.min(1,s.timer/4.3)),7,s.timer>1.25?'#76e3ad':gold,4);
  }
}

function buffalo(c,x,y,t,k=1){
  c.save();c.translate(x,y);c.scale(k,k);
  o(c,0,1,53,8,'#34173355');
  ln(c,ink,3,38,-41,54+Math.sin(t*3)*4,-24,51,-10);
  for(const i of [-27,-17,19,32])ln(c,i%2?'#302836':'#433e45',10,i,-27,i+Math.sin(i+t)*2,-4);
  o(c,0,-36,46,26,f(c,-63,52,'#63535a','#302938'));o(c,-14,-54,23,17,'#504653');o(c,-15,-65,12,2,'#968486');
  c.translate(-33,-39+Math.sin(t*1.8)*3);
  for(const d of [-1,1]){
    c.beginPath();c.moveTo(12*d,-13);c.quadraticCurveTo(42*d,-11,36*d,-35);
    c.quadraticCurveTo(33*d,-19,12*d,-23);c.fillStyle='#efd6ad';c.fill();
    o(c,d*23,-7,9,4,'#352738',d*.3);
  }
  o(c,0,0,21,24,'#423640');o(c,0,15+Math.sin(t*5)*1.5,16,9,'#796465');
  for(const d of [-1,1]){o(c,6*d,13,3,2,ink);o(c,9*d,-3,3,3,cream);o(c,9*d,-2,2,2,ink)}
  c.restore();
}
function scooter(c,x,y,t,white,passenger,dirty,spin,pitch=0,compression=0){
  const paint=white?'#fffefd':'#c1b7a2';
  c.save();c.translate(x,y);c.rotate(pitch);c.scale(1.14,1.14);o(c,0,1,86,7,'#3b283866');
  for(const u of [-44,49]){
    o(c,u,-15,17,17,'#242235');o(c,u,-15,11,11,'#899398');
    for(let i=0;i<5;i++)ln(c,cream,2,u,-15,u+9*Math.cos(i*1.26+spin),-15+9*Math.sin(i*1.26+spin));
    o(c,u,-15,5,5,ink);
  }
  c.translate(0,Math.sin(spin)*1.25+compression*4);
  if(passenger){
    c.save();c.translate(-28,-42);c.rotate(.05*Math.sin(spin*.43)-pitch*.5);c.translate(28,42);
    b(c,-44,-75,33,39,white?'#214463':ink,9);
    if(white)salih(c,-33,-96,26);else head(c,'enes','mutlu',-34,-97,27);
    arm(c,-37,-67,-4,-56,white?'#295675':'#363449',ink,skin);
    ln(c,'#b9c1cf',1.7,-41,-70,-32,-72,-26,-66);
    ln(c,ink,10,-27,-40,-9,-21);
    ln(c,'#efede3',6,-11,-20,-2,-20);c.restore();
  }
  b(c,-9,-78,32,38,white?'#a3443b':'#285f66',9);
  ln(c,ink,11,7,-43,23,-37,16,-20);
  o(c,8,-92,22,23,ink);o(c,8,-96,20,18,'#465069');
  b(c,6,-99,25,16,'#9cd1da',6);ln(c,'#f9faff',2,19,-96,12,-87);
  ln(c,'#6b8092',2,-7,-104,1,-109,11,-110);
  b(c,3,-102,27,4,'#212333',2);o(c,-3,-92,4,4,'#1d2233');
  ln(c,cream,1.5,-5,-72,5,-65,13,-73);
  ln(c,ink,5,48,-16,47,-67,32,-67);ln(c,ink,2,45,-67,51,-80);o(c,51,-80,6,4,ink);
  ln(c,white?'#bd5045':'#35757c',9,7,-69,24,-59,39,-67);
  ln(c,ink,2,35,-68,30,-82);o(c,29,-82,6,4,ink);o(c,28,-83,4,2,'#b9dcf3');
  o(c,39,-67,4,4,skin);b(c,34,-70,12,3,ink,2);
  b(c,-63,-44,66,21,paint,10);
  b(c,-58,-31,40,6,white?'#859fc0':'#997c64',3);
  ln(c,'#fff9e3',2,-53,-29,-34,-29);b(c,-61,-50,74,10,ink,6);
  ln(c,paint,10,-9,-32,0,-18,30,-18,44,-34,48,-58);
  ln(c,'#656475',4,0,-14,30,-14,44,-28);
  b(c,-59,-46,57,4,'#5e5563',2);b(c,-62,-23,31,7,'#515063',3);
  b(c,-63,-22,16,3,'#c9d8dd',2);
  ln(c,'#aaa6a2',2,47,-49,44,-39,36,-28);
  ln(c,'#fff',2,-54,-40,-23,-40,-12,-37);
  c.beginPath();c.arc(49,-15,20,Math.PI+.25,Math.PI*1.93);c.strokeStyle=paint;c.lineWidth=5;c.stroke();
  b(c,40,-68,19,14,paint,5);glow(c,60,-61,34,'#fff1a678');o(c,58,-61,white?4:7,6,'#fffbac');o(c,57,-63,3,2,'#fff');
  b(c,-65,-40,9,7,'#ff4e41',2);b(c,-56,-38,34,3,'#ffffffa8',2);
  if(dirty&&passenger)for(let i=0;i<15;i++)o(c,-42+i*13%28,-54-i*5%12,2+i%3,2,'#8b5133');
  if(dirty)for(let i=0;i<26;i++)o(c,-56+i*15%51,-30-(i*37%12)-(passenger&&i%4===0?24:0),i%4+1,2.6,'#884528');
  c.restore();
}
function lake(c,s,w,t,left){
  const turn=s.scene==='turn',m=w/2;
  b(c,0,0,w,460,f(c,0,260,'#759da9','#fff0be'));
  const sunlight=c.createRadialGradient(w*.71,135,25,w*.71,135,145);
  sunlight.addColorStop(0,'#ffeb9aa8');sunlight.addColorStop(1,'#ffeb9a00');
  b(c,w*.71-145,0,290,280,sunlight);o(c,w*.71,135,32,32,'#fff3c8');
  for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(0,290);
    for(let u=0;u<w+16;u+=13){
      const a=u+left*(.052+j*.036);
      c.lineTo(u,159+j*32+23*Math.sin(a*.013)+9*Math.sin(a*.039)+3*Math.cos(a*.11));
    }
    c.lineTo(w,290);c.fillStyle=j?'#65908b':'#719196';c.fill();
  }
  for(let i=-3;i<17;i++){
    const x=i*158-left*.1;
    o(c,x,265,202,63+19*Math.sin(i),'#7a9693');
    o(c,x,288,159,62+Math.sin(i*5)*12,'#506e67');
  }
  b(c,0,164,w,123,f(c,164,123,'#fffded00','#ede7d0'));
  b(c,0,262,w,95,f(c,262,95,'#89b8b8','#508188'));
  for(let j=0;j<15;j++)o(c,w*.71+14*Math.sin(j+t),265+j*4,40-j*2+7*Math.sin(j*3+t),1.5,'#ffeb9a94');
  for(let i=0;i<5;i++){
    const u=(i*227+t*15+w)%w,v=85+28*Math.sin(i*17),flap=4*Math.cos(t*3+i);
    ln(c,'#385366aa',2,u-8,v-flap,u,v+2,u+8,v-flap);
  }
  c.fillStyle='#fffbe477';c.beginPath();
  for(let i=0;i<60;i++){
    const sx=(i*213+9*t)%w,sy=267+i*17%57;
    c.moveTo(sx+14,sy);c.ellipse(sx,sy,14,1,0,0,Math.PI*2);
  }
  c.fill();
  for(let i=0;i<4;i++){
    const x=(i*782-left*.45+6500)%3128-300;
    for(let j=0;j<6;j++)maple(c,x+118+j*44,284,j%2?'red':'orange',.24+j%3*.055);
    maple(c,x,301,'gold',.48);
    if(i%2)buffalo(c,x+69,322,t,.53);
    else{
      b(c,x+33,249,109,52,'#edbc82');ln(c,'#8d3e3e',13,x+24,249,x+84,218,x+146,249);
      for(let j=0;j<3;j++)b(c,x+43+j*34,261,19,26,'#845347');
    }
  }
  for(let i=0;i<6;i++){
    const x=(i*314+t*9+850-left*.08)%1884-300;
    o(c,x,244+Math.sin(i)*13,244,12,'#f8fff32b');
  }
  if(!s.riding&&!turn){
    b(c,0,287,w,55,f(c,287,55,'#b58d67','#825643'));
    b(c,0,310,w,9,'#765740');
    for(let j=0;j<17;j++)b(c,65*j-left%65,291,26,2,'#ffdaa1');
  }
  c.strokeStyle='#7c7437';c.lineWidth=3;c.beginPath();
  for(let i=0;i<76;i++){
    const x=(i*97-left*.75+4400)%1661-100,h=13+i*9%54;
    c.moveTo(x,351);c.lineTo(x+6,351-h);
  }
  c.stroke();
  c.fillStyle='#8a5234';c.beginPath();
  for(let i=0;i<76;i++){
    const x=(i*97-left*.75+4400)%1661-100,h=13+i*9%54;
    c.moveTo(x+9,350-h);c.ellipse(x+6,350-h,3,9,.17,0,Math.PI*2);
  }
  c.fill();
  if(!s.riding&&!turn)b(c,0,314,w,22,'#624439');
  b(c,0,335,w,125,f(c,335,125,'#c68b51','#733c31'));
  for(const parity of [0,1]){
    c.fillStyle=parity?'#f9cd7744':'#5e322c77';c.beginPath();
    for(let i=parity;i<120;i+=2){
      const px=(i*337-left+6000)%1630-70,py=342+i*29%115,rw=4+i%9;
      c.moveTo(px+rw,py);c.ellipse(px,py,rw,2,-.1,0,Math.PI*2);
    }
    c.fill();
  }
  c.save();c.translate(-left,0);
  for(let u=Math.floor(left/150)*150;u<left+w+150;u+=150){
    for(let j=0;j<3;j++)ln(c,'#43293240',2,u,382+j*9,u+50,384+j*9,u+150,382+j*9);
    if(u%450===0){
      ln(c,'#694646',6,u,337,u,213);ln(c,'#65434b',5,u-17,223,u+17,223);
      c.beginPath();c.moveTo(u,216);c.quadraticCurveTo(u+225,290,u+450,216);c.strokeStyle='#443849';c.lineWidth=1.6;c.stroke();
    }
  }
  for(const x of mud){
    o(c,x+92,366,107,20,'#603429');o(c,x+91,362,97,14,'#96573a');
    for(let j=0;j<6;j++)o(c,x+22+j*28,361+Math.sin(j+t)*5,12,1.4,'#f9c886');
  }
  for(const x of ramps){
    o(c,x+5,366,51,19,'#995536');o(c,x+5,362,50,15,'#e4ac63');
    l(c,'↗',x+5,358,24,cream);
  }
  if(!turn)for(const x of herd)buffalo(c,x,364,t);
  if(!turn&&left+w>trailStart-80&&left<trailEnd+150){
    // Koyu ıslak balçık bataklığı: yürünen gri taşlar ve iskelelerle keskin kontrast
    b(c,trailStart-90,346,trailEnd-trailStart+170,120,f(c,346,120,'#3f211b','#1a0d0b'));
    b(c,trailStart-90,346,trailEnd-trailStart+170,8,'#24110f');
    for(let x=trailStart;x<trailEnd;x+=46){
      const bub=Math.sin(t*3+x*.05);
      o(c,x,394+11*Math.sin(x),14,2.4,'#8f573d88');
      if(bub>0.35)o(c,x+18,412+6*Math.cos(x),4+bub*3,2+bub,'#b87c5a66');
    }
    for(const p of trail){
      if(p.x>left+w||p.x+p.w<left)continue;
      const x=Math.max(p.x,trailStart-90),end=Math.min(trailEnd+80,p.x+p.w);
      if(p.planks){
        b(c,x+3,p.y+10,end-x,18,'#0e070677',5);
        for(let u=x+12;u<end;u+=65){
          b(c,u,p.y+5,13,110,'#3d1f23');b(c,u,p.y+16,4,89,'#a86742');
        }
        for(let u=x+11;u<end-64;u+=65)ln(c,'#5c3125',6,u,p.y+53,u+65,p.y+8);
        for(const u of [x+8,end-9])b(c,u-4,p.y-32,8,39,'#593129',3);
        ln(c,'#c79a6b',3,x+8,p.y-27,(x+end)/2,p.y-12,end-9,p.y-27);
        b(c,x-2,p.y-2,end-x+4,24,'#241114',6);
        wood(c,x,p.y,end-x,20);
        b(c,x+2,p.y+1,end-x-4,4,'#ffe5aa',2);
        for(let u=x+9;u<end;u+=24){b(c,u,p.y,2,14,'#6d3931');o(c,u+5,p.y+4,1.8,1.8,cream)}
      }else{
        // Kuru nehir taşı blokları: çamurdan hemen ayrılan koyu konturlu gri-taş + yosun üst şerit
        b(c,x-3,p.y-2,end-x+6,130,'#171d29',10);
        b(c,x,p.y,end-x,126,f(c,p.y,115,'#717d8e','#333b4a'),8);
        b(c,x,p.y+10,6,110,'#b8c7db33');
        b(c,end-6,p.y+10,6,110,'#0e131c70');
        b(c,x,p.y,end-x,10,'#d9e3da',4);
        b(c,x,p.y+9,end-x,5,'#19213088');
        for(let u=x+16;u<end-28;u+=58){
          o(c,u,p.y+4,14,4.5,'#7ea349');ln(c,'#242b38',2,u,p.y+35,u+8,p.y+45,u+5,p.y+57);
        }
        for(let u=x+6;u<end-31;u+=39)b(c,u,p.y+18,32,15,'#9aa8bd38',5);
      }
    }
    for(let u of [2220,3030,3700,4110]){
      for(let j=-3;j<=3;j++)o(c,u+j*6,342,4,23,'#89963b',j*.29);
    }
  }
  wood(c,354,217,10,135);plaque(c,360,218,s.x>452?'← EFTENİ GÖLÜ':'EFTENİ GÖLÜ →',180,'#8b4531');
  o(c,roadEnd+340,367,267,36,'#653526');
  for(let i=0;i<5;i++)buffalo(c,roadEnd+130+i*66,347+i%2*28,t+i);
  if(!turn){
    if(s.riding){
      for(const bike of [s.other,s]){
        const rear=bike===s.other;
        const y=bike.y-(rear?25:0);
        scooter(c,bike.x,y,t,rear,true,bike.dirty,bike.cycle,
          bike.land?0:bike.vy*.00032,Math.sin(bike.suspension*Math.PI));
        if(bike.wet&&Math.abs(bike.vx)>8)for(let j=0;j<13;j++){
          const k=(t*2+j*.16)%1;
          o(c,bike.x-52-82*k,y-18-127*k*(1-k)+k*21,4-k,2+j%3,'#8d4b30',k);
        }
      }
    }else{
      const progress=(s.x-trailStart)/(trailEnd-trailStart);
      const lead=trailStart+120+progress*(trailEnd-trailStart+30);
      for(let i=0;i<2;i++){
        c.save();c.translate(lead+i*133,289-i*9);c.scale(.67,.67);
        scooter(c,0,0,t,i===0,false,true,lead/14);c.restore();
      }
      const a=s.salihPos||{x:s.x-72,y:s.y,cycle:0,land:true,dir:1,moving:false};
      c.save();c.translate(a.x,a.y);
      const size=.92*(s.g.player.displayScale||1);
      c.scale(size*(a.dir||1),size);
      const stride=a.land?(a.moving?Math.sin(a.cycle)*10:0):9;
      o(c,0,0,25,4,'#30283745');
      for(const d of [-1,1]){
        const u=d*(9+stride),v=a.land?-5:-10+d*5;
        ln(c,'#233350',12,d*7,-35,u,v);
        ln(c,'#516889',2,d*7,-34,u,v);
        ln(c,ink,10,u-2,v,u+8,v);ln(c,cream,4,u-4,v+3,u+11,v+3);
        arm(c,14*d,-52,d*(21-stride*.5),-29,'#214463',ink,skin);
      }
      b(c,-17,-65,34,37,f(c,-65,37,'#345e89','#152e51'),8);
      ln(c,'#7097a8',2,-15,-39,-11,-46,11,-46,15,-39);
      for(const d of [-1,1])ln(c,cream,2,d*7,-61,d*5,-50);
      salih(c,0,-87,36);
      for(let j=0;j<15;j++)o(c,j*7%27-13,-29-j*13%16,2+j%2,2,'#875237');
      c.restore();
      drawHazards(c,s.hazards||[],t,left,w);
      s.g.player.draw(c,t,'#ffe6b9');
      for(let j=0;j<19;j++)o(c,s.x+j*7%31-15,s.y-9-j*11%46,3+j%3,2.5,'#91512e');
    }
    drawFloatingTexts(c,s.g.floatingTexts||[]);
  }
  c.restore();
  if(turn){
    for(const rear of [true,false]){
      const time=s.phase?Math.max(0,s.timer-(rear ? .2 : 0)):0;
      const angle=Math.PI*Math.min(1,time/.86);
      c.save();
      c.translate(m-90-(rear?131:0)+63*Math.sin(angle)-Math.max(0,time-.86)*490,
        (rear?339:367)-10*(1-Math.cos(angle)));
      c.scale((angle>Math.PI/2?-1:1)*(.48+.52*Math.abs(Math.cos(angle))),1);
      scooter(c,0,0,t,rear,true,true,time*12,-.08*Math.sin(angle));c.restore();
    }
    plaque(c,m,129,'Çıkmaz çamur! 🐃',218);
  }
}
// Pistte omuz merkezinden çizilen iki farklı kıyafet ve eklemli patenler.
function winter(c,x,y,z,t,scale,step=0,tilt=0,hold=false,fall=0,sit=false,brake=0,lean=0){
  c.save();c.translate(x,y);c.scale(scale,scale);
  const coat=z?'#242136':'#40699b',jean=z?'#343344':'#557ea2';
  if(sit)b(c,-14,19,28,20,jean,4);
  // Ağırlık aktarılırken taşıyıcı paten buzda kalır.
  const bend=sit?0:3*Math.abs(step)+4*brake+21*fall;
  const sway=step*(z?4:5)*(1-fall);
  if(!sit)for(const d of [-1,1]){
    const push=Math.max(0,d*step)*(1-fall),lift=push*push;
    const u=d*(8+6*brake)+4*lean+(d<0?-13:8)*push+fall*(16+d*6);
    const v=44-lift*7*(1-fall);
    const kneeX=(d*6+sway+u)*.5+4+bend*.25;
    const kneeY=(20+bend+v)*.5-8*fall;
    ln(c,jean,9,d*6+sway,20+bend,kneeX,kneeY,u,v-3);
    ln(c,'#ffffff38',1.3,d*6+sway-2,23+bend,kneeX-2,kneeY,u-2,v-3);
    o(c,kneeX,kneeY,5,4,'#172236');
    c.save();c.translate(u,v);c.rotate(.35*lift-.45*fall+d*brake*.21);
    b(c,-6,-8,11,12,z?'#213ba1':'#202438',3);
    b(c,-6,-2,17,7,z?'#3459ce':'#28375a',3);
    ln(c,'#526883',1.5,-4,5,-4,8,7,8,7,5);
    ln(c,'#445d80',1.6,-8,8,10,8,13,5);
    ln(c,'#fff',.8,-7,7,10,7);
    for(let i=0;i<3;i++)ln(c,cream,1,-2,-5+2*i,3+i,-5+2*i);
    c.restore();
  }
  c.translate(sway,20+bend);c.rotate(tilt);c.translate(0,-20);
  b(c,-14,0,28,25,f(c,0,25,z?'#444055':'#648ec3',coat),5);
  if(!z){
    b(c,-10,0,20,24,cream,4);
    for(const d of [-1,1]){
      b(c,d<0?-14:7,1,7,24,coat,3);
      o(c,d*8,1,10,5,'#fffaed',d*.4);
    }
    l(c,'TOKYO',0,12,3.5,ink);
  }else{
    for(let j=0;j<3;j++)o(c,0,13+4*j,.7,.7,'#a49aad');
    drawGoldStarfishNecklace(c,0,1,t,.94,step*.12);
  }
  for(const d of [-1,1]){
    const reach=hold&&d===(z?-1:1);
    const u=reach?d*30:d*(sit?12:21+step*5)-lean*4*d;
    const v=reach?(z?12:17):sit?20:10+step*8*d+fall*17+tilt*28*d;
    arm(c,d*12,5,u,v,coat,ink,skin);
    if(!sit)o(c,(d*12+u)*.5,(5+v)*.5+2,4,5,ink);
  }
  head(c,z?'zelda':'enes',fall?'saskin':'mutlu',0,-20+.6*Math.sin(t*2),23,1,{showDecor:false});
  c.restore();
}
function rink(c,s,w,t,left){
  const m=w/2;
  b(c,0,0,w,460,f(c,0,320,'#22263b','#9fcae6'));
  for(let i=-1;i<w/200+2;i++){
    const x=i*204-left*.5%204;
    b(c,x,90,200,197,f(c,90,190,'#6696be','#f4fbf2'));
    for(let j=0;j<4;j++)b(c,x+50*j,108,3,174,'#ecffff80');
    b(c,x,0,20,293,'#9fcad1');b(c,x,0,6,293,'#6f929f');
    ln(c,ink,7,x,20,x+98,85,x+204,20);ln(c,ink,6,x,83,x+204,83);
    ln(c,ink,3,x+104,45,x+104,108);
    glow(c,x+104,112,78,i%2?'#ffe1ff88':'#a2fbffad');
    ring(c,x+104,111,38,10,'#fffdec',5);
  }
  b(c,0,202,w,97,'#dffeff4a');b(c,0,249,w,47,'#faf8eb');b(c,0,245,w,6,'#264786');b(c,0,286,w,9,'#254d96');
  for(let i=0;i<9;i++){
    const u=i*188-left*.5%188;
    ln(c,'#aecad3',2,u,203,u,286);
    ln(c,'#ffffff60',6,u+8,241,u+45,205);
    ln(c,'#ffffff48',2,u+18,241,u+55,205);
    for(const d of [-1,1])ln(c,'#4277b5',4,u+91+d*53,259,u+91+d*40,272,u+91+d*53,281);
    for(const d of [-1,1])ln(c,'#335e9a',3,u+84+d*6,265,u+90+d*6,271,u+84+d*6,277);
  }
  {
    const u=473-left*.5;
    if(u>-130&&u<w+130){
    b(c,u-119,134,238,40,'#225087',9);b(c,u-116,137,232,34,'#122e5a',8);
    l(c,'❄   PENGUEN BUZ PİSTİ',u,154,16,'#c6fcff');
    }
  }
  b(c,0,295,w,165,f(c,295,165,'#95cddf','#f4feff'));
  c.lineWidth=1;
  for(const col of ['#ffffff86','#4a92b636']){
    c.strokeStyle=col;c.beginPath();
    for(let i=0;i<119;i++){
      if((i%3!==0)!==(col==='#ffffff86'))continue;
      const x=(i*113-left+5100)%1553-90,y=300+i*41%158;
      c.moveTo(x,y);c.lineTo(x+54,y+i%12-6);
    }
    c.stroke();
  }
  const extras=s.scene==='ice'?s.skaters:[];
  for(let i=0;i<4+extras.length;i++){
    const guest=extras[i-4];
    const x=guest?guest.x-left:(i*310+t*40)%1450-85;
    if(x<-50||x>w+50)continue;
    c.save();c.translate(x,guest?guest.y:309);
    const scale=guest?1.16:.71;
    c.scale(scale,scale);
    const coat=['#a0476a','#296e89','#74528d','#245869'][i%4];
    for(const d of [-1,1]){
      const u=d*(10+6*Math.sin(4*t+i));
      ln(c,ink,7,4*d,-23,u,-5,u+7,-5);ln(c,'#e5f8ff',2,u-3,0,u+11,0);
      arm(c,d*8,-40,d*22,-34+d*5*Math.sin(t*4),coat,ink,skin);
    }
    b(c,-12,-46,24,26,coat,6);portrait(c,0,-56,t,i%2,false);
    c.restore();
  }
  const pair=s.scene==='pair',intro=s.scene==='rink';
  if(!pair&&!intro){
    c.save();c.translate(-left,0);
    for(const x of cones){
      for(let j=0;j<6;j++)b(c,x-4-2*j,333+j*5,8+j*4,6,j===2||j===4?cream:'#ff613b',2);
      b(c,x-19,362,38,5,'#cd482d',2);
    }
    for(const x of bumps){
      o(c,x+18,367,55,21,'#183a6855');
      o(c,x+18,362,53,19,'#1d4f8a');
      o(c,x+18,358,49,16,f(c,342,32,'#e8fcff','#5dc6f2'));
      ring(c,x+18,358,49,16,'#18427a',3);
      for(const v of [347,356])ln(c,'#153d73',4.2,x+5,v+6,x+18,v-1,x+31,v+6);
    }
    drawFloatingTexts(c,s.g.floatingTexts||[]);
    c.restore();
  }
  const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
  const merge=pair?ease(s.age/1.9):0;
  const zoom=pair?ease((s.age-1.6)/2.5):0;
  const span=67+10*zoom;
  const base=pair?s.pairStart.offset:s.x-left;
  const x=pair?base+(m-span-base)*merge:intro?m-112:s.x-left;
  const z=pair?x+s.pairStart.gap*(1-merge)+2*span*merge:intro?m+112:s.zx-left;
  const rideScale=1.29*(s.g.player.displayScale||1);
  const k=pair?rideScale+(2.36-rideScale)*merge+.36*zoom:intro?2.48:rideScale;
  const pace=pair?1-ease((s.age-4)/2):0;
  const step=pair?Math.sin(s.age*4)*pace:intro?0:Math.sin(s.skateCycle)*Math.min(1,Math.abs(s.vx)/160);
  const zstep=pair?step:intro?0:Math.sin(s.zCycle)*Math.min(1,Math.abs(s.zv)/160);
  const drop=s.fall?ease((1.35-s.fall)/.31)*ease(s.fall/.43):0;
  const lean=pair?0:intro?0:s.vx/285;
  const hold=pair&&merge>.96;
  if(!pair&&!intro)for(const p of s.traces){
    const u=p.x-left;
    ln(c,'#fcffffae',1.5,u-11,p.y,u+6,p.y+.6);
  }
  for(const u of [x,z]){
    o(c,u,367,36*k,4*k,'#6f9ebe70');
    for(let j=0;j<4;j++)o(c,u-12,377+j*9,(28-j*4)*k,5,'#365a8c26');
    if(pair)ln(c,'#fff',2,u-12,370,u-85,374,u-160,369);
  }
  winter(c,z,365-52*k*.91,true,t,k*.91,zstep,hold?0:.09*zstep,hold);
  const tilt=(s.balance || s.pendingFall) ? .3*Math.sin(t*19):drop?-.42*drop:.13*lean+.115*step;
  winter(c,x,(pair||intro?365:s.y)-52*k,false,t,k,step,hold?0:tilt,hold,drop,false,s.brake||0,lean);
  if(hold){
    ln(c,skin,11,x+30*k,365-35*k,z-30*k*.91,365-40*k*.91);
  }
  if(intro||s.x<360&&!pair){
    const u=intro?x+27:306-left;
    for(const j of [0,16])ln(c,'#e5efee',7,u+j,362,u+j,308,u+55+j,308,u+55+j,362);
    ln(c,'#a5bccd',4,u,310,u+17,310);
  }
  if(intro){
    const px=Math.min(w-78,m+296);
    wood(c,px-64,278,128,13);
    gift(c,px,229,82);
    bag(c,px,272,1.36,true);
  }
  if(hold)for(let j=0;j<6;j++){
    const v=(s.age*.48+j*.31)%1;
    l(c,'✦',m+Math.cos(j*4)*124,359-v*133,12*Math.sin(v*Math.PI),'#ffcd56');
  }
  if(pair)plaque(c,m,67,s.age<2.8?'ver elini hadi ❤️':'1 Aralık   •   Penguen Buz Pisti',315);
}

function caption(c,s,w,t){
  const [who,text]=s.lines[s.index];
  if(['morning','found','lake'].includes(s.key)){
    const draw=who==='Zelda'?drawZeldaDmNotification:drawEnesMessageNotification;
    const scale=s.key==='morning'?1.24:1;
    c.save();
    c.translate(0,s.key==='morning'?-10:0);
    c.scale(scale,scale);
    draw(c,{text,sender:who+' • WhatsApp',expression:'mutlu',duration:60,timer:59.8},w/scale,t);
    c.restore();
    plaque(c,w/2,399,'Devam  →',132);
    return;
  }
  storyCard(c,w,460,{speaker:who==='Zelda'?'zelda':'enes',text},s.index,s.lines.length);
}
export function drawNovember(c,s,w,t){
  c.save();c.lineCap=c.lineJoin='round';
  const a=s.scene,m=w/2;
  let left=Math.max(0,s.x-w*.36);
  if(a==='road'||a==='ice')left=Math.round(s.g.camera.x);
  if(a==='road'&&!s.returning&&s.riding)left-=Math.max(0,235-s.x);
  if(a==='campus'){left=Math.round(s.g.camera.x);campus(c,s,w,t,left)}
  if(a==='desk'||a==='steam'){
    desk(c,s,w,t);
    if(a==='steam'){
      for(let i=0;i<8;i++){
        const y=275-s.age*104+i*16;
        glow(c,m-162+Math.sin(i*.8+s.age)*s.age*65,y,38+74*s.age,'#fffcdf95');
      }
      b(c,0,0,w,460,'rgba(245,238,213,'+Math.min(1,s.age/3)+')');
    }
  }
  if(a==='road'||a==='turn'){
    if(a==='turn')left=roadEnd+40-m;
    lake(c,s,w,t,left);
  }
  if(['ice','rink','pair'].includes(a))rink(c,s,w,t,a==='pair'?s.pairStart.left+Math.min(4,s.age)*205+205*Math.max(0,s.age-4)*(1-Math.max(0,s.age-4)/4):left);
  if(['cafe','hug','photo','dawn','morning','finish'].includes(a))finale(c,s,w,t);
  if(a==='road'&&s.age<1.25){
    c.save();c.globalAlpha=1-s.age/1.25;b(c,0,0,w,460,'#f5eed5');c.restore();
  }
  for(const p of s.stars)if(!p.got&&!(a==='ice'&&Math.abs(p.x-s.zx)<57)&&p.x-left>-20&&p.x-left<w+20){
    const x=p.x-left,y=p.y+4*Math.sin(p.x+t*3);
    glow(c,x,y,23,'#ffbd1ee0');l(c,a==='ice'?'❄':'✦',x,y,26,'#fffbea');
  }
  for(const p of s.effects)if(p.y<385)o(c,p.x-left,p.y,3,3,p.color);
  if(['steam','rink','hug'].includes(a)){
    const idx={steam:0,rink:1,hug:2}[a],memory=s.g.collectibles[idx];
    if(memory.collected&&s.age<3.25){
      const img=getStoryObjectImage(memory.assetKey),y=a==='rink'?94:385;
      const x=m;
      b(c,x-158,y-28,316,56,'#fff8efef',23);
      if(img)c.drawImage(img,x-150,y-23,46,46);
      l(c,'★  Anı Defteri',x+14,y-10,14,'#b14b3d');
      l(c,memory.title,x+14,y+10,16,ink,225);
    }
  }
  if(s.lines){
    if(a==='campus')plaque(c,m,42,'Kasım   •   Düzce Üniversitesi',311);
    if(a==='rink')plaque(c,m,40,'1 Aralık   •   Penguen Buz Pisti',328);
    caption(c,s,w,t);
  }else{
    if(a==='campus'){
      drawZeldaDmNotification(c,s.g.zeldaDm,w,t,82);
      drawEnesMessageNotification(c,s.g.enesDm,w,t);
    }
    const hint=a==='turn'&&!s.phase?'↩ U dönüşü yap  •  Dokun':s.balance>0?(navigator.maxTouchPoints?'Dengeni koru!':'Dengeni koru!  •  E'):
      s.age<5?({road:'22 Kasım  •  Efteni Gölü',ice:'▶ Kay    ◀ Fren    ▲ Zıpla'}[a]):null;
    if(s.balance>0){
      const u=m-hint.length*5-44;
      ring(c,u,89,14,14,'#953854',6);
      c.beginPath();c.arc(u,89,14,-Math.PI/2,Math.PI*2*s.balance/1.6-Math.PI/2);
      c.strokeStyle=gold;c.lineWidth=5;c.stroke();
    }
    if(hint)plaque(c,m,a==='desk'||a==='turn'?405:89,hint,Math.min(w-40,hint.length*10+48),s.balance?'#a03d59':ink);
    if(s.notice){
      if(a==='ice'||a==='road'){
        const speaker=a==='ice'&&s.notice.startsWith('Zelda')?s.zx:s.x;
        drawSpeechBubble(c,{text:s.notice,timer:s.wait,duration:3},speaker-left,Math.max(176,s.y-161),0,w);
      }else plaque(c,m,382,s.notice,Math.min(w-32,s.notice.length*11+46),cream,ink);
    }
  }
  c.restore();
}
