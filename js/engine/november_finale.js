import {box,oval,fade,glow,label,planter} from './may_art.js';
import {drawCharacterHead,getStoryObjectImage} from '../assets.js';
import {drawGoldStarfishNecklace} from './player.js';

const ivory='#fff5da',ink='#352434',skin='#ffdab7',gilt='#ebad62';
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const mix=(a,b,p)=>a+(b-a)*p;
function stroke(c,col,width,...pts){
  c.strokeStyle=col;c.lineWidth=width;c.beginPath();
  for(let j=0;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);
  c.stroke();
}
function shape(c,col,path){
  c.fillStyle=col;c.fill(new Path2D(path));
}
function pin(c,x,y,r,col){oval(c,x,y,r,r,col)}
function title(c,w,str){
  box(c,w/2-144,19,288,39,'#2d1c32ed',20);
  label(c,str,w/2,39,18,ivory,265);
}
function lantern(c,x,y){
  stroke(c,'#42303c',3,x,0,x,y);
  glow(c,x,y,71,'#ffb940a8');
  oval(c,x,y,21,22,'#ffce74a8');
  oval(c,x,y+3,13,16,'#fff7c7');
  box(c,x-6,y-26,12,11,ink,3);
  box(c,x-10,y-20,20,5,gilt,2);
}
function cafeRoom(c,w){
  const m=w/2;
  box(c,0,0,w,460,fade(c,0,300,'#573448','#d39277'));
  // Solda akşam camları, sağda cam bölmenin gerisindeki servis tezgâhı.
  box(c,0,45,m+25,228,fade(c,45,189,'#32365e','#a8789d'));
  for(let x=6;x<m;x+=47){
    const y=134+24*Math.sin(x*5);
    box(c,x,y,46,103,'#3d3955');
    for(let j=0;j<6;j++)box(c,x+9+j%2*17,y+10+15*Math.floor(j/2),8,8,j%3?'#ffc276':'#585375',1);
  }
  for(let i=0;i<22;i++){
    const x=(i*131)%m,y=105+i*37%109;
    glow(c,x,y,15,'#ffbc66a1');pin(c,x,y,2+i%3,'#fff2c085');
  }
  box(c,m-14,0,m+14,240,fade(c,0,208,'#f6d5a0','#b47754'));
  box(c,m+9,95,m,94,'#704546');
  for(let x=m+14;x<w;x+=27){
    box(c,x,108,23,77,'#995947');
    for(let j=0;j<2;j++){
      box(c,x+7,123+j*26,11,15,j?'#ffdda2':'#87977c',3);
      box(c,x+10,118+j*26,5,6,'#ead6a0',1);
    }
  }
  for(const y of [112,139,166])box(c,m+9,y,m,4,'#ffc883');
  box(c,m+53,170,m,59,'#524040');
  for(let i=m+54;i<w;i+=12)box(c,i,172,7,54,'#8f5943');
  box(c,m+40,163,m,10,'#ffe4b1',3);
  box(c,m+174,130,111,34,'#805653',5);
  box(c,m+182,133,96,26,'#c6d6c4',4);
  for(let i=0;i<3;i++){
    box(c,m+190+i*29,138,18,4,'#483039',2);
    box(c,m+192+i*29,147,15,12,ivory,3);
  }
  for(let x=0;x<w;x+=183){
    box(c,x,0,9,235,'#252d37');box(c,x+9,0,3,235,'#895953');
    stroke(c,'#fffcdf19',14,x+30,194,x+132,56);
    stroke(c,'#fffcdf24',4,x+54,194,x+156,56);
  }
  box(c,0,0,w,21,'#422739');
  for(let i=-7;i<=7;i++)stroke(c,'#633d38',10,m+i*116,0,m+i*79,52);
  box(c,0,43,w,12,'#714235');box(c,0,55,w,3,'#ffdfa6');
  for(let x=22;x<w;x+=66){
    glow(c,x,39,35,'#ffbe5c88');oval(c,x,38,7,3,'#fffbdf');
  }
  for(const d of [-1,1]){
    const x=m+d*267;
    lantern(c,x,93);lantern(c,x+d*86,121);
    for(let j=0;j<2;j++){
      const u=m+d*(246+j*153);
      box(c,u-37,172,74,68,'#b48066',17);
      box(c,u-34,170,68,62,'#f4d3a1',17);
      oval(c,u,206,72,12,'#7c4340');oval(c,u,202,73,11,ivory);
      planter(c,u,204,.55);
    }
  }
  box(c,0,0,w,300,'#42204329');
  // Deri sedir, dikişler ve arka kenar ışığı
  box(c,0,212,w,210,'#643346',16);
  for(let x=-20;x<w;x+=57){
    box(c,x,216,55,158,fade(c,216,140,'#b85b59','#6b3343'),12);
    box(c,x+7,220,41,3,'#ffbd8463',2);
    for(let j=233;j<302;j+=9)box(c,x+4,j,1,4,'#ffdfb26b');
  }
}
function tea(c,x,y,t){
  c.save();c.translate(x,y);
  oval(c,4,5,37,7,'#682d355e');
  oval(c,0,0,33,7,'#fff4dd');oval(c,0,0,26,5,'#bd5645');oval(c,0,0,23,4,'#ffdfab');
  stroke(c,'#6c4b40',3,15,0,51,6);
  stroke(c,'#fffbd6',2,15,-1,51,5);
  oval(c,15,-1,6,2,'#d3d7c8');
  shape(c,'#fffdeaaf','M-14 -40 Q-7 -26 -12 -15 Q-19 1 0 0 Q19 1 12 -15 Q7 -26 14 -40Z');
  shape(c,fade(c,-34,32,'#591a26','#eb5e17'),'M-11 -34 Q-6 -26 -11 -14 Q-17 -2 0 -2 Q17 -2 11 -14 Q6 -26 11 -34Z');
  oval(c,0,-34,11,3,'#631b1a');oval(c,0,-40,14,2.4,'#ffedceaf');
  stroke(c,'#fffaca9c',2,-9,-35,-7,-25,-10,-9);
  for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(-5+10*j,-43);
    c.bezierCurveTo(11*Math.sin(t*2+j),-51,-11*Math.cos(t+j),-57,7*j,-68);
    c.strokeStyle='#fff6dd72';c.lineWidth=1.6;c.stroke();
  }
  c.restore();
}
function flowers(c,x,y){
  c.save();c.translate(x,y);
  box(c,-50,-79,100,94,fade(c,-79,92,'#5d536a','#323248'),3);
  for(let i=0;i<9;i++){
    const u=i%3*32-33,v=Math.floor(i/3)*28-66;
    for(let j=0;j<10;j++)oval(c,u+Math.sin(j*.628)*8,v+Math.cos(j*.628)*8,2.6,5,ivory,-j*.628);
    pin(c,u,v,4,'#f6b64b');
  }
  shape(c,'#312838','M50 -79L64 -64V10L50 15Z');
  c.beginPath();c.moveTo(-25,-71);c.bezierCurveTo(-23,-20,23,-20,25,-71);
  c.strokeStyle='#f5dfbd';c.lineWidth=3;c.stroke();
  c.restore();
}
function cushion(c,x,y,size,press,angle){
  const img=getStoryObjectImage('kalp_yastik');
  c.save();c.translate(x,y);c.rotate(angle);
  c.scale(1-.12*press,1+.05*press);
  oval(c,1,12,size*.32,size*.30,'#5d193958');
  if(img)c.drawImage(img,-size/2,-size/2,size,size);
  c.restore();
}
function sleeve(c,x,y,elbowX,elbowY,u,v,coat){
  stroke(c,'#2c22384d',25,x,y+2,elbowX,elbowY+2,u,v+2);
  stroke(c,coat,23,x,y,elbowX,elbowY,u,v);
  stroke(c,'#ffffff24',3,x-3,y-5,elbowX,elbowY-6,u,v-5);
  pin(c,u,v,10,skin);pin(c,u+5,v-5,5,'#ffe5c2');
}
function seated(c,x,y,z,t,speaking,nod){
  c.save();c.translate(x,y+Math.sin(t*2)*1.2);
  const coat=z?'#272233':'#436c9a';
  box(c,-41,0,82,105,fade(c,0,87,z?'#3c3444':'#648dc1',coat),17);
  if(z){
    for(let j=0;j<3;j++)pin(c,0,39+12*j,2,'#937575');
  }else{
    box(c,-22,0,44,89,ivory,6);
    for(const d of [-1,1]){
      oval(c,d*20,1,28,12,'#fff4d6',.42*d);
      stroke(c,'#c2ddfa',2,d*22,11,d*19,83);
      stroke(c,'#86acd0',2,d*36,66,d*28,74);
    }
    label(c,'TOKYO',0,41,9,'#574452');
  }
  const tilt=(z ? .055:-.055)+(speaking ? .07*Math.sin(nod*5):0);
  drawCharacterHead(c,z?'zelda':'enes','mutlu',0,-54+(speaking?3*Math.sin(nod*5):0),z?59:65,1,{headTilt:tilt,showDecor:false});
  if(z)drawGoldStarfishNecklace(c,0,5,t,2.45,.14*Math.sin(t));
  c.restore();
}
function cafe(c,s,w,t){
  const m=w/2,hug=s.scene!=='cafe',z=m-139,bx=m+Math.min(243,w*.38);
  const take=hug||s.index>1?1:s.index===1?ease(s.timer/.79):0;
  const e=m+66+30*(1-take);
  const squeeze=hug?ease(s.age/.55):0;
  const speaker=s.lines?.[s.index]?.[0];
  seated(c,z,212,true,t,speaker==='Zelda',s.timer);
  seated(c,e,194,false,t,speaker==='Enes',s.timer);
  sleeve(c,z-34,229,z-57,258,z-32,280,'#302838');
  sleeve(c,z+34,229,z+57,258,z+36,280,'#302838');
  const x=mix(bx,e,take),y=190+take*48-56*Math.sin(take*Math.PI)-squeeze*11+Math.sin(t*2);
  sleeve(c,e+36,210,mix(e+69,e+51,take),mix(248,247,take),mix(bx-47,e+36,take),mix(216,256,take),'#456b97');
  cushion(c,x,y,129+take*10,squeeze+.2*Math.sin(t*3),-.12+.15*take);
  flowers(c,bx,286);
  sleeve(c,e-34,213,e-57,255,e-39+14*take,277-18*take,'#416690');
  if(take>.64)sleeve(c,e+48,234,e+55,257,e+33,259-7*squeeze,'#4774a6');
  if(take>.8)for(let i=0;i<6;i++)label(c,'✦',x+76*Math.cos(i*4),245-(i*37+t*16)%76,10+3*Math.sin(t*3+i),gilt);
  // Yuvarlak masanın uzak kenarı konuşma kartının üzerinde kalır.
  oval(c,m,377,375,90,'#71373a');oval(c,m,362,375,87,fade(c,275,155,'#edb376','#a8583b'));
  c.save();c.clip();
  for(let j=0;j<13;j++){
    const v=283+12*j;
    stroke(c,'#77373438',1,m-370,v,m+380,v);
    for(let i=0;i<7;i++)oval(c,m-300+96*i+21*Math.sin(j+i),v+6,18+11*Math.cos(j),1,'#ffe4a438');
  }
  c.restore();
  tea(c,m-60,309,t);tea(c,m+144,318,t+2);
  title(c,w,'1 Aralık   •   Pistten sonra');
}

function dorm(c,w){
  const m=w/2,u=m-78;
  box(c,0,0,w,460,fade(c,0,370,'#dc9972','#ffdf9f'));
  box(c,0,0,u,284,'#a36954');
  box(c,0,0,u-9,271,'#fff3cf');
  box(c,0,0,u-19,246,fade(c,0,226,'#8bc5de','#fff2c8'));
  for(let x=0;x<u-50;x+=54){
    const top=140+22*Math.sin(x);
    box(c,x,top,52,98,'#bb887e');
    box(c,x-1,top,54,6,'#8f645d');
    for(let j=0;j<6;j++)box(c,x+7+j%3*14,top+12+Math.floor(j/3)*20,9,13,'#f6d8b7');
  }
  glow(c,u*.5,106,175,'#fff1a9');pin(c,u*.5,106,36,'#fffbdb');
  for(const x of [u*.32,u*.78])box(c,x,0,9,252,'#fff1cd');
  box(c,0,66,u-12,8,'#fff0cb');box(c,0,239,u+6,11,'#fff6da');
  for(let x=15;x<u-20;x+=14)box(c,x,257,12,90,'#fff0cb',5);
  for(const d of [-1,1]){
    const x=d===-1?0:u-72;
    for(let i=0;i<5;i++){
      const p=x+i*15;
      box(c,p,0,20,264+4*Math.cos(i),fade(c,0,242,i%2?'#467881':'#76a798','#1e5561'),8);
      stroke(c,'#ffd89b3d',2,p+4,0,p+3,241);
    }
    box(c,x,170,79,11,'#efb768',3);
  }
  // Dolap, çalışma köşesi ve sandalyeye bırakılan mavi ceket.
  const right=m+Math.min(234,w*.27);
  box(c,right,9,w-right,358,'#915338');
  for(let x=right+6;x<w;x+=109){
    box(c,x,17,104,320,fade(c,17,315,'#deb07e','#b57346'),5);
    for(let i=0;i<3;i++)box(c,x+29,38+7*i,48,3,'#9a5b39',2);
    box(c,x+14,143,6,41,'#654239',3);box(c,x+15,144,2,36,ivory);
  }
  box(c,u+11,22,right-u-23,126,'#9c6546',4);
  box(c,u+19,30,right-u-39,110,'#c1885b');
  for(let j=0;j<5;j++){
    const px=u+56+j*45,py=64+j%2*34;
    c.save();c.translate(px,py);c.rotate(.13*Math.cos(j*7));
    box(c,-21,-18,43,45,[ivory,'#ffd781','#9cdbca'][j%3],2);
    for(let i=0;i<4;i++)box(c,-14,-5+i*6,25-i*2,2,'#ad7a64');
    pin(c,0,-13,3,'#b23847');c.restore();
  }
  box(c,u+9,206,right-u-12,87,'#915037');
  box(c,u+4,201,right-u,12,'#e4a56b',3);
  for(let j=0;j<4;j++){
    box(c,u+14+j*4,190-j*10,82,11,j%2?'#98524a':'#2e5668',2);
    box(c,u+19+j*4,192-j*10,76,6,ivory);
  }
  label(c,'İKTİSAT',u+66,164,7,ink);
  planter(c,right-46,201,.86);
  const chair=right-130;
  box(c,chair,179,100,95,'#774536',11);
  box(c,chair+7,172,78,95,'#5175a4',14);
  stroke(c,'#375e8a',17,chair+73,186,chair+91,218,chair+85,265);
  stroke(c,'#92b6d5',2,chair+41,191,chair+41,249);
  oval(c,chair+42,178,32,13,ivory);
  // Sabah ışığı
  c.save();c.translate(u*.48,93);
  for(const offset of [-60,22,81]){
    c.save();c.translate(offset,0);shape(c,'#fff6b828','M0 0 L329 294 L216 299 L-32 0 Z');c.restore();
  }
  c.restore();
  glow(c,u*.46,119,237,'#fff4b45e');
}
function morning(c,s,w,t){
  const m=w/2,breath=Math.sin(t*2.1),wake=s.scene!=='dawn'?1:ease((s.age-.44)/1.15);
  for(let j=0;j<33;j++)pin(c,(j*117+6*t)%(w*.65),94+(j*27+t*6)%230,1+j%2*.55,'#fff6c794');
  // Çam karyola ve zarf dikişli yastık
  const start=m-293;
  box(c,start-15,200,27,209,'#9d593c',9);
  box(c,start-9,205,5,182,'#ffc88a',2);
  box(c,start,318,w-start-9,67,fade(c,318,65,'#fffadc','#d9a88d'),19);
  box(c,start-12,371,w-start+12,89,fade(c,370,83,'#ce8552','#844234'),6);
  for(let i=0;i<7;i++)stroke(c,'#ffcd8d47',1,start,382+i*10,w,380+i*10);
  oval(c,m-144,331,142,16,'#9c56464d');
  c.save();c.translate(m-159,290);c.rotate(-.13);
  box(c,-126,-47,255,103,fade(c,-47,102,'#fffbea','#edc895'),37);
  box(c,-118,-41,236,85,'#ffeed2',32);
  for(let i=0;i<4;i++)stroke(c,'#dab699',2,-117,6+i*8,-90,2+i*7);
  c.restore();
  const dy=breath*2;
  box(c,m-117,229+dy,262,105,'#353547',52);
  stroke(c,'#29293e',35,m+36,295,m-31,319,m-112,300);
  drawCharacterHead(c,'enes','mutlu',m-149+5*wake,246+dy,74,1,{headTilt:-1.01+.15*wake,showDecor:false});
  const px=m-24-wake*12,py=283+dy-7*wake;
  cushion(c,px,py,174,wake*.7+.18*breath,-.17);
  sleeve(c,m+55,257+dy,m+34,316+dy,px-23,py+24,'#303149');
  // Yorganın üst kenarı nefesle çok hafif kalkar.
  c.save();c.translate(m+42,227+dy);
  shape(c,fade(c,0,126,'#8cc7ba','#347081'),'M0 20 Q15 -19 67 1 Q129 -17 177 11 Q238 23 285 14 L900 14 V131 H22 Q-10 126 0 81Z');
  for(let i=0;i<12;i++){
    const x=i*64+32;
    stroke(c,'#cfede3a6',2,x,21,x-9,57,x+4,92,x-12,126);
    stroke(c,'#21536547',6,x+5,24,x-4,59,x+8,91,x-5,125);
  }
  for(let j=0;j<3;j++)stroke(c,'#d4efdf70',2,7,j*30+49,178,j*30+46,580,j*30+50);
  stroke(c,'#b1ddc8',17,18,20,12,63,24,96,14,118);
  c.restore();
  // Telefon, şarj kablosu ve komodin.
  const tx=Math.max(40,start-118);
  box(c,tx-42,345,139,115,'#874733',5);box(c,tx-49,338,152,15,'#efb273',5);
  box(c,tx-33,365,120,66,'#b76b48',5);pin(c,tx+25,389,7,'#f5bd71');
  stroke(c,ivory,3,tx,333,tx-30,333,tx-38,349,tx-40,415);
  box(c,tx-12,320,81,16,ink,6);
  box(c,tx-8,320,73,9,s.lines?'#9ae2cb':'#5a5a7e',4);
  if(s.lines)glow(c,tx+29,317,53,'#98ffe964');
}
function printPhoto(c,img,w,age){
  const h=Math.min(342,(w-84)*img.naturalHeight/img.naturalWidth);
  const width=h*img.naturalWidth/img.naturalHeight;
  const p=ease(age/.54);
  box(c,0,0,w,460,'rgba(34,19,38,'+(.75*p)+')');
  c.save();c.translate(w/2,219+32*(1-p));c.rotate(-.044*p);
  c.scale(.87+.13*p,.87+.13*p);
  box(c,-width/2-8,-h/2-5,width+27,h+60,'#190e207a',6);
  box(c,-width/2-13,-h/2-13,width+26,h+58,'#fff8e8',5);
  c.drawImage(img,-width/2,-h/2,width,h);
  label(c,'1 Aralık 2026   ♥',0,h/2+23,18,'#953948');
  c.restore();
  box(c,0,0,w,460,'rgba(255,252,236,'+(1-ease(age/.34))+')');
}
export function finale(c,s,w,t){
  const room=['dawn','morning','finish'].includes(s.scene);
  // Sabit ayrıntıları bir defa çiz. Yön ve sahne değişiminde yeniden hazırla.
  const width=Math.ceil(w);
  if(!s.backdrop||s.backdrop.width!==width||s.room!==room){
    const layer=document.createElement('canvas');
    layer.width=width;layer.height=460;
    const ctx=layer.getContext('2d');ctx.lineCap=ctx.lineJoin='round';
    if(room)dorm(ctx,width);else cafeRoom(ctx,width);
    s.backdrop=layer;s.room=room;
  }
  c.save();
  if(s.scene==='finish'){
    const k=ease(s.age/1.45),z=1+.55*k;
    c.translate(w/2,246);c.scale(z,z);c.translate(-w/2+42*k,-246-31*k);
  }
  c.drawImage(s.backdrop,0,0);
  if(room)morning(c,s,w,t);else cafe(c,s,w,t);
  c.restore();
  if(s.scene==='photo'){
    printPhoto(c,s.photo,w,s.age);
    box(c,0,0,w,460,'rgba(36,22,43,'+ease((s.age-2.95)/.65)+')');
  }
  if(room&&s.scene!=='finish'){
    title(c,w,'2 Aralık   •   Yurt odası');
    if(s.scene==='dawn')box(c,0,0,w,460,'rgba(36,22,43,'+(1-ease(s.age/.87))+')');
  }
  if(s.scene==='finish'){
    const r=(1-ease((s.age-.32)/1.28))*w*1.48;
    c.save();c.translate(w/2,246);
    c.beginPath();c.rect(-w,-460,w*2,920);
    c.moveTo(0,r*.58);
    for(const d of [-1,1]){
      if(d===1)c.moveTo(0,r*.58);
      c.bezierCurveTo(d*r*1.48,-r*.36,d*r*.31,-r*.93,0,-r*.32);
    }
    c.fillStyle='#63223f';c.fill('evenodd');c.restore();
  }
}
