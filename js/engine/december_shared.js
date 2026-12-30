import {box as b,oval as o,fade as f,label as l} from './may_art.js';
import {drawCharacterSprite} from './player.js';
const ink='#312942',ivory='#fff7e6',gold='#ffd478';
function line(c,color,size,...pts){
  c.strokeStyle=color;c.lineWidth=size;c.beginPath();
  for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.stroke();
}
let glowSprite = null;
function getGlowSprite(){
  if(glowSprite)return glowSprite;
  const cv=document.createElement('canvas');
  cv.width=cv.height=128;
  const g=cv.getContext('2d');
  const grad=g.createRadialGradient(64,64,0,64,64,64);
  grad.addColorStop(0,'#ffefb8cc');grad.addColorStop(1,'#ffbb7000');
  g.fillStyle=grad;g.fillRect(0,0,128,128);
  return (glowSprite=cv);
}
function light(c,x,y,r){
  if(r<=0)return;
  c.drawImage(getGlowSprite(),x-r,y-r,2*r,2*r);
}
function pill(c,x,y,label,width=306){
  b(c,x-width/2,y-21,width,42,'#282039ec',21);l(c,label,x,y,18,ivory,width-18);
}
let pineSprite = null;
function getPineSprite(){
  if(pineSprite)return pineSprite;
  const cv=document.createElement('canvas');
  cv.width=256;cv.height=464;
  const g=cv.getContext('2d');
  g.scale(2,2);
  g.translate(64,224);
  b(g,-6,-90,12,93,'#57415a');
  for(let j=0;j<4;j++){
    const v=-46-j*33,r=57-j*10;
    for(const [dy,col] of [[10,'#223f59'],[3,'#35717a'],[-5,'#b4d3e7'],[-11,'#f2fcff']]){
      g.beginPath();g.moveTo(0,v-60+dy);
      g.quadraticCurveTo(r*.36,v-13+dy,r,v+dy);
      for(let i=0;i<5;i++)g.quadraticCurveTo(r*(.8-i*.4),v+15+dy+(i%2)*4,r*(.6-i*.4),v+dy);
      g.closePath();g.fillStyle=col;g.fill();
    }
  }
  return (pineSprite=cv);
}
function pine(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  c.drawImage(getPineSprite(),-64,-224,128,232);
  c.restore();
}
const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
function person(c,id,x,y,t,k,angle,face,pose={}){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k);
  drawCharacterSprite(c,{charId:id,footX:0,footY:45,time:t,outfit:'december',expression:face,
    facing:id==='enes'?1:-1,...pose});
  c.restore();
}
function snowfall(c,w,t){
  c.fillStyle='#ffffffa6';
  c.beginPath();
  for(let i=0;i<69;i++){
    const k=1+i%3;
    const sx=(i*103+t*9*k)%w,sy=(i*67+t*k*16)%460;
    c.moveTo(sx+k,sy);c.arc(sx,sy,k,0,Math.PI*2);
  }
  c.fill();
}
function redBag(c){
  for(const dx of [-8,8]){
    c.beginPath();c.moveTo(-42+dx,-25);c.quadraticCurveTo(-9+dx,-181,32+dx,-25);
    c.lineWidth=10;c.strokeStyle='#ac1638';c.stroke();
    c.lineWidth=2;c.strokeStyle='#ff7580';c.stroke();
  }
  c.beginPath();c.moveTo(-55,-36);c.quadraticCurveTo(0,-15,55,-36);
  c.lineTo(73,40);c.quadraticCurveTo(77,56,59,56);
  c.lineTo(-61,56);c.quadraticCurveTo(-79,55,-73,36);c.closePath();
  c.fillStyle=f(c,-37,94,'#ff4354','#9c1033');c.fill();
  c.strokeStyle='#841336';c.lineWidth=3;c.stroke();
  for(const d of [-1,1]){
    line(c,'#941334',12,36*d,-37,47*d,41);
    line(c,'#ee3549',8,35*d,-37,46*d,38);
    for(const y of [-14,26]){
      b(c,(y<0?38:44)*d-8,y,16,12,'#fff3de',2);
      b(c,(y<0?38:44)*d-6,y+2,12,8,'#ad1933',2);
    }
    for(let j=0;j<3;j++)o(c,(36+j*3)*d,-29+j*22,2,2,ivory);
  }
  line(c,'#ff696a',2,-23,-21,0,-18,23,-21);
}

export {line,light,pill,pine,ease,person,snowfall,redBag,ink,ivory,gold};
