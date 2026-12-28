// Mayıs sahnelerinin ortak küçük Canvas çizimleri.
export function box(c,x,y,w,h,color,r=0) {
  c.fillStyle=color;
  if (!r) return c.fillRect(x,y,w,h);
  c.beginPath();
  c.roundRect(x,y,w,h,r);
  c.fill();
}

export function oval(c,x,y,w,h,color,angle=0) {
  c.fillStyle=color;
  c.beginPath();
  c.ellipse(x,y,w,h,angle,0,Math.PI*2);
  c.fill();
}

export function fade(c,y,h,top,bottom) {
  const g=c.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,top);
  g.addColorStop(1,bottom);
  return g;
}

export function glow(c,x,y,r,color) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);
  g.addColorStop(1,'transparent');
  box(c,x-r,y-r,r*2,r*2,g);
}

export function label(c,text,x,y,size,color,maxWidth=600) {
  c.fillStyle=color;
  c.font='800 '+size+'px Nunito, "Segoe UI", sans-serif';
  c.textBaseline='middle';
  c.textAlign='center';
  c.fillText(text,x,y,maxWidth);
}

export function flame(c,x,y,t) {
  const dx=Math.sin(t*9)*1.1;
  glow(c,x,y,46+Math.sin(t*10)*3,'#ffad39ad');
  oval(c,x+dx,y,4,8+dx,'#ff962f',dx*.16);
  oval(c,x,y+2,2.7,5,'#fffbd5');
}

export function planter(c,x,y,scale=1) {
  c.save();
  c.translate(x,y);
  c.scale(scale,scale);
  box(c,-20,-52,40,52,'#312438',5);
  box(c,-22,-52,44,4,'#db9d56');
  box(c,-21,-5,42,4,'#bc8052');
  for(let i=-7;i<=7;i++) {
    const dx=i*7, h=95-Math.abs(i)*9;
    c.beginPath();
    c.moveTo(0,-50);
    c.quadraticCurveTo(dx*.72,-58-h,dx,-h);
    c.quadraticCurveTo(dx*.65,-38-h,0,-50);
    c.fillStyle=['#426039','#83a244','#628135','#b0ba4f'][Math.abs(i)%4];
    c.fill();
  }
  c.restore();
}
