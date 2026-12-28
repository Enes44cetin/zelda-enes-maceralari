import {box,oval,fade,glow,label} from './may_art.js';
import {arm,sneaker} from './wardrobe.js';

function line(c,color,width,...pts){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();
  for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.stroke();
}
function dot(c,x,y,r,color){oval(c,x,y,r,r,color)}
function lantern(c,x,y,t){
  glow(c,x,y,49,'#ffad3ba6');
  box(c,x-9,y-13,18,27,'#43263b',4);
  box(c,x-6,y-10,12,19,fade(c,y-10,19,'#fffde2','#ffad38'),2);
  box(c,x-11,y-14,22,4,'#cd864e',2);
  oval(c,x,y-15,8,5,'#512e3b');
  dot(c,x,y-20,2.4,'#ffdd8e');
  glow(c,x,y,21+3*Math.sin(t*3+x),'#fff0aacc');
}

// Alt patika kıyıdan, üst patika ahşap basamaklardan geçer.
export function parkBridge(c,x,y,w,peak,t){
  c.save();c.translate(x,y);
  const mid=w/2, rise=y-peak;
  const arch=u=>-rise*Math.sin(Math.PI*u);
  c.lineJoin='round';
  // Kesme taş kemerin iç yüzü ve tek tek kilit taşları
  for(let i=0;i<25;i++){
    const a=i/25,b=(i+1)/25;
    const top=arch(a)+9,end=arch(b)+9;
    c.beginPath();c.moveTo(a*w,top);c.lineTo(b*w,end);
    c.lineTo(b*w-12*(2*b-1),end+30);c.lineTo(a*w-12*(2*a-1),top+30);c.closePath();
    c.fillStyle=i===12?'#d69362':['#965960','#a66b5c','#814554','#a46760'][i%4];
    c.fill();c.lineWidth=1.6;c.strokeStyle='#47283b';c.stroke();
    line(c,'#efac78',2,a*w,top+2,b*w,end+2);
    line(c,'#4f3047',7,b*w-12*(2*b-1),end+27,a*w-12*(2*a-1),top+27);
  }
  for(const d of [-1,1]){
    const base=mid+d*(mid-23);
    for(let j=0;j<3;j++){
      box(c,base-31,-39+j*13,62,13,'#402c44',3);
      box(c,base-29,-39+j*13,58,10,j===1?'#956065':'#b77865',2);
      box(c,base+d*(j%2?7:-8),-39+j*13,3,10,'#603c50');
    }
  }
  // Arka korkuluk ve zincire asılı ampuller
  for(let i=0;i<=14;i++){
    const u=i/14, px=u*w, py=arch(u);
    box(c,px-3,py-39,6,49,'#502839',2);
    box(c,px-2,py-38,2,45,'#d98a4c');
    if(i%2===0)box(c,px-5,py-45,10,15,'#804038',2);
  }
  for(const [dy,color,size] of [[-37,'#422133',8],[-40,'#f3a454',3],[-12,'#803836',5]]){
    c.beginPath();
    for(let i=0;i<=34;i++)c.lineTo(w*i/34,arch(i/34)+dy);
    c.lineWidth=size;c.strokeStyle=color;c.stroke();
  }
  for(let i=0;i<4;i++){
    const px=i*w/4,py=arch(i/4)-59;
    const ex=(i+1)*w/4,ey=arch((i+1)/4)-59;
    c.beginPath();c.moveTo(px,py);c.quadraticCurveTo((px+ex)/2,(py+ey)/2+32,ex,ey);
    c.strokeStyle='#492636';c.lineWidth=2;c.stroke();
    for(let k=1;k<5;k++){
      const u=k/5,bx=px+(ex-px)*u,by=py+(ey-py)*u+64*u*(1-u)+4;
      glow(c,bx,by,13,'#ffc452a6');oval(c,bx,by,3.2,4.6,k%2?'#ffffbc':'#ffb577');
    }
  }
  for(const u of [0,.25,.5,.75,1]){
    const px=u*w,py=arch(u);
    box(c,px-5,py-65,10,68,'#492839',3);
    box(c,px-3,py-65,3,64,'#b76341');
    if(u!==.5)lantern(c,px,py-68,t);
    else box(c,px-7,py-67,14,6,'#ffbb63',2);
  }
  for(let i=0;i<16;i++){
    const px=42+(i*127)%(w-84),py=-9+Math.sin(i+t)*6;
    dot(c,px,py,1.5,'#ffdf92');
  }
  c.restore();
}
export function bridgeWater(c,x,y,w,t){
  c.save();c.translate(x,y);
  const h=100;
  box(c,0,0,w,h,fade(c,0,h,'#17213b','#195474'));
  for(let i=0;i<72;i++){
    const px=(i*127)%w,py=(i*29)%94;
    oval(c,px+3*Math.cos(t+i),py,4+i%12,1.1,i%2?'#80cae261':'#5180bc85');
  }
  for(const u of [.08,.25,.5,.75,.92]){
    glow(c,u*w,32,52,u===.5?'#fff4bb4a':'#ffac435e');
    for(let j=0;j<12;j++){
      const dx=Math.sin(t*2+j*3.75+u*9);
      oval(c,u*w+dx*j,13+j*6,13+dx*5-j*.55,1.7,j%2?'#ffd179a8':'#fff1b98a');
    }
  }
  for(const d of [-1,1]){
    c.save();c.translate(d<0?w:0,0);c.scale(d,1);
    for(let i=0;i<12;i++){
      const py=12+i*8,px=14+Math.sin(i*2.6)*13, r=19+(i*7)%14;
      oval(c,px,py,r,12,'#302742');
      oval(c,px,py-4,r-2,8,'#755263');
      oval(c,px-6,py-7,r*.48,3,'#c07e63');
    }
    for(let j=0;j<11;j++){
      oval(c,33+j*4,82+Math.cos(j)*8,4,22,'#428978',Math.sin(j)*.8);
      oval(c,40+j*3,67+Math.sin(j)*6,4,2,j%2?'#ffb454':'#f69483');
    }
    c.restore();
  }
  // İnce kıyı yolu eski alt rotayı işaretler.
  box(c,0,0,w,10,'#523947');
  box(c,0,0,w,3,'#e7b778');
  for(let i=5;i<w;i+=28)box(c,i,2,2,8,'#392939');
  c.restore();
}
export function timberStep(c,p){
  const {x,y,w}=p;
  box(c,x-2,y-1,w+4,18,'#422636',5);
  box(c,x,y,w,13,fade(c,y,13,'#ffcd7f','#a05436'),3);
  for(let i=4;i<w-3;i+=22){
    box(c,x+i,y,1.7,12,'#673334');
    dot(c,x+i+5,y+7,1.5,'#6b3e3c');
    box(c,x+i+7,y+5,Math.min(w-i-7,12),1,'#ffe7af99');
  }
  box(c,x,y,w,2.5,'#ffe6ac',1);
}

// Birim portre: saç, kulak, yanak, göz kırpma, kıyafet ve aksesuarlar.
export function portrait(c,x,y,t,girl,hat,turn=true){
  c.save();c.translate(x,y);
  const hair=girl?'#533044':'#372938';
  if(girl){
    oval(c,-2,3,15,17,hair);
    oval(c,-12,10,6,10,hair,.35);
    oval(c,9,11,5,9,hair,-.24);
  }
  if(turn){
    oval(c,0,1,14,4,'#e39877');
    oval(c,0,0,12.5,13.4,fade(c,-12,24,'#ffddb4','#f3a083'));
    oval(c,0,0,11.6,12.4,'#ffdab2');
    for(const d of [-1,1]){
      oval(c,7*d,5,3,1.7,'#ef947b');
      oval(c,5*d,1,1.65,Math.cos(t*2.4+x)>.994?.27:2.5,'#332437');
      dot(c,5*d+.55,.2,.57,'#fff');
      oval(c,5*d,-3.6,2.5,.7,hair,d*.14);
    }
    c.beginPath();c.moveTo(-2.3,6);c.quadraticCurveTo(0,8.4,2.3,6);c.strokeStyle='#aa5247';c.lineWidth=1;c.stroke();
  }else oval(c,0,0,14,16,hair);
  oval(c,-5,-9,10,5.7,hair,-.48);
  oval(c,7,-9,8.5,6,hair,.64);
  if(girl){
    oval(c,-9,-8,5,1.3,'#945263',-.68);
    for(const d of [-1,1])oval(c,-11+2*d,-4,3,2,'#ffbe6a',d*.7);
    dot(c,-11,-4,1.6,'#fff3cf');
  }else for(let k=0;k<5;k++)dot(c,-10+5*k,-10-(k%3),4.7,hair);
  if(hat){
    oval(c,0,-12,14,9,'#f5a123');
    dot(c,-4,-21,4,'#ffdc80');
    box(c,-15,-13,30,7,'#ffd167',3);
    for(let x=-12;x<14;x+=4)box(c,x,-12,1,5,'#c7752c');
  }
  c.restore();
}
export function student(c,x,y,t,girl,dir,stride,phone,helped){
  const coat=phone?(girl?'#9d3a66':'#474b8f'):(girl?'#159986':'#c14438');
  const edge=phone?'#373057':girl?'#1c655d':'#853837';
  c.save();c.translate(x,y);c.scale(dir,1);c.lineCap=c.lineJoin='round';
  oval(c,0,0,17,4,'#32233d55');
  for(const d of [-1,1]){
    const foot=d*(4+stride),h=-3-Math.max(0,d*stride*.7);
    line(c,'#263452',6,d*4,-19,d*5,-11,foot,h);
    sneaker(c,foot,h,'#fff','#fff',0,1);
  }
  c.translate(0,-Math.abs(stride)*.28);
  box(c,-17,-40,13,24,phone?'#42314b':'#ae563a',5);
  box(c,-18,-29,10,10,'#e59455',3);
  box(c,-11,-43,23,26,fade(c,-43,26,coat,edge),6);
  box(c,-9,-21,19,3,coat);
  box(c,0,-40,2,20,'#ffefe0');
  line(c,'#40283c',3,-9,-42,-6,-31,-8,-25);
  box(c,-11,-44,23,7,girl?'#ffe185':'#98cfe7',3);
  arm(c,-9,-37,-11-stride*.4,-21,coat,edge,'#ffdbb8');
  arm(c,10,-37,15,phone?-34:helped?-50:-25,coat,edge,'#ffdbb8');
  if(phone){
    box(c,11,-44,10,15,'#16233d',2);box(c,12,-42,8,11,'#6be3ff',2);
    glow(c,14,-39,17,'#5fdaffc4');
  }else if(!helped){
    box(c,6,-34,12,15,'#ffebaf',1);
    box(c,8,-34,2,15,'#cc7543');
    box(c,11,-30,6,2,'#fff');
  }
  c.save();c.translate(phone?3:0,-54);c.rotate(phone ? .24 : .04*Math.sin(t*4));
  portrait(c,0,0,t,girl,!girl&&!phone);
  c.restore();c.restore();
}

export function knitter(c,x,y,t,turned,scale){
  c.save();c.translate(x,y);c.scale(scale,scale);
  c.lineCap=c.lineJoin='round';
  for(const d of [-1,1]){
    line(c,'#353457',7,d*6,-21,d*7,-11,d*8,-3);
    sneaker(c,d*8,-3,'#faf3df','#fff',0,d);
  }
  box(c,-13,-44,26,26,fade(c,-44,26,'#d980ac','#883e79'),6);
  box(c,-13,-23,26,4,'#ea94bb',2);
  portrait(c,0,-54,t,true,false,turned);
  const wave=turned?0:Math.sin(10*t)*2;
  box(c,-9,-32,18,18,'#ffc0cc',2);
  for(let i=-7;i<9;i+=3)line(c,'#e17fa0',1,i,-30,i+1,-25,i,-18);
  for(const d of [-1,1]){
    line(c,'#fce9ae',1.1,d*10,-27,-d*(6+wave),-41);
    arm(c,d*11,-39,d*9,-27,'#bc6099','#f9b8cb','#ffd5bb');
  }
  line(c,'#ef759d',.8,9,-22,15,-17,24,-24);
  dot(c,24,-24,6,'#ec709b');
  for(let i=-2;i<3;i++)oval(c,24,-24+i*1.6,5,.5,'#ffb5ca',-.4);
  c.restore();
}
export function parkBench(c,x,y,tall=false){
  c.save();c.translate(x,y);c.scale(tall?1:.24,tall?1:.24);
  for(const d of [-1,1]){
    box(c,d*172-10,-160,20,160,'#30273b',7);
    box(c,d*172-17,-8,34,9,'#322840',4);
  }
  for(let i=0;i<4;i++){
    const top=-172+i*30;
    box(c,-212,top,424,27,fade(c,top,26,'#dc8854','#793941'),5);
    box(c,-207,top+2,414,2,'#ffe4a6');
    for(const d of [-1,1])dot(c,d*172,top+13,4,'#ffc873');
  }
  box(c,-220,-58,440,18,'#602c35',6);
  box(c,-220,-62,440,9,'#f4a065',4);
  c.restore();
}

export function streetFinish(c,p,t=0){
  const {w,h,style}=p;
  c.save();c.translate(p.x,p.y);
  if(style==='wet_boulevard'){
    box(c,0,0,w,2,'#d9f9ff');
    box(c,0,10,w,4,'#17263866');
    for(let x=28;x<w-22;x+=62){
      const gold=x%124===28;
      for(let i=0;i<10;i++){
        const k=Math.sin(i*42+x+2*t);
        oval(c,x+k*6,19+i*5,10+6*k,1.25,gold?'#ffc47562':'#56d6ff75');
      }
    }
    if(w>180){
      box(c,w-61,4,44,10,'#344460',2);
      for(let x=w-58;x<w-19;x+=5)box(c,x,5,3,7,'#101b2e',1);
    }
  }else if(style==='autumn_campus_walk'){
    box(c,2,15,w-4,h-15,fade(c,15,h-15,'#d98c413d','#352337bb'));
    for(let x=8;x<w-28;x+=40){
      box(c,x+4,22,27,2,'#ffbf8155',1);
      box(c,x,5,1.5,10,'#66422e77');
      if(x%120===8){
        for(let j=-2;j<=2;j++)oval(c,x+6+j*3,0,2,5+j,'#789342',j*.55);
        dot(c,x+10,-4,2,'#ffcf54');
      }
    }
  }else if(style==='balcony_plat'){
    c.translate(0,p.bounceOffset||0);
    box(c,4,-24,w-8,3,'#d7c2aa',1);
    for(let x=18;x<w-34;x+=16)dot(c,x,-12,2.6,'#edb568');
    for(let x=w-34;x<w-10;x+=4){
      oval(c,x,-15,3,7,'#268162',Math.sin(x));
      dot(c,x,-18+3*Math.sin(x),3,x%8?'#ff829d':'#ffd276');
    }
    box(c,w-36,-11,24,3,'#ffad74',1);
    box(c,2,1,w-4,2,'#c7f5ff',1);
    for(let x=12;x<w-5;x+=24)dot(c,x,9,1.7,'#e8edf6');
  }else{
    const bench=style==='street_bench_plat';
    const base=p.supportY-p.y;
    for(const d of [1,-1]){
      c.save();c.translate(d===1?0:w,0);c.scale(d,1);
      const x=bench?17:12;
      // Üst kampüs kaldırımı sağ desteğin hemen altında.
      if(p.singlePost&&d===-1){c.restore();continue}
      line(c,'#263149',6,x,base,x,h-1,x+15,h-1,x,h+15);
      line(c,'#b1bdc7',1.6,x-2,h,x-2,base);
      box(c,x-7,base-5,14,5,'#233245',2);
      box(c,x-5,h+1,10,4,'#f4b45c',1);
      c.restore();
    }
    if(bench){
      box(c,1,0,w-2,h,fade(c,0,h,'#efac6e','#794033'),4);
      for(const y of [3,12]){
        box(c,4,y,w-8,2,'#ffdfa8',1);
        box(c,3,y+6,w-6,2,'#603840',1);
        for(const x of [12,w-12])dot(c,x,y+2,2,'#54323a');
      }
    }
  }
  c.restore();
}
