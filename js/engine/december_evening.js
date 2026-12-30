import {box as b,oval as o,fade as f,label as l} from './may_art.js';
import {drawCharacterSprite} from './player.js';
import {drawHazards,drawFloatingTexts,drawSpeechBubble} from './renderer.js';
import {line,light,pill,pine,ease,person,snowfall,redBag,ink,ivory,gold} from './december_shared.js';
import {drawFinale,drawPhone} from './december_finale.js';
import {avenue,eveningChats} from '../levels/level8.js';
import {storyCard} from './story_card.js';

const navy='#1d233e',wood='#854638';
function bag(c,x,y,k=.48,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);redBag(c);c.restore();
}
function bulbs(c,x,y,width,drop,n,on,t){
  const height=i=>y+4*drop*(i/n)*(1-i/n);
  for(let i=0;i<=n;i++){
    const u=x+width*i/n,v=height(i);
    if(i)line(c,navy,2,u-width/n,height(i-1),u,v);
    line(c,navy,2,u,v,u,v+5);
    if(on){light(c,u,v+8,16+3*Math.cos(t*3+i))}
    o(c,u,v+8,3.3,5,on?['#ffdd81','#fff7bd','#ff8570'][i%3]:'#61718e');
  }
}
function town(c,w,left,t,dusk=false){
  b(c,0,0,w,460,f(c,0,310,dusk?'#735a96':'#161d4a',dusk?'#ffc08a':'#99699a'));
  for(let i=0;i<47;i++)o(c,(i*127+4000-left*.03)%w,12+i*59%190,1.2,1.2,ivory);
  const moon=w*.77-left*.015;
  light(c,moon,104,75);o(c,moon,104,23,23,'#ffedc5');
  for(let i=0;i<w/103+2;i++){
    const j=i+Math.floor(left/103),x=i*103-left%103,y=119+j*43%88;
    b(c,x,y,98,226,['#46416a','#3d3655','#60527a'][j%3]);
    b(c,x-1,y,100,5,'#c8d7ef',2);
    for(let k=0;k<16;k++)b(c,x+10+k%4*21,y+14+Math.floor(k/4)*30,12,17,(k*7+j)%5<2?'#f9bf86':'#292945',2);
  }
}
function school(c,s,w,t){
  const m=w/2,walk=s.index<2?0:ease((s.index-2+s.delay)/1.1);
  town(c,w,0,t,true);
  b(c,m-290,64,580,235,'#ce987e');
  for(let i=0;i<8;i++){
    const x=m-276+i*71;
    b(c,x,83,55,192,'#523c50');
    b(c,x+5,88,45,182,f(c,88,182,'#fec887','#765789'));
    for(let j=0;j<4;j++)b(c,x,110+j*41,55,5,'#7a5354');
  }
  b(c,m-154,101,308,173,'#373447');
  b(c,m-154,67,308,35,'#263856',5);l(c,'DÜZCE ÜNİVERSİTESİ',m,84,16,ivory,198);
  for(const d of [-1,1]){
    const x=m+d*(48+40*walk)-46;
    b(c,x,145,92,129,'#b4e7ed63');line(c,'#fff8de70',5,x+16,216,x+55,153);
    b(c,x+42,208,7,36,ivory,3);
    pine(c,m+d*286,320,1.23);
  }
  for(let i=0;i<4;i++)b(c,m-178-i*16,270+i*11,356+i*32,10,i%2?'#8b8191':'#f4e5d8');
  b(c,0,314,w,146,f(c,314,146,'#f1e6f0','#9395b9'));
  const zx=m+74+48*walk,k=1.62+.62*walk;
  person(c,'enes',m-161,211,t,2.34,0,'mutlu',{waving:s.index<2});
  person(c,'zelda',zx,204+10*walk,t,k,0,'mutlu',{isMoving:walk>0&&walk<1,walkCycle:t*13});
  bag(c,zx+17*k,206+24*k,k*.21);
  snowfall(c,w,t);pill(c,m,37,'30 Aralık  •  17.00  •  Ders çıkışı',360);
}
function bus(c,s,w,t){
  const m=w/2;
  town(c,w,t*107,t);
  // Passing headlights and reflections through the bus windows.
  for(let j=0;j<3;j++){
    const x=(w+320)-(t*309+j*471)%(w+540);
    b(c,x,219,126,27,j===1?'#b65c5d':'#68839d',9);
    b(c,x+28,202,67,24,'#2d3954',9);
    light(c,x,230,42);b(c,x,224,14,6,ivory,3);b(c,x+113,223,12,6,'#ff6f61',2);
  }
  for(let i=0;i<w/204+2;i++){
    const x=i*204-t*231%204;
    pine(c,x,310,.97);line(c,navy,6,x+29,312,x+29,127,x+54,127);
    light(c,x+53,133,54);o(c,x+53,133,11,5,gold);
  }
  c.save();c.translate(0,Math.sin(t*4)*2);
  b(c,0,0,w,278,'#99d7ed33');
  b(c,0,0,w,64,'#293957');b(c,0,250,w,220,'#395070');
  for(let i=-2;i<=2;i++){
    const u=m+353*i;
    b(c,u-10,60,20,199,'#242d45');b(c,u-4,66,4,185,'#adc6d2');
    line(c,'#ffffff25',14,u+22,218,u+128,81);
    for(const d of [-1,1]){
      line(c,ink,7,u+78*d,31,u+78*d,80);
      line(c,'#ffbc4e',6,u+78*d,78,u+78*d-14,102,u+78*d+14,102,u+78*d,78);
    }
  }
  b(c,0,26,w,9,gold,4);b(c,0,250,w,10,'#a3c1cc');
  for(const d of [-1,1]){
    const x=m+d*102;
    b(c,x-96,190,192,188,'#192844',32);b(c,x-90,196,180,177,'#386b86',27);
    for(let i=0;i<8;i++)b(c,x-74+i*20,217,4,119,'#98cbd246',2);
    person(c,d<0?'enes':'zelda',x,245,t,d<0?2.54:2.33,d*.055,'mutlu');
  }
  bag(c,m+117,312,.59);
  for(const d of [-1,1])line(c,gold,10,m+261*d,28,m+261*d,352);
  c.restore();pill(c,m,46,'Düzce  •  Merkeze doğru',289);
}
function shop(c,u,i,on,t){
  const tint=['#165b60','#a5434f','#2a466d','#99604b'][i%4];
  b(c,u,156,414,166,tint);
  for(let j=0;j<3;j++){
    const x=u+12+j*134;
    b(c,x,191,123,123,navy,3);
    b(c,x+6,197,111,109,f(c,197,109,on?'#ffdc92':'#987d91',on?'#b65a53':'#413853'));
    b(c,x+56,196,5,114,tint);
    if(i%3===0){
      for(let k=0;k<4;k++){
        const u=x+11+k*25,v=284-k%3*13;
        b(c,u,v,22,308-v,['#4e6468','#b74449','#ecac66'][k%3],3);
        b(c,u+9,v,4,308-v,gold);
        for(const d of [-1,1])o(c,u+11+d*4,v-3,5,3,gold,d*-.56);
      }
    }else if(i%3===1){
      for(let row=0;row<2;row++){
        const y=303-row*43;
        for(let k=0;k<10;k++){
          const h=18+(k*17+j*11+row*5)%21;
          b(c,x+10+k*10,y-h,9,h,['#793347','#345562','#e1a469','#694a46'][(row+k+j)%4],2);
          b(c,x+11+k*10,y-h+3,7,2,ivory);
        }
        b(c,x+6,y,111,5,wood);
      }
    }else{
      b(c,x+7,285,110,22,wood);
      for(let k=0;k<3;k++){
        const u=x+24+k*36;
        b(c,u-14,267,28,18,'#ae624c',4);
        for(let d=-2;d<=2;d++)o(c,u+6*d,261,5,14,d%2?'#2a5141':'#4e7553',d*.51);
        for(let d=-1;d<=1;d++)o(c,u+7*d,250-5*Math.cos(d*2),6,6,d?'#cb3449':'#fff4bd');
      }
    }
    line(c,'#ffeedd41',5,x+17,257,x+51,204);
  }
  for(let j=0;j<18;j++)b(c,u+j*23,156,23,i%2?15:34,i%2||j%2?tint:'#fae5cd',7);
  b(c,u-3,151,420,10,'#ebf0fc',5);
  bulbs(c,u+6,158,402,22,16,on,t);
  if(i%2===0){
    for(let j=0;j<24;j++){
      const theta=j*Math.PI/12;
      o(c,u+208+25*Math.cos(theta),215+25*Math.sin(theta),8,11,j%2?'#225045':'#347460',theta);
      if(j%3===0)o(c,u+208+25*Math.cos(theta),215+25*Math.sin(theta),4,4,j%2?gold:'#fb4a55');
    }
    for(const d of [-1,1])o(c,u+208+d*10,239,13,7,'#df3443',-.34*d);
  }
}
function street(c,s,w,t){
  const p=s.g.player,a=s.age,reveal=s.scene==='reveal',end=4260;
  const q=reveal?ease(a/2.85):0;
  const left=reveal?s.startLeft*(1-q)+(end-w/2)*q:Math.round(s.g.camera.x);
  town(c,w,left*.29,t);
  c.save();c.translate(-left,0);
  for(let i=0;i<avenue.lights.length;i++){
    const x=avenue.lights[i],on=i<s.lit.length;
    if(x<left-280||x>left+w+280)continue;
    shop(c,x-202,i,on,t);
    pine(c,x+192,331,.91);
    bulbs(c,x-227,58,467,48,18,on,t);
    if(on){
      for(let j=0;j<12;j++)o(c,x+192+Math.sin(j*4)*(11+2*j),188+j*11,3,4,j%2?gold:'#ff6064');
      light(c,x+192,151,39);l(c,'★',x+192,151,28,gold);
    }
  }
  // Dükkan arka planını ön plandaki kaldırımdan ayır + boşluklarda koyu gece derinliği çiz
  b(c,left-4,150,w+8,174,'#1410283d');
  b(c,left-4,317,w+8,155,f(c,317,155,'#191b36','#080916'));
  for(let j=0;j<42;j++){
    const sx=left+(j*137+w-left%w)%w;
    o(c,sx,426+j*7%30,10+j%18,1.5,'#ffcf8642');
  }
  facade(c,end,Math.min(1,Math.max(0,(a-.86)*2))*Number(reveal),t);
  for(const platform of avenue.platforms){
    const {x,y,w:r,oneWay}=platform;
    if(x>left+w||x+r<left)continue;
    if(oneWay){
      // Havadaki platformlar: bordo dükkanlarla karışmayan sıcak altın-ahşap balkon stili
      b(c,x+3,y+6,r,21,'#09081788',7);
      b(c,x-2,y-2,r+4,24,'#1c1124',7);
      b(c,x,y,r,20,f(c,y,20,'#cc8247','#7b4227'),5);
      b(c,x,y,r,6,'#ffd978',4);
      b(c,x-1,y-6,r+2,8,'#f8fcff',5);
      b(c,x,y+1,r,2,'#6e3b24');
    }else{
      // Yürünen cadde kaldırımı: koyu konturlu arnavut kaldırımı + altın bordür + parlak kar
      b(c,x-3,y-2,r+6,474-y,'#0c0f22',7);
      b(c,x,y,r,470-y,f(c,y,115,'#4c567d','#212742'),5);
      for(let j=0;j<4;j++)for(let u=x+8+j%2*18;u<x+r-38;u+=44){
        b(c,u,y+18+j*22,38,17,'#95a5d428',3);
        b(c,u,y+33+j*22,38,2.5,'#0e122655',2);
      }
      b(c,x,y+10,6,460-y,'#c7d4f53b');
      b(c,x+r-6,y+10,6,460-y,'#090c1a75');
      b(c,x,y+6,r,6,'#e8be7d',3);
      b(c,x-1,y+12,r+2,4,'#11152b99',2);
      b(c,x-2,y-6,r+4,12,'#8da8d4',5);
      b(c,x,y-7,r,10,'#ffffff',5);
    }
  }
  for(const star of s.stars)if(!star.got){
    light(c,star.x,star.y,24);l(c,'✦',star.x,star.y,29,gold);
  }
  if(!reveal)drawHazards(c,s.hazards||[],t,left,w);
  for(const [i,u] of avenue.lights.entries()){
    if(u<left-30||u>left+w+30)continue;
    const v=avenue.platforms.find(r=>u>=r.x&&u<r.x+r.w).y;
    const on=i<s.lit.length;
    b(c,u-32,v-5,64,8,on?gold:'#da6580',4);
    if(!on){light(c,u,v-40,33);l(c,'✧',u,v-40+4*Math.sin(t*3),36,ivory)}
    else if(t-s.lit[i]<.84)l(c,'✦',u,v-49-135*(t-s.lit[i]),32,gold);
  }
  for(const d of s.flakes)if(!reveal)o(c,d.x,d.y,3,3,d.color);
  const k=p.displayScale||1,follower=s.friend;
  const zx=reveal?s.startX*(1-q)+(end+43)*q:p.x+p.w/2,zy=p.y+p.h;
  const ex=reveal?follower.x*(1-q)+(end-43)*q:follower.x;
  const ey=reveal?follower.y+(370-follower.y)*ease(a/.38):follower.y;
  const moving=reveal?q<1:Math.abs(p.vx)>12;
  const enesMoving=reveal?q<1:Boolean(follower.moving);
  const cycle=reveal?t*11:p.walkCycle;
  drawCharacterSprite(c,{charId:'enes',footX:ex,footY:ey,time:t,outfit:'december',expression:'mutlu',
    squashX:k,squashY:k,walkCycle:reveal?cycle:follower.cycle,onGround:reveal&&a>.38||follower.land,vy:reveal?0:(follower.vy||0),isMoving:enesMoving,facing:follower.dir});
  if(reveal)drawCharacterSprite(c,{charId:'zelda',footX:zx,footY:zy,time:t,outfit:'december',expression:'mutlu',
    squashX:k,squashY:k,walkCycle:cycle,isMoving:moving,facing:q===1?-1:1});
  else p.draw(c,t,'#ffebb4');
  bag(c,zx+19*k,zy-25*k,.225*k,.07*Math.sin(cycle));
  if(p.onGround&&(follower.land||reveal)&&Math.abs(zy-ey)<2&&zx>ex+55&&zx-ex<115){
    const mid=(ex+zx)/2;
    line(c,'#323849',11,ex+13*k,zy-39*k,mid-4,zy-27*k);
    line(c,'#503440',11,zx-13*k,zy-35*k,mid+4,zy-27*k);
    o(c,mid,zy-27*k,7,6,'#ffdab0');
  }
  if(!reveal){
    drawFloatingTexts(c,s.g.floatingTexts||[]);
    if(s.g.bubble){
      drawSpeechBubble(c,s.g.bubble,zx,p.y-28-106*(k-1),left,w,'zelda',114);
    }
  }
  c.restore();snowfall(c,w,t);
  if(!reveal)pill(c,w/2,90,(a<4?'Işıkları yak':'Düzce merkez')+'  •  '+s.lit.length+' / 8',251);
  if(reveal&&a>3.95){c.save();c.globalAlpha=ease((a-3.95)/.55);b(c,0,0,w,460,'#28172b');c.restore()}
}

function facade(c,m,on,t){
  b(c,m-288,36,576,334,'#352436',8);
  b(c,m-271,52,542,317,'#9b5548');
  b(c,m-263,127,526,237,'#311e30');
  for(const d of [-1,1]){
    const u=m+d*162;
    b(c,u-88,139,176,191,f(c,139,191,'#ffddaf','#b96851'));
    for(let j=0;j<3;j++){
      const x=u-53+j*53;
      line(c,wood,2,x,139,x,180);light(c,x,187,46);o(c,x,182,14,8,ivory);
      b(c,x-15,278,31,49,'#fff0cc',5);
    }
    b(c,u-81,266,162,12,wood,4);
    line(c,'#fff4db55',10,u-68,239,u+5,147);
    b(c,u-3,134,6,195,ink);
    pine(c,m+d*285,366,1.15);
  }
  b(c,m-62,139,124,226,'#573543');b(c,m-55,144,110,179,'#f99765');
  b(c,m-4,144,8,217,ink);b(c,m+14,230,6,48,gold,3);
  b(c,m-300,42,600,13,ivory,6);
  b(c,m-262,65,524,57,'#372330',6);
  if(on){
    c.save();c.globalAlpha=on;c.shadowColor='#ff8548';c.shadowBlur=14;
    l(c,'G U R M E D E N',m,95,34,'#ffedb5');c.restore();
  }
  bulbs(c,m-274,116,548,18,24,true,t);
}
function plant(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  for(let j=0;j<5;j++){
    const u=28*Math.sin(j*9),v=-133-j*15;
    line(c,'#704435',4,0,0,u,v);
    for(let i=0;i<9;i++){
      const d=i%2?1:-1;
      o(c,u*(1-i*.067)+d*(12+i),v+i*12,7,21,['#1c5141','#54773f','#2e6247'][i%3],d*.94);
    }
  }
  b(c,-25,-36,50,47,'#bd805f',8);o(c,0,-36,25,6,'#644336');c.restore();
}
function diningRoom(c,w,t){
  const m=w/2;
  b(c,0,0,w,460,f(c,0,370,'#f2c7ae','#cc967e'));
  b(c,0,0,w,88,f(c,0,88,'#795252','#bd8871'));
  for(const d of [-1,1]){
    line(c,'#fcdabe',6,m+166*d,86,m+w*d*.5,20);
    for(let i=0;i<3;i++){
      const x=m+d*(167+95*i),y=64-16*i;
      light(c,x,y,37);o(c,x,y,12,5,'#fff5d7');
    }
  }
  b(c,m-159,86,318,170,'#925c51');
  b(c,m-150,93,300,160,f(c,93,160,'#322f59','#b87480'));
  for(let i=0;i<37;i++)o(c,m-142+i*107%283,100+(i*27+t*19)%132,2,2,'#fffbdd');
  for(let i=-2;i<=2;i++)b(c,m+i*61,93,5,166,'#503547');
  for(const d of [-1,1]){
    const x=m+d*294;
    light(c,x,143,79);b(c,x-11,133,22,20,'#533838',3);
    for(let j=0;j<3;j++){
      const u=m+d*(38+j*132);
      b(c,u-38,202,76,90,'#f5e2cf',5);
      b(c,u-6,213,12,14,'#936653',2);
      line(c,'#33283a',7,u-37,260,u+40,321);
      b(c,u-62,251,124,13,wood,3);
    }
    plant(c,m+d*227,271,1.07);
  }
  plant(c,m-372,324,1.46);
  b(c,m+315,196,170,126,'#f5dcca',5);l(c,'KASA',m+359,217,16,wood);
  line(c,'#ffd595',6,m+326,230,m+345,289,m+383,233);
  b(c,m+308,189,199,12,wood,4);
  const colors=['#c47256','#93473b'];
  for(const d of [-1,1]){
    const x=m+126*d;
    b(c,x-83,181,166,146,'#ffebd0',16);
    person(c,d<0?'enes':'zelda',x,d<0?212:223,t,d<0?2.53:2.32,.035*d,'mutlu',{seatedAtTable:true});
  }
  b(c,0,267,w,201,f(c,267,196,...colors));
  for(let i=0;i<23;i++)o(c,i*83%w,273+i*13%172,24+i*4,1,'#5c2f303f');
  for(const d of [-1,1]){
    const x=m+d*149;
    for(let i=0;i<18;i++)o(c,x,302,108-5*i,26-i*1.26,i%2?'#b47b4b':'#865536');
    c.save();c.translate(x,294);c.rotate(-d*.055);
    b(c,-56,-17,112,36,wood,4);b(c,-55,-19,110,34,'#fff0cf',4);
    l(c,'SUSHI',0,-3,12,wood);c.restore();
  }
  bag(c,m+268,269,.54);
  for(const d of [-1,1]){
    const x=m+d*63;
    o(c,x,311,17,4,'#552c3a73');
    line(c,'#ffe7d4',2,x-12,276,x-8,307,x+8,307,x+12,276);
    b(c,x-8,290,16,15,'#f0edf05e',3);o(c,x,276,12,3,'#ffeee67a');
    o(c,x,291,9,2,'#f5ffff87');
  }
  o(c,m,303,28,7,'#56313a');o(c,m,299,24,6,gold);
  b(c,m-4,233,8,65,'#e7ad58');light(c,m,249,87);
  b(c,m-29,220,58,24,f(c,220,24,'#ffe695','#aa693b'),9);o(c,m,242,27,5,'#fff5c8');
}
export function evening(c,s,w,t){
  const a=s.age,stage=s.scene;
  if(stage==='campusExit')school(c,s,w,t);
  else if(stage==='bus')bus(c,s,w,t);
  else if(stage==='avenue'||stage==='reveal')street(c,s,w,t);
  else if(stage==='table'||stage==='gift'){
    diningRoom(c,w,t);
    if(stage==='gift'&&s.index>=2){
      const handoff=ease(((s.index-2)+Math.min(1,s.delay*1.3))/3);
      drawPhone(c,s,w/2-112+213*handoff,291, .15+.046*handoff,0);
    }
  }else drawFinale(c,s,w,t,diningRoom,facade);
  const lines=eveningChats[stage];
  if(lines){
    const [speaker,text]=lines[s.index];
    storyCard(c,w,460,{speaker,text},s.index,lines.length);
  }
  if(['campusExit','bus','avenue','table'].includes(stage)&&a<.42){
    c.save();c.globalAlpha=1-ease(a/.42);b(c,0,0,w,460,'#28172b');c.restore();
  }
}
