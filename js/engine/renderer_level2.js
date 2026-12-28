import { drawAprilTree } from './renderer_level1.js';
import { box, oval, glow, fade, label, flame, planter } from './may_art.js';

function bay(c,w,cam,t,a) {
  const sky=fade(c,0,305,a.skyTop,a.skyBottom);
  sky.addColorStop(.54,a.skyMid);
  box(c,0,0,w,460,sky);
  const moon=w*.69-cam*.09;
  for(let i=0;i<w/9;i++) {
    const x=(i*173-cam*.05+w*3)%w;
    oval(c,x,23+i*41%165,1,1,'#ffedcc91');
  }
  glow(c,moon,98,108,'#fff3be6b');
  oval(c,moon,98,26,26,'#fff4cf');
  for(let i=0;i<9;i++) {
    const x=(i*287-cam*.12+6000)%(w+300)-150;
    const y=94+i*83%97;
    oval(c,x,y,108,7,'#a6c7e41c');
    oval(c,x+41,y-6,63,9,'#a6c7e41c');
  }
  for(let k=0;k<2;k++) {
    c.beginPath();
    c.moveTo(0,300);
    for(let x=0;x<=w+8;x+=8) {
      const u=x+cam*(.14+.08*k);
      c.lineTo(x,220+k*21+Math.sin(u/91)*18+Math.sin(u/35)*6+Math.cos(u/11)*2);
    }
    c.lineTo(w,300);
    c.fillStyle=k?a.hillNear:a.hillFar;
    c.fill();
  }
  const warm=a.warmGlow||0;
  for(let i=Math.floor(cam*.32/43);i<(cam*.32+w)/43+1;i++) {
    const x=i*43-cam*.32, y=264-(24+i*37%63)*(.26+warm);
    box(c,x,y,42,283-y,warm>.5?'#513752':'#162749');
    for(let j=0;j<6;j++) box(c,x+6+j%3*11,y+6+Math.floor(j/3)*10,5,5,(i+j)%3?'#ffcb8291':'#ffffff19');
  }
  box(c,0,277,w,183,fade(c,277,183,'#3778a1','#091935'));
  for(let i=0;i<53;i++) {
    const y=278+i*2.8;
    const x=moon+Math.sin(i*1.8+t*2)*(i*.8+3);
    box(c,x-15,y,30+i*.48,1.5,i%3?'#ffedb697':'#fff8dc45',1);
  }
  for(let j=0;j<4;j++) {
    const x=(j*428+179-cam*.45+4280)%1712-54;
    const y=289+j%2*17+Math.sin(t*1.9+j)*2;
    box(c,x-21,y,42,8,'#142443',[1,1,8,8]);
    box(c,x-9,y-9,18,9,'#ffe6b9',2);
    box(c,x-6,y-8,12,5,'#345780');
    box(c,x+11,y-25,1,25,'#e4d6bb');
    glow(c,x+11,y-25,12,'#ffad55');
  }
  for(let i=0;i<w/4;i++) {
    const x=(i*67+Math.sin(i+t)*7-cam*.62+5000)%(w+40)-23;
    box(c,x,278+i*53%159+Math.sin(t*2+i)*2,6+i%18,1.6,'#94deff58',1);
  }
  if(warm) {
    c.globalAlpha=warm;
    box(c,0,277,w,183,fade(c,277,183,'#754864','#312537'));
    for(let i=0;i<w/14;i++) {
      const x=(i*97-cam*.5+3000)%(w+10);
      box(c,x,280+i*19%86,8+i%15,2,'#ffc38442');
    }
    c.globalAlpha=1;
  }
}

function facade(c,x,y,width,city,lit) {
  const trim=city?'#6b3f53':'#243452';
  const wall=city?'#bb8274':'#536a86';
  box(c,x,y,width,372-y,wall,5);
  for(let j=y+5;j<368;j+=12) box(c,x,j,width,2,'#180e2b24');
  box(c,x-10,y-8,width+20,14,trim,5);
  box(c,x-7,y-7,width+14,3,city?'#efbc88':'#97a8c2');
  const n=Math.floor(width/80);
  for(let i=0;i<n;i++) {
    const cx=x+(i+.5)*width/n;
    for(let wy=y+18;wy<320;wy+=89) {
      const light=lit && (city || i%3!==1);
      box(c,cx-27,wy-4,54,62,trim,4);
      box(c,cx-23,wy,46,54,light?fade(c,wy,54,'#ffce81','#bc6b64'):'#1a2848',3);
      box(c,cx-1,wy,3,54,trim);
      box(c,cx-23,wy+16,46,3,trim);
      box(c,cx-19,wy+3,4,47,'#fff6d730');
      box(c,cx-31,wy+54,62,5,'#c0a59c',2);
      if(i%2===0) {
        box(c,cx-20,wy+47,40,7,'#884859',2);
        for(let k=0;k<8;k++) oval(c,cx-17+k*5,wy+44+Math.sin(k)*2,4,4,k%3?'#336561':'#fa99a7');
      }
    }
  }
  for(const px of [x+5,x+width-15]) box(c,px,y+8,10,364-y,trim);
  box(c,x,351,width,21,trim);
}

function board(c,x,y,text) {
  box(c,x-4,y,8,372-y,'#694753');
  box(c,x-71,y,142,32,'#f8d4a0',6);
  box(c,x-68,y+3,136,26,'#214663',4);
  label(c,text,x,y+17,14,'#fff2d6',129);
}

export function drawMayWorld(c,g,a) {
  const {viewW:w,elapsed:t,blackoutActive:dark}=g;
  const cam=Math.round(g.camera.x);
  c.save();
  bay(c,w,cam,t,a);
  c.translate(-cam,0);
  const visible=(x,r)=>x+r>cam && x-r<cam+w;

  if(visible(2270,800)) {
    for(let x=1600;x<2940;x+=74) oval(c,x,369,58,29+x%17,'#183a47');
    facade(c,1720,181,311,false,!dark);
    facade(c,2124,135,304,false,!dark);
    facade(c,2430,105,257,false,!dark);
    facade(c,2692,178,220,false,!dark);
    box(c,2422,188,278,9,'#233956');
    for(let i=0;i<23;i++) box(c,2431+i*12,166,3,23,'#243451');
    box(c,2425,164,272,4,'#8691a2');
    for(let x=2400;x<2730;x+=48) oval(c,x,365,35,15,'#215454');
  }
  if(visible(2940,150)) board(c,2960,162,'AKÇAKOCA  →');
  if(visible(3750,270)) {
    facade(c,3650,174,249,true,true);

  }
  if(visible(4220,240)) facade(c,4064,111,317,true,true);
  for(const x of [52,555,825,1180,1580,2067,2350,2691,2860,3606,3890,4101,4372,4494,4902]) {
    if(!visible(x,95)) continue;
    c.save();
    c.translate(x,372);
    const scale=1.04+(x%17)/26;
    c.scale(scale,scale);
    c.translate(-x,-372);
    drawAprilTree(c,x,372,t);
    c.restore();
  }
  if(visible(410,100)) board(c,410,186,'KARASU  •  SAHİL');
  if(visible(3570,100)) board(c,3570,172,'DÜZCE  •  4 MAYIS');
  for(const p of g.platforms) {
    if(!visible(p.x,p.w)) continue;
    if(p.style==='pier'||p.style==='balcony') {
      for(const x of [p.x+11,p.x+p.w-21]) {
        box(c,x,p.y+8,10,391-p.y,'#442f43');
        box(c,x+1,p.y+11,3,362-p.y,'#a5705c');
        box(c,x-2,p.y+23,14,7,'#d5a571',2);
      }
    }
  }
  c.restore();
}

export function drawMayDetails(c,g) {
  const t=g.elapsed,cam=g.camera.x;
  c.save();
  if(cam+g.viewW>4490) {
    planter(c,4830,372,.81);
    for (const x of [4529,4731]) {
      for(const d of [0,9]) {
        c.beginPath();
        c.moveTo(x+4+d,290);
        c.lineTo(x+24+d,256);
        c.lineWidth=5;
        c.strokeStyle='#fff9cf55';
        c.stroke();
      }
    }
    box(c,4729,304,95,5,'#733c45');
    for(let i=0;i<4;i++) {
      box(c,4736+22*i,292,16,12,'#693537',3);
      box(c,4736+22*i,295,16,3,'#f2bb82');
      oval(c,4744+22*i,290,3,3,'#ff6b73');
    }
    for(let i=0;i<12;i++) oval(c,4520+i*28,163,2,2,'#ffde93');
  }
  for(const p of g.platforms) {
    if(p.oneWay||p.x+p.w<cam||p.x>cam+g.viewW) continue;
    for(let x=p.x+15;x<p.x+p.w-20;x+=42) {
      const phase=(t*1.5+x*.127)%1;
      box(c,x,376,15+Math.sin(x)*5,2,'#fff4ca80');
      if(x<3100) {
        c.globalAlpha=1-phase;
        oval(c,x,373,phase*10,1.5,'#c6edff');
        oval(c,x+4,371-Math.sin(phase*3)*5,1,1.6,'#c6edff');
        c.globalAlpha=1;
      }
    }
  }
  for(const print of g.birthday.prints) {
    c.globalAlpha=Math.min(1,print.life*2);
    oval(c,print.x,print.y,6,2.2,'#704632',print.angle);
  }
  c.globalAlpha=1;
  if(g.blackoutAmount>.05) {
    const p=g.player,x=p.x+p.w/2+p.facing*22,y=p.y+p.h-32;
    c.globalAlpha=g.blackoutAmount;
    box(c,x-3,y-11,6,15,'#ffedc2',2);
    oval(c,x,y+3,8,2,'#d5975d');
    flame(c,x,y-16,t);
  }
  c.restore();
}
