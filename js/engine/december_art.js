import {line,light,pill,pine,ease,person,snowfall,redBag,ink,ivory,gold} from './december_shared.js';
import {evening} from './december_evening.js';
import {box as b,oval as o,fade as f,label as l} from './may_art.js';
import {drawCharacterSprite,drawGoldStarfishNecklace} from './player.js';
import {drawHazards,drawFloatingTexts,drawSpeechBubble} from './renderer.js';
import {storyCard} from './story_card.js';
import {opening,boots,snowChats} from '../levels/level8.js';

function badge(c,x,y,i,k=1){
  c.save();c.translate(x,y);c.scale(k,k);
  o(c,0,3,32,32,'#52273c42');o(c,0,0,32,32,'#fffdfa');
  o(c,0,0,28,28,['#d7edff','#fff0c5','#ffdfdf'][i]);
  if(i===0){
    o(c,0,2,20,17,'#92a8c0');o(c,0,5,19,15,'#dceafa');
    for(const d of [-1,1]){
      o(c,10*d,0,3,4,ink);o(c,13*d,7,4,2,'#ef9b93');
      line(c,ink,1,9*d,8,21*d,11);
    }
    o(c,0,5,4,2.7,ink);line(c,ink,1.6,-5,10,0,8,5,10);
  }else if(i===1){
    for(let j=0;j<5;j++){
      c.rotate(Math.PI*.4);o(c,0,-10,6.5,14,'#ef993b',.12);
      o(c,0,-12,3,7,'#ffcf53',.12);o(c,1,-17,1.6,1.6,ivory);
    }
    o(c,0,0,7,7,gold);
  }else{
    c.beginPath();c.moveTo(0,19);c.bezierCurveTo(-47,-9,-12,-30,0,-13);
    c.bezierCurveTo(12,-30,47,-9,0,19);c.fillStyle='#e53d5f';c.fill();
    o(c,-11,-10,5,3,'#ffafb9',-.5);
  }
  c.restore();
}
export function journal(c,placed,last,delay){
  b(c,-103,-130,206,265,'#fff',17);
  b(c,-98,-125,196,255,'#864664',14);b(c,-91,-115,186,238,'#fff5d7',10);
  for(let i=0;i<5;i++)b(c,83,-91+38*i,24,29,['#de5a76','#81beb8',gold][i%3],6);
  b(c,-97,-126,189,242,f(c,-126,242,'#ffc6b4','#eb8196'),14);
  b(c,-88,-119,172,228,'#ffedf12d',11);
  for(let i=0;i<10;i++){
    b(c,-104,-107+i*23,21,9,'#95536a',4);b(c,-104,-109+i*23,20,6,gold,4);
  }
  for(let i=0;i<18;i++)l(c,i%3?'✦':'❀',-66+i*53%141,-97+i*29%191,13,i%2?'#fff3b1':'#fff7ed');
  b(c,-61,-86,122,49,ivory,6);b(c,-34,-94,68,15,'#89bdaaee');
  l(c,'2027',0,-61,29,'#994356');
  for(let i=0;i<3;i++){
    const x=[-39,33,1][i],y=[1,16,69][i];
    if(placed.has(i))badge(c,x,y,i,.91+(i===last ? .18*Math.sin(Math.min(1,delay*4)*Math.PI):0));
    else o(c,x,y,29,29,'#fff3db66');
  }
  b(c,73,-126,8,242,'#a23e66',4);
}
export const stickerSpot=(w,i)=>[w/2+153,150+95*i];
function room(c,s,w,t){
  const m=w/2,desk=s.scene!=='intro';
  b(c,0,0,w,460,f(c,0,460,'#533553','#ffb66d'));
  for(let i=0;i<w;i+=46)b(c,i,0,3,360,'#fff6a018');
  const x=m-409;
  b(c,x,30,270,225,'#362c49',9);
  b(c,x+9,39,252,208,f(c,39,208,'#293565','#ac9ecd'));
  for(let i=0;i<8;i++){
    const u=x+10+31*i,h=46+i*57%69;b(c,u,247-h,31,h,'#474569');
    for(let j=0;j<3;j++)b(c,u+6,255-h+j*15,8,9,gold);
  }
  for(let i=0;i<64;i++)o(c,x+12+i*37%242,45+(i*83+t*18)%192,1.9,1.9,'white');
  for(let i=1;i<=2;i++)b(c,x+i*87,35,7,213,'#423350');
  b(c,x,113,265,7,'#423350');b(c,x-10,248,289,14,'#77404a',4);
  for(let i=0;i<17;i++)b(c,x+10+i*14,268,12,75,'#ffe2bd',5);
  for(let i=0;i<12;i++){
    const u=m+155+i*19,h=42+i*13%39;
    b(c,u,151-h,17,h,['#ab5261','#85aaaa','#ffe0ad'][i%3],3);b(c,u,144-h,16,3,ivory);
  }
  b(c,m+134,150,259,13,'#572e41',4);
  for(let i=0;i<19;i++){
    const u=m-448+i*50,v=23+41*Math.abs(Math.sin(i*.43));
    line(c,ink,2,u-50,23+41*Math.abs(Math.sin((i-1)*.43)),u,v);
    light(c,u,v,29);o(c,u,v,4,6,'#fff8bd');
  }
  line(c,ink,9,m+282,296,m+345,197,m+255,131);
  light(c,m+250,218,153);b(c,m+210,135,90,41,'#557e80',16);b(c,m+205,166,100,11,ivory,6);
  if(!desk)drawCharacterSprite(c,{charId:'zelda',footX:m-50,footY:354,time:t,squashX:2.38,squashY:2.38,expression:'mutlu'});
  b(c,0,279,w,184,f(c,279,180,'#edb27e','#85434b'));
  for(let j=0;j<6;j++)b(c,0,299+j*33,w,3,'#69344440');
  for(let i=0;i<4;i++)line(c,['#9e405c','#427e89',gold,ivory][i],8,m+278+i*16,331,m+234+i*16,402);
  b(c,m-335,250,69,71,'#fae4ca',12);o(c,m-300,251,34,9,'#783d32');
  l(c,'♥',m-300,286,26,'#cb445d');
  for(let i=0;i<3;i++)o(c,m-304+i*7+6*Math.sin(t+i),236-(20*t+i*17)%61,5,11,'#fff8dd54');
  c.save();c.translate(m+(desk?-59:109),desk?244:257);c.rotate(desk?-.068:.14);
  const k=desk?1.18:.51;c.scale(k,k);
  journal(c,s.stickers,s.last,s.delay);c.restore();
  pill(c,m,50,desk?'Çıkartmalara dokun  •  '+s.stickers.size+'/3':'4 Aralık  •  Yurt odası');
  if(desk)for(let i=0;i<3;i++)if(!s.stickers.has(i)){
    const [u,v]=stickerSpot(w,i);badge(c,u,v+3*Math.sin(i+t*3),i,1.15);
  }
  if(s.scene==='turn'){
    pill(c,m,419,'of ajandam çok tatlı oldu bayıldımm',408);
    c.save();c.globalAlpha=Math.min(1,Math.max(0,s.age-2.6));b(c,0,0,w,460,'#f7fdff');c.restore();
  }
}

function skyline(c,w,left,t,night){
  b(c,0,0,w,460,f(c,0,310,'#759ccd','#ffe4cc'));
  light(c,w*.71,117,112);o(c,w*.71,117,41,41,'#fff4d5');
  c.save();c.globalAlpha=night;b(c,0,0,w,460,f(c,0,325,'#21295b','#df90ae'));
  for(let i=0;i<54;i++)o(c,i*107%w,40+i*51%149,1.4,1.4,ivory);
  o(c,w*.71,117,32,32,'#ffeebf');c.restore();
  for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(0,390);
    for(let x=0;x<w+16;x+=14){
      const u=x+left*(.08+.06*j);
      c.lineTo(x,180+52*j+36*Math.sin(u*.012+j)+11*Math.cos(u*.03));
    }
    c.lineTo(w,390);c.fillStyle=j?'#738eaf':'#a7bcd4';c.fill();
  }
  for(let i=0;i<18;i++){
    const u=i*155-left*.35-60,h=92+(i*49)%86;
    if(u>w||u<-155||i>11)continue;
    const v=331-h;
    b(c,u,v,134,h,['#cb8080','#af859a','#7791ab','#e3ad8b'][i%4]);
    b(c,u+106,v,28,h,'#343e603b');
    b(c,u+88,v-32,16,32,'#805b70');b(c,u+84,v-33,24,7,'#fff');
    for(let j=0;j<5;j++){
      const a=(t*.46+j*.2)%1;
      o(c,u+97+22*a,v-35-a*47,7+8*a,6+6*a,'#ffffff42');
    }
    for(let row=0;row<Math.floor(h/36);row++)for(let col=0;col<4;col++){
      const x=u+10+col*31,y=v+13+row*35;
      b(c,x,y,18,23,'#554f6b',2);b(c,x+2,y+2,14,19,(i+row+col)%3?'#ffdc91':'#7b99b6');
      b(c,x+8,y,2,21,'#736080');b(c,x-3,y+21,24,4,'#f6fbff',2);
    }
    line(c,'#615775',13,u-4,v,u+63,v-24,u+137,v);
    line(c,'#f6fdff',11,u-4,v-6,u+63,v-30,u+137,v-6);
  }
  b(c,0,320,w,140,f(c,320,140,'#c6d8ea','#879bc2'));
  for(let i=0;i<38;i++){
    const u=i*128-left*.66-60;
    if(u<-95||u>w+95)continue;
    pine(c,u,334,.41+(i*7%9)*.075);
    o(c,u,340,92,15,'#ddebf7');
  }
  // Arka planı ön plandaki yürünen zeminden yumuşak atmosferik sisle ayır
  c.save();c.globalAlpha=.22;b(c,0,0,w,355,'#d4e5f5');c.restore();
  c.save();c.globalAlpha=.30*night;b(c,0,0,w,460,'#262b63');c.restore();
}
function trail(c,s,w,left,t){
  const g=s.g,p=g.player,x=p.x+p.w/2,y=p.y+p.h;
  const night=Math.min(1,Math.max(0,(x-2760)/1950));
  skyline(c,w,left,t,night);
  c.save();c.translate(-left,0);
  for(let i=0;i<12;i++){
    const u=235+i*461;
    if(u>5200)continue;
    if(u<left-104||u>left+w+104)continue;
    line(c,'#2b415c',8,u,396,u,150,u+12,141,u+46,141);
    line(c,'#7491ad',2,u-2,385,u-2,155);
    b(c,u+24,141,33,44,'#2c4256',8);b(c,u+28,146,25,34,'#ffcf76',6);
    light(c,u+40,163,54+night*70);b(c,u+18,133,45,12,'#f0f6ff',6);
    if(i%2){
      b(c,u-38,207,76,32,'#ad3757',8);l(c,'❄',u,223,21,'white');
    }
  }
  for(const a of s.branches){
    const z=a.x,v=a.y;
    if(z<left-160||z>left+w+160)continue;
    pine(c,z+107,v,1.23);
    const shake=a.age>=0&&a.age<.33?4*Math.sin(a.age*42):0;
    line(c,'#563e56',10,z+107,v-132,z+49,v-170,z-52,v-178+shake);
    if(!a.done){
      const down=Math.max(0,a.age-.32)**2*1420;
      o(c,z,v-185+shake+down,51,13,'#ffffff');
      o(c,z+18,v-194+shake+down,23,11,'#f0faff');
    }
  }
  if(left+w>4510){
    // Vadi entrance, gazebo and snow-capped park fence.
    for(let j=0;j<2;j++)line(c,'#745063',7,4510,295+j*36,5460,295+j*36);
    for(let u=4510;u<5460;u+=53){
      b(c,u,280,11,90,'#52394b',4);b(c,u-3,277,17,8,'#f7fcff',4);
    }
    for(const u of [5140,5370])b(c,u,214,15,147,'#713c42');
    line(c,'#773c49',21,5103,222,5260,155,5420,222);
    line(c,'#f4fcff',14,5101,212,5260,145,5422,212);
    b(c,5124,219,279,14,'#ad5960',4);
    for(let j=0;j<13;j++){
      const u=5136+j*21,v=234+19*Math.sin(Math.PI*j/12);
      line(c,ink,1,u,229,u,v);light(c,u,v,27);o(c,u,v,4,6,gold);
    }
    b(c,5171,304,175,26,'#944844',4);b(c,5164,328,190,9,'#fbfaff',4);
    pine(c,5415,362,1.05);
  }
  // Boşluklarda (çukurlarda) net okunan koyu buzlu dere / uçurum derinliği
  b(c,left-4,338,w+8,132,f(c,338,132,'#213354','#0c1528'));
  b(c,left-4,412,w+8,58,f(c,412,58,'#152d50','#091324'));
  for(let h=Math.floor(left/46)*46;h<left+w+46;h+=46){
    const wave=Math.sin(t*2.4+h*.04)*2;
    o(c,h+14,422+wave,16,2.2,'#8fd8ff45');
    o(c,h+32,438-wave,11,1.6,'#6cbce833');
  }
  for(const a of g.platforms){
    const {x:u,y:v,w:r}=a;
    if(u>left+w||u+r<left)continue;
    if(a.oneWay){
      // Havadaki ahşap platform: koyu gölge + sıcak ahşap + keskin kontur
      b(c,u+3,v+6,r,20,'#121b3052',7);
      for(const h of [u+14,u+r-25])b(c,h,v+2,12,34,'#4e2632',4);
      b(c,u-2,v-2,r+4,24,'#2d1522',7);
      b(c,u,v,r,20,f(c,v,20,'#b5654e','#6b3438'),6);
      b(c,u+2,v+2,r-4,5,'#e59c72',3);
      for(let h=u+16;h<u+r-10;h+=28)o(c,h,v+12,2.4,2.4,'#ffe7b3');
      b(c,u-2,v-8,r+4,12,'#263754',6);
      b(c,u,v-7,r,10,'#ffffff',5);
      b(c,u,v,r,3,'#9bc2e0');
    }else{
      // Yürünen ana zemin: koyu taş tuğla + keskin kenar hatları + belirgin kar şapkası
      b(c,u-3,v-2,r+6,482-v,'#151f36',7);
      b(c,u,v,r,480-v,f(c,v,115,'#54698f','#25314d'),5);
      for(let j=0;j<4;j++)for(let h=u+8+j%2*20;h<u+r-38;h+=46){
        b(c,h,v+18+j*23,40,18,'#7b95bd38',4);
        b(c,h,v+34+j*23,40,2.5,'#151e3345',2);
      }
      // Boşluk kenarlarında net taş köşe vurgusu
      b(c,u,v+10,6,460-v,'#9bc0e042');
      b(c,u+r-6,v+10,6,460-v,'#0d142666');
      // Kar tabakası altında koyu gölge şeridi (arka planla karışmayı önler)
      b(c,u-1,v+7,r+2,5,'#18243d99',3);
      b(c,u-2,v-7,r+4,16,'#6f9bc4',6);
      b(c,u,v-8,r,12,'#ffffff',6);
      for(let h=u+18;h<u+r-12;h+=42)o(c,h,v-5,13,3.5+2.5*Math.abs(Math.cos(h)),'#ffffff');
    }
  }
  for(const cp of g.checkpoints){
    line(c,'#394862',4,cp.x,cp.y-6,cp.x,cp.y-78);
    b(c,cp.x,cp.y-78,42,27,cp.activated?'#25957f':'#b43c5c',5);
    l(c,'❄',cp.x+21,cp.y-64,17,'white');
  }
  for(const a of s.marks)if(t-a.t<6){
    o(c,a.x,a.y-3,8,2.6,'#7fa8ca88');o(c,a.x-10,a.y,5,2,'#82aecf88');
  }
  o(c,1600,362,100,8,'#6194c5');o(c,1600,360,92,5,'#94d7ee');
  for(let i=0;i<4;i++)o(c,1534+i*40,360+2*Math.sin(t+i),13,1,'#f5ffff');
  for(const star of s.stars)if(!star.got&&star.x>left-20&&star.x<left+w+20){
    const sy=star.y+4*Math.sin(t*3+star.x);
    light(c,star.x,sy,25);l(c,'✦',star.x,sy,31,'#e89727');l(c,'✦',star.x,sy-2,25,'#fffabc');
  }
  drawHazards(c,s.hazards||[],t,left,w);
  const a=s.friend;
  if(a){
    if(x>4650&&a.land){
      const u=a.x+40,v=a.y-160;
      line(c,'#282539',5,u-14,a.y-40,u,v-64);
      c.beginPath();c.moveTo(u-108,v);c.quadraticCurveTo(u,v-119,u+108,v);
      for(let j=0;j<4;j++)c.quadraticCurveTo(u+81-j*54,v-17,u+54-j*54,v);
      c.fillStyle='#242139';c.fill();
      for(const d of [-1,1])line(c,'#534d65',2,u,v-59,u+d*31,v-42,u+d*54,v-2);
      for(let j=0;j<30;j++){
        const dx=Math.sin(j*61)*89;o(c,u+dx,v-54+dx*dx*.005,2,1.3,'#fafcfc');
      }
    }
    const k=p.displayScale||1;
    c.save();c.translate(a.x,a.y);c.scale(k,k);
    drawCharacterSprite(c,{charId:'enes',footX:0,footY:0,time:t,outfit:'december',facing:a.dir,
      isMoving:Boolean(a.moving),onGround:a.land,vy:a.vy||0,walkCycle:a.cycle,expression:'mutlu'});
    c.restore();
  }
  p.draw(c,t,'#d9edff');
  for(const [u,v,h] of s.powder){
    for(let j=u+10;j<v;j+=17)o(c,j,h-6,20,12+5*Math.sin(j),'#ecf7ff');
  }
  if(s.snowHat){
    o(c,x,y-124,21,7,'white');l(c,'offf yaa',x,y-151,17,ink);
  }
  for(const a of s.flakes)o(c,a.x,a.y,3,3,a.color);
  for(const u of [x,a?.x])if(u!=null){
    const q=(t*.78+u*.0001)%1;
    c.save();c.globalAlpha=(1-q)*.47;
    o(c,u+30+q*21,(u===x?y:a.y)-83-q*12,5+9*q,3+5*q,'white');c.restore();
  }
  drawFloatingTexts(c,g.floatingTexts||[]);
  if(g.bubble){
    drawSpeechBubble(c,g.bubble,x,p.y-28-106*((p.displayScale||1)-1),left,w,'zelda',68);
  }
  c.restore();
  c.fillStyle='#ffffffba';
  c.beginPath();
  for(let i=0;i<118;i++){
    const k=(1+i%3)*.85;
    const sx=(i*137+t*14*(1+i%3)+Math.sin(i+t)*12+w)%w;
    const sy=(i*71+t*22*(1+i%3))%460;
    c.moveTo(sx+k,sy);c.arc(sx,sy,k,0,Math.PI*2);
  }
  c.fill();
  if(x<490)pill(c,w/2,91,'7–8 Aralık  •  Bahçeşehir');
  if(s.scene==='vadi'){
    pill(c,w/2,81,'Vadi  •  Bahçeşehir');
    pill(c,w/2,402,'❄  Kara yat',205);
  }
}
export function drawDecember(c,s){
  const w=s.g.viewW,t=s.time;
  c.save();c.lineCap=c.lineJoin='round';
  if(['campusExit','bus','avenue','reveal','table','gift','phone','letter','look','closing','end'].includes(s.scene))evening(c,s,w,t);
  else if(['intro','stickers','turn'].includes(s.scene))room(c,s,w,t);
  else if(['walk','boots','vadi'].includes(s.scene))trail(c,s,w,Math.round(s.g.camera.x),t);
  else {
    if(['stop','tree','arrived','shake','bag','exit'].includes(s.scene))firstStop(c,s,w,t);
    else meadow(c,s,w,t);
    const lines=snowChats[s.scene];
    if(lines){
      const [speaker,text]=lines[s.index];
      storyCard(c,w,460,{speaker,text},s.index,lines.length);
    }
  }
  if(s.scene==='intro'||s.scene==='boots'){
    const lines=s.scene==='intro'?opening:boots;
    const [speaker,text]=lines[s.index];
    storyCard(c,w,460,{speaker,text},s.index,lines.length);
  }
  c.restore();
}

function powder(c,x,y,a){
  if(a<0||a>1)return;
  c.save();c.globalAlpha=1-a*a;
  for(let j=0;j<34;j++){
    const u=x+Math.sin(j*17)*(40+j*5)*a,v=y-(100+j*8)*a+230*a*a;
    o(c,u,v,4+j%9,4+j%7,'#fff');
  }
  c.restore();
}
function meadow(c,s,w,t){
  const m=w/2,a=s.age,stage=s.scene;
  b(c,0,0,w,460,f(c,0,460,'#7c9fc5','#f1faff'));
  for(let i=0;i<140;i++){
    const x=i*173%w,y=i*59%460;
    o(c,x,y,1+i%3,1,'#ffffff79');
  }
  for(const d of [-1,1]){
    for(let j=0;j<6;j++){
      const x=m+d*(235+j*28),y=75+j*59;
      o(c,x,y,14,6,'#617da749',-.6*d);
      o(c,x+d*16,y+23,14,6,'#617da749',.3*d);
    }
    c.save();c.translate(d<0?0:w,10);c.rotate(d*2.65);
    pine(c,0,0,1.12);c.restore();
    o(c,m+d*100,210,100,146,'#7a9cc572',d*.25);
    o(c,m+d*100,214,93,139,'#d7e9f8',d*.25);
  }
  const lie=stage==='lie'?ease(a/.74):1;
  const rolling=stage==='wrestle';
  const after=['aim','throw','even','photos'].includes(stage);
  const roll=after?1:rolling?ease(a/2):0;
  const impact=stage==='throw'?ease((a-.48)/.16)*(1-ease((a-1.3)/.5)):0;
  const spin=Math.sin(roll*Math.PI);
  const y=202+20*lie-6*roll-19*Math.sin(lie*Math.PI);
  const ex=m-105+74*spin, zx=m+105-42*spin;
  const enesAngle=-.33*lie+.45*roll+spin*.72-.23*impact;
  const zeldaAngle=.32*lie-.14*roll-spin*.45;
  const k=2.12+.22*lie;
  person(c,'enes',ex,y,t,k,enesAngle,impact||stage==='even'?'saskin':'mutlu',{repel:true});
  person(c,'zelda',zx,y+12+29*spin,t,k,zeldaAngle,rolling?'saskin':'mutlu',{repel:true});
  if(rolling&&spin>.48){
    const hands=y+9+18*Math.sin(roll*Math.PI*4);
    line(c,'#30394e',21,ex+30,y+4,ex+57,hands,m+4,hands+2);
    line(c,'#49333d',19,zx-35,y+25,zx-50,hands+18,m+10,hands);
    o(c,m+6,hands,13,12,'#ffd8b6');
  }
  if(stage==='lie')powder(c,m,276,(a-.48)*1.5);
  if(rolling){powder(c,m,252,(a-.53)*1.3);powder(c,m+65,276,(a-1.36)*1.2)}
  if(after){
    for(let j=0;j<11;j++)o(c,zx-29+j*8,y-96+Math.cos(j)*4,9,6,'white');
    if(stage==='aim')pill(c,m,395,'❄  Yüzüne kar at!',260);
    if(stage==='aim'||stage==='throw'&&a<.48){
      const q=stage==='throw'?a/.48:0;
      const u=zx-71-(zx-71-ex)*q,v=y+12-67*q-70*Math.sin(q*Math.PI);
      o(c,u,v,21,21,'#94bfea');o(c,u,v-4,20,19,'white');
    }
    if(impact){
      powder(c,ex,y-55,(a-.48)*1.55);
      for(let j=0;j<25;j++)o(c,ex+Math.sin(j*7)*40,y-53+Math.cos(j*5)*38+28*(1-impact),19*impact,17*impact,'#fff');
    }
  }
  snowfall(c,w,t);
  if(stage==='lie'||stage==='together')pill(c,m,39,'7–8 Aralık  •  Vadi');
  if(stage==='photos'){
    c.save();c.globalAlpha=ease(a/.3);
    b(c,0,0,w,460,'#201b36de');
    const size=Math.min(w*.414,392);
    const images=s.photos.filter(img=>img.naturalWidth);
    if(!images.length)l(c,'❄',m,210,74,ivory);
    images.forEach((img,i)=>{
      const d=images.length===1?0:i?1:-1,q=ease((a-.75*i)/.48);
      const h=size*img.naturalHeight/img.naturalWidth;
      c.save();c.translate(m+d*size*.47,212+11*d-(1-q)*510);c.rotate(d*.076);
      b(c,-size/2-6,-h/2-4,size+24,h+46,'#09091c72',5);
      b(c,-size/2-12,-h/2-12,size+24,h+46,ivory,4);
      c.drawImage(img,-size/2,-h/2,size,h);
      l(c,'♥',0,h/2+17,19,'#c43a54');c.restore();
    });
    l(c,'Bahçeşehir  •  Aralık 2026  ❄',m,422,21,ivory);
    c.restore();
  }
}

function firstStop(c,s,w,t){
  const m=w/2,a=s.age,stage=s.scene;
  const arrive=stage==='tree'?ease((a-1.81)/.94):stage==='stop'?0:1;
  const tree=stage==='tree'?ease(a/1.08):stage==='arrived'?1:stage==='shake'?1-ease(a/.53):0;
  b(c,0,0,w,460,f(c,0,315,'#453c71','#ffab89'));
  for(let i=0;i<w/125;i++){
    const x=i*125,y=153+(i*31)%60;
    b(c,x,y,121,175,'#696082');
    for(let j=0;j<12;j++)b(c,x+8+j%4*29,y+10+Math.floor(j/4)*32,16,21,(i+j)%3?gold:'#494467',2);
    pine(c,x,327,.72+i%3*.14);
  }
  b(c,0,313,w,147,f(c,313,147,'#e4edf9','#909aca'));
  b(c,m-228,82,456,232,'#b8e7ff89',5);
  for(let j=0;j<4;j++){
    const u=m-229+j*150;
    b(c,u,73,12,250,'#263853',3);
    if(j<3)line(c,'#ffffff50',10,u+22,204,u+108,103);
  }
  b(c,m-249,68,498,24,'#273652',8);b(c,m-251,63,502,10,ivory,5);
  b(c,m-196,267,383,22,'#78514e',4);
  for(const d of [-1,1])b(c,m+175*d,287,10,34,ink);
  for(let j=0;j<21;j++){
    const x=m-223+j*22,y=98+9*Math.sin(j*.62);
    line(c,ink,1,x,88,x,y);light(c,x,y,19);o(c,x,y,3,5,gold);
  }
  if(!tree)pill(c,m,38,'16 Aralık  •  İlk durak');
  const x=m+65,y=209,shake=stage==='shake'?Math.sin(a*32)*tree*9:0;
  o(c,x,314,74,8,'#30355861');
  person(c,'zelda',x+shake,y,t,2.21,shake*.011,tree?'saskin':'normal');
  if(tree){
    c.save();c.translate(x+shake,312);c.scale(tree,tree);
    for(let j=0;j<3;j++){
      const r=103-j*16,h=-11-33*j;
      c.beginPath();c.moveTo(0,h-95);c.lineTo(r,h-9);
      for(let i=0;i<6;i++)c.quadraticCurveTo(r*(5-2*i)/6,h+19,r*(4-2*i)/6,h-9);
      c.closePath();c.fillStyle=['#125447','#19735a','#28936b'][j];c.fill();
      for(let i=-2;i<=2;i++){
        const u=i*r*.36,v=h-17-i*i*3;
        light(c,u,v,15);o(c,u,v,6,7,[gold,'#f15661','#9aeafa'][(i+j+2)%3]);
      }
    }
    c.restore();
    // Keep Zelda's face and pendant in front of the upper branches.
    c.save();c.beginPath();c.ellipse(x+shake,y-44,67,55,0,0,2*Math.PI);c.clip();
    person(c,'zelda',x+shake,y,t,2.21,shake*.011,'saskin');c.restore();
    drawGoldStarfishNecklace(c,x+shake,y+5,t,2.15,shake*.12);
    light(c,x,63,32*tree);l(c,'★',x,64,44*tree,gold);
  }
  c.save();c.translate(x+41+44*tree+shake,258+tree*12);c.rotate(-.14+.08*Math.sin(t*3));c.scale(.5,.5);redBag(c);c.restore();
  if(arrive){
    const u=m-114-(1-arrive)*w*.6;
    o(c,u,314,61,7,'#30355861');
    person(c,'enes',u,209,t,2.3,0,'mutlu',{isMoving:arrive<1,walkCycle:t*14});
  }
  if(stage==='shake'){
    for(let j=0;j<24;j++){
      const u=x+Math.cos(j)*a*207,v=176+j*9%95-165*a+292*a*a;
      o(c,u,v,6,7,j%2?gold:'#da3757');
    }
  }
  if(stage==='bag'&&a>=3)pill(c,m,400,'30 Aralık’a geç  →',256);
}
