// Local units: shoulder centre at (0, 0), hips at y=25.
function line(c,color,width,...points) {
  c.strokeStyle=color;
  c.lineWidth=width;
  c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.stroke();
}
function patch(c,x,y,w,h,r,color) {
  c.fillStyle=color;
  c.beginPath();
  c.roundRect(x,y,w,h,r);
  c.fill();
}
function fabric(c,light,base,dark) {
  const g=c.createLinearGradient(-15,2,14,21);
  g.addColorStop(0,light);
  g.addColorStop(.48,base);
  g.addColorStop(1,dark);
  return g;
}

export function shirt(c,y,id,outfit,flow,flutter,t,moving,rim) {
  if(outfit==='december'){
    const z=id==='zelda',sleeve=z?'#4a3139':'#323847',edge=z?'#926261':'#b5bec7';
    c.save();c.translate(0,y);
    patch(c,-16,0,32,29,6,fabric(c,edge,sleeve,'#211e2a'));
    if(!z){
      c.save();c.clip();
      for(let i=-2;i<4;i++){
        line(c,'#ebeee771',4,i*10,0,i*10,31);
        line(c,'#e4e9ef68',4,-16,i*9,16,i*9);
        line(c,'#161727',1,-16,i*9+3,16,i*9+3);
      }
      c.restore();
      for(const d of [-1,1])patch(c,d*8-10,-4,20,12,6,'#fcf8f2');
      patch(c,-6,3,12,23,2,'#547ab0');
      line(c,'#eee1c8',1,0,4,0,26);
    }else{
      patch(c,-18,-3,36,10,5,'#a9a4a6');
      patch(c,-11,-3,16,10,3,'#fff2db');
      patch(c,4,-3,11,10,3,'#a52347');
      line(c,'#ffffff65',1,-13,5,12,5);
    }
    for(const d of [-1,1])line(c,edge,1,d*13,17,d*8,22);
    c.restore();return {sleeve,edge,tee:false};
  }
  const z=id==='zelda', cafe=outfit==='cafe', fest=outfit==='fest';
  const tee=fest || outfit==='park' || outfit==='gym';
  const light=fest?!z:z;
  const sleeve=tee?(light?'#fff9ef':z?'#a78b67':'#20212a'):
    cafe?(z?'#92909a':'#383944'):z?'#2564cc':'#252834';
  const edge=cafe?'#e0d7d0':z?'#a9ddff':'#7b869e';
  c.save();
  c.translate(0,y);
  c.lineCap=c.lineJoin='round';
  patch(c,-12,20,24,8,4,z?'#192849':'#222531');
  if(tee) {
    patch(c,-14,0,28,26,6,fabric(c,light?'#fff':z?'#d6b18b':'#484858',sleeve,light?'#d1d5e6':z?'#795740':'#10111b'));
    if(outfit==='gym'){
      line(c,'#b9d4db',5,-11,3,-8,7,-7,17);
      line(c,'#5c97b6',1,-10,14,-5,14);
    }
    if(fest && !z) {
      for(let j=5;j<25;j+=6)line(c,'#172239',1.45,-13,j,0,j+1,13,j-.2);
    }
    line(c,light?'#c3bbc0':'#ffffff4a',1.2,-6,2,-3,4,3,4,6,2);
    line(c,'#38344b40',1,-10,24,7,24,11,23);
  } else if(z || cafe) {
    patch(c,-11,1,22,24,5,cafe?'#24212a':fabric(c,'#fff','#fffdf8','#b8c4e1'));
    for(const side of [-1,1]) {
      c.save();
      c.scale(side,1);
      const wind=side*flow*5+Math.sin(t*8+side)*(moving?1:.3);
      const hem=26-Math.abs(flutter)*3-(moving?1:0);
      c.fillStyle=fabric(c,edge,sleeve,cafe?'#45404c':'#153d95');
      c.strokeStyle=edge;
      c.lineWidth=.85;
      c.beginPath();
      c.moveTo(6,0);
      c.quadraticCurveTo(18,-1,15,13);
      c.lineTo(16+wind,hem);
      c.quadraticCurveTo(10+wind,hem+1,6+wind*.3,hem-1);
      c.closePath();
      c.fill(); c.stroke();
      line(c,'#ffffff80',1,7,2,10,5,8,12);
      line(c,'#11183980',1.3,9+wind*.3,19,13+wind*.6,17);
      line(c,'#ffffff60',.8,9+wind*.3,20,13+wind*.6,18);
      c.restore();
    }
  } else {
    patch(c,-16,-3,32,12,6,fabric(c,'#646b80','#363845','#10121c'));
    patch(c,-15,1,30,25,7,fabric(c,'#50566b','#232633','#10121a'));
    patch(c,-14,23,28,4,2,'#131621');
    for(let x=-12;x<=12;x+=2)line(c,'#ffffff21',.65,x,24,x,26);
    patch(c,-10,14,20,9,3,'#303443');
    for(const s of [-1,1]){
      line(c,'#11141f',2,7*s,15,10*s,20);
      line(c,'#767d90',.65,6*s,15,9*s,20);
      line(c,'#80899c',1,14*s,2,8*s,5,4*s,4);
      const end=4*s+flow*6+Math.sin(t*9+s)*(moving?1.25:.32);
      const h=13+s*.9-flutter*3;
      c.beginPath(); c.moveTo(4*s,4);
      c.quadraticCurveTo(4*s+flow*1.8,9,end,h);
      c.strokeStyle='#e6e8f2'; c.lineWidth=1.15; c.stroke();
      line(c,'#afb6c7',1.85,end,h-.7,end,h+.65);
    }
  }
  if(outfit==='october'){
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      if(z){
        line(c,'#123b85',2,6,2,7,14,7+flow*d,24);
        line(c,'#8ccbff',1,6,1,7,13,7+flow*d,24);
        for(let j=0;j<3;j++)patch(c,7.4,7+6*j,1.8,1.8,1,'#ffe39b');
        line(c,'#f6f3e3',1.4,9,23,14+flow*d*4,23);
        line(c,'#679deb',1.2,9,21,14+flow*d*4,21);
      }else{
        line(c,'#8893a9',1,5,1,10,5,15,2);
        line(c,'#48526b',1,2,25,11,25);
      }
      c.restore();
    }
    if(!z){
      c.save(); c.translate(-9,10);c.scale(.45,.45);tinySeal(c,0,0,t);c.restore();
    }
  }
  line(c,rim,1.5,-15,8,-14,4,-10,1,-5,1);
  c.save();
  c.globalAlpha*=.5;
  line(c,rim,1,-14,9,-14,17,-13,21);
  line(c,rim,.85,10,2,14,4,14,8);
  c.restore();
  line(c,'#ffffff25',.9,-12,21,-7,22,-4,21);
  c.restore();
  return {sleeve,edge,tee};
}

export function hand(c,x,y,skin,side) {
  patch(c,x-3.3,y-3,6.6,7,3.2,'#bb7459');
  patch(c,x-3.3,y-3.5,6.6,6.7,3,skin);
  patch(c,x-side*3-1.4,y-2.6,2.9,4.2,1.4,skin);
}

export function arm(c,x,y,u,v,sleeve,cuff,skin,tee=false) {
  c.save();
  c.lineCap=c.lineJoin='round';
  const side=Math.sign(x), ex=(x+u)*.5+side*(u*side<10?6:2.5), ey=(y+v)*.5+2;
  const wx=u+(ex-u)*.24, wy=v+(ey-v)*.24;
  line(c,'#17223b66',9,x,y,ex,ey,wx,wy);
  line(c,tee?skin:sleeve,tee?5.9:8,x,y,ex,ey,wx,wy);
  if(tee) {
    const short=ey-4;
    line(c,sleeve,8.4,x,y,ex,short);
    line(c,'#45445255',.8,ex-3,short+3.7,ex+3,short+3.7);
  }
  line(c,'#ffffff35',1.5,x-2,y-1,ex-2,ey-2);
  if(!tee) {
    line(c,cuff,7.7,wx,wy,wx+(ex-wx)*.13,wy+(ey-wy)*.13);
    line(c,'#11163742',1.1,ex-2,ey,ex+2,ey-1);
  }
  hand(c,u,v,skin,side);
  c.restore();
}

export function sneaker(c,x,y,upper,sole,angle,f) {
  c.save(); c.translate(x,y); c.rotate(angle); c.scale(f,1);
  const pale=['#f8fafc','#ffffff','#fff'].includes(upper);
  patch(c,-7,-3,10,6,2,upper);
  patch(c,-6,-5,7,4,1.6,upper);
  patch(c,-1,-2.4,9,5,2.5,upper);
  patch(c,-7,.6,15.5,3,1.4,pale?'#efe4d5':sole);
  line(c,'#54597977',.85,-6,3,6,3,8,2);
  line(c,'#717e9b99',1.2,-6,-3,-4,-.4,0,-1);
  for(let i=0;i<2;i++)line(c,pale?'#a0aabe':'#fff',1,-1+i*2,-4+i,-2+i*2,-2+i);
  c.restore();
}

export function tinySeal(c,x,y,t) {
  c.save(); c.translate(x,y); c.rotate(.12*Math.sin(t*5));
  patch(c,-7,-6,14,12,6,'#f2f6ff');
  for(const d of [-1,1]){
    patch(c,d*4-1,-2,2,2,1,'#1d2637');
    patch(c,d*5-1,1,2,1.5,.7,'#ffa2a6');
    line(c,'#8093af',.55,2*d,2,8*d,1);
  }
  patch(c,-1.5,0,3,2,1,'#283040');
  c.restore();
}

export function seatedShirt(c,x,y,id,time,scale=1,outfit=null) {
  c.save();
  c.translate(x,y);
  c.scale(scale,scale);
  shirt(c,0,id,outfit,Math.sin(time*2)*.08,0,time,false,'#ccdbff');
  c.restore();
}
