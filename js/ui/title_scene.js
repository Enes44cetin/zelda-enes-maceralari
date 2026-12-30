import { box, oval, fade, label } from '../engine/may_art.js';
import { drawAprilTree } from '../engine/renderer_level1.js';
import { drawCharacterSprite } from '../engine/player.js';

// Tam ekran, 60 FPS yaşayan Açılış Ekranı illüstrasyonu (mobil yatay 360-430px öncelikli):
// - Gün batımı mor/turuncu/lacivert gökyüzü, parlayan yıldızlar, gölgeli bulutlar,
//   yükselen kırmızı kalpli balonlar, yumuşak ateşböcekleri ve 5-6 sn'de bir kayan yıldız / uçak!
// - Alt tepede yan yana duran gerçek yüz fotoğraflı Zelda & Enes (arada birbirine dönüp gülümser
//   ve tepelerinden minik kalpler yükselir).
// - Hafif otomatik nefes alma + ince dokunma/fare parallax derinliği (dpr <= 2).

export class TitleSceneController {
  constructor(canvas) {
    this.canvas = canvas;
    this.replyUntil = 0;
    this.replies = [0, 0];
    canvas.parentElement.addEventListener('click', e => {
      if (!this.pair || e.target.closest('button')) return;
      const bounds = canvas.getBoundingClientRect();
      const {centerX, footY, charScale} = this.pair;
      const dx = (e.clientX - bounds.left - centerX) / charScale;
      const dy = (footY - e.clientY + bounds.top) / charScale;
      if (Math.abs(dx) > 76 || dy < 0 || dy > 116) return;
      this.speaker = dx < 0 ? 0 : 1;
      const lines = [['askımm hadi başlaaa 💛','heeee ne varrr 😝'], ['olm ben napıyom burda 😂','eşek ederimm ⭐']];
      this.reply = lines[this.speaker][this.replies[this.speaker]++ % 2];
      this.replyUntil = this.elapsed + 2.2;
    });
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.rafId = null;
    this.running = false;
    this.prevTime = 0;
    this.elapsed = 0;

    // İnce dokunma/fare parallax hedefi (-1..1)
    this.targetPX = 0;
    this.targetPY = 0;
    this.px = 0;
    this.py = 0;

    this.stars = Array.from({ length: 44 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.56,
      r: 0.9 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
      speed: 1.4 + Math.random() * 2.2,
    }));

    this.clouds = Array.from({ length: 5 }, (_, i) => ({
      x: i * 0.24 + Math.random() * 0.08,
      y: 0.14 + (i % 3) * 0.11,
      scale: 0.72 + (i % 3) * 0.18,
      speed: 0.008 + (i % 3) * 0.003,
    }));

    this.balloons = Array.from({ length: 5 }, (_, i) => ({
      x: 0.1 + i * 0.2 + (Math.random() - 0.5) * 0.06,
      y: 0.25 + Math.random() * 0.75,
      size: 9 + (i % 3) * 2.5,
      speedY: 0.026 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
    }));

    this.fireflies = Array.from({ length: 18 }, (_, i) => ({
      x: Math.random(),
      y: 0.52 + Math.random() * 0.4,
      phase: i * 1.4 + Math.random(),
      speed: 0.9 + Math.random() * 1.1,
    }));

    // Kayan yıldız / arada minik uçak döngüsü (5-6 saniyede bir)
    this.skyEvent = {
      timer: 2.2,
      active: false,
      isPlane: false,
      progress: 0,
      count: 0,
      startY: 0.16,
    };

    // Zelda & Enes arası yükselen minik kalpler
    this.coupleHearts = [];
    this.heartSpawnTimer = 0.8;

    this.viewW = window.innerWidth || 800;
    this.viewH = window.innerHeight || 400;
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('orientationchange', this._onResize, { passive: true });

    this._onPointerMove = (e) => {
      if (!this.running) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      this.targetPX = ((e.clientX / w) - 0.5) * 2;
      this.targetPY = ((e.clientY / h) - 0.5) * 2;
    };
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
  }

  _getDpr() {
    return Math.min(window.devicePixelRatio || 1, this.viewH <= 480 ? 1.5 : 2);
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.viewW = w;
    this.viewH = h;
    const dpr = this._getDpr();
    const targetW = Math.round(w * dpr);
    const targetH = Math.round(h * dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      if (targetW > 0 && targetH > 0) this._render();
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.resize();
    this.prevTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.prevTime) / 1000));
      this.prevTime = now;
      this.elapsed += dt;
      this._update(dt);
      this._render();
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _update(dt) {
    // Otomatik hafif nefes alan + pointer destekli parallax
    const autoX = Math.sin(this.elapsed * 0.45) * 0.35;
    const autoY = Math.cos(this.elapsed * 0.35) * 0.2;
    this.px += ((this.targetPX * 0.6 + autoX) - this.px) * Math.min(1, dt * 2.5);
    this.py += ((this.targetPY * 0.4 + autoY) - this.py) * Math.min(1, dt * 2.5);

    for (const c of this.clouds) {
      c.x += c.speed * dt;
      if (c.x > 1.18) c.x = -0.18;
    }

    for (const b of this.balloons) {
      b.y -= b.speedY * dt;
      if (b.y < -0.12) {
        b.y = 1.08;
        b.x = 0.08 + Math.random() * 0.84;
      }
    }

    // 5-6 saniyede bir kayan yıldız (her 4.'te minik uçak sürprizi!)
    const se = this.skyEvent;
    if (se.active) {
      se.progress += dt * (se.isPlane ? 0.22 : 1.05);
      if (se.progress >= 1.15) {
        se.active = false;
        se.timer = 4.6 + Math.random() * 2.0;
      }
    } else {
      se.timer -= dt;
      if (se.timer <= 0) {
        se.count += 1;
        se.active = true;
        se.isPlane = se.count % 4 === 0;
        se.progress = 0;
        se.startY = 0.12 + Math.random() * 0.16;
      }
    }

    // Zelda & Enes gülümseme anlarında minik kalpler yükselsin
    const smileCycle = this.elapsed % 5.4;
    const isSmilingAtEachOther = smileCycle > 2.2 && smileCycle < 4.5;
    if (isSmilingAtEachOther) {
      this.heartSpawnTimer -= dt;
      if (this.heartSpawnTimer <= 0) {
        this.heartSpawnTimer = 0.62;
        this.coupleHearts.push({
          ox: (Math.random() - 0.5) * 34,
          oy: 0,
          vy: -26 - Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
          size: 7 + Math.random() * 3.5,
          color: Math.random() > 0.45 ? '#ff7aa8' : '#7dd3fc',
          life: 1.8,
          maxLife: 1.8,
        });
      }
    }
    for (let i = this.coupleHearts.length - 1; i >= 0; i--) {
      const h = this.coupleHearts[i];
      h.oy += h.vy * dt;
      h.life -= dt;
      if (h.life <= 0) this.coupleHearts.splice(i, 1);
    }
  }

  _render() {
    const ctx = this.ctx;
    const dpr = this._getDpr();
    const w = this.viewW;
    const h = this.viewH;

    const t = this.elapsed;
    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Sıcak gün batımı-akşamüstü gökyüzü (lacivert-mor -> gül -> turuncu -> yumuşak şeftali)
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#1e224e');
    sky.addColorStop(0.28, '#4c3e78');
    sky.addColorStop(0.56, '#c46c86');
    sky.addColorStop(0.8, '#f59e78');
    sky.addColorStop(1, '#ffd09f');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Ufukta yumuşak parlayan gün batımı güneşi
    const sunX = w * 0.56 - this.px * 12;
    const sunY = h * 0.49 - this.py * 6;
    const sunR = Math.max(w, h) * 0.34;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, sunR);
    sunGlow.addColorStop(0, 'rgba(255, 245, 206, 0.78)');
    sunGlow.addColorStop(0.35, 'rgba(255, 198, 134, 0.36)');
    sunGlow.addColorStop(1, 'rgba(255, 160, 120, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h);

    // 2. Tek tek ışıldayan yıldızlar (üst gökyüzünde)
    for (const st of this.stars) {
      const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * st.speed + st.phase));
      const sx = st.x * w - this.px * 6;
      const sy = st.y * h - this.py * 4;
      ctx.fillStyle = `rgba(255, 250, 232, ${(tw * 0.9).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Kayan yıldız (veya arada minik SkyView uçağı!)
    if (this.skyEvent.active) {
      this._drawSkyEvent(ctx, w, h, t);
    }

    // 4. Yavaşça süzülen pastel bulutlar
    for (const c of this.clouds) {
      const cx = c.x * w - this.px * 14;
      const cy = c.y * h - this.py * 6;
      this._drawPastelCloud(ctx, cx, cy, c.scale * (h < 420 ? 0.82 : 1));
    }

    // 5. Gökyüzüne havalanan birkaç kırmızı kalpli balon
    for (const b of this.balloons) {
      const bx = b.x * w + Math.sin(t * 1.4 + b.phase) * 10 - this.px * 18;
      const by = b.y * h;
      this._drawFloatingHeartBalloon(ctx, bx, by, b.size * (h < 420 ? 0.86 : 1));
    }

    const shore = h * .61;
    const unit = h / 320;
    oval(ctx,sunX,sunY,h*.088,h*.088,'#fff4c5');
    for (let layer=0;layer<3;layer++) {
      ctx.beginPath();
      ctx.moveTo(0,shore+1);
      for (let i=0;i<=100;i++) {
        const x=i/100;
        const ridge=Math.sin(x*17+layer+this.px*.18)+.36*Math.sin(x*39+layer);
        ctx.lineTo(w*x, shore-h*(.08-layer*.035+Math.abs(.56-x)*.28+.031*ridge));
      }
      ctx.lineTo(w,shore+1);
      ctx.fillStyle=['#d68aa1','#a07399','#665782'][layer];
      ctx.fill();
    }
    for (let i=0;i<42;i++) {
      const x=w*(i/42), y=shore-(6+4*Math.sin(i*7)+i%4)*unit;
      if (Math.abs(x-sunX)<w*.08) continue;
      box(ctx,x,y,10*unit,shore-y,'#57466b');
      oval(ctx,x+4*unit,y+2*unit,unit,unit,'#ffdc85');
    }
    box(ctx,0,shore,w,h-shore,fade(ctx,shore,h*.28,'#ffb49c','#7179ac'));
    for(let i=0;i<44;i++){
      const x=sunX+unit*(Math.sin(i*7.1)*i*2+Math.cos(t+i)*6);
      box(ctx,x-10*unit,shore+(i*13%67)*unit,(17+10*Math.cos(i+t))*unit,1.5*unit,'#fff3b5ac',unit);
    }
    const centerX=w*.741, footY=h*.867, charScale=Math.min(h/239,w/410);
    this.pair={centerX,footY,charScale};
    oval(ctx,w*.79,h*1.18,w*.82,h*.44,fade(ctx,h*.74,h*.26,'#a7c86b','#326963'));
    for (const [x,y,scale] of [[.022,.96,1.38],[.997,.83,1.22],[.93,.81,.53]]) {
      ctx.save();
      ctx.translate(w*x,h*y);
      ctx.scale(unit*scale,unit*scale);
      ctx.translate(-110,0);
      drawAprilTree(ctx,110,0,t);
      ctx.restore();
    }
    for(let i=0;i<100;i++){
      const x=w*((i*37)%101)/101, y=h*(.79+.23*Math.abs(x/w-.8)**2+(i*17%23)*.01);
      if (Math.abs(x-centerX)<70*charScale && y<footY+10*unit) continue;
      oval(ctx,x,y,unit*1.5,unit*4,'#42765a',Math.sin(i+t*.5));
      if(i%3===0) oval(ctx,x,y-4*unit,unit*3,unit*2,['#fff3cf','#ff9eae','#ffcf5a'][i%5%3]);
    }
    for (const [i,charId] of ['zelda','enes'].entries()){
      const talking=t<this.replyUntil && this.speaker===i;
      ctx.save();
      ctx.translate(centerX+(i?36:-36)*charScale,footY);
      ctx.scale(charScale,charScale);
      drawCharacterSprite(ctx,{charId,expression:talking || t%5.4>2.2?'mutlu':'normal',
        footX:0,footY:0,facing:i?-1:1,time:t+i*.7,onGround:true,waving:talking,showHeart:talking});
      ctx.restore();
    }
    if(t<this.replyUntil){
      const x=centerX+(this.speaker?1:-1)*charScale*20, y=footY-134*charScale;
      const width=Math.min(w*.33,162*charScale);
      box(ctx,x-width/2,y-13*charScale,width,26*charScale,'#fff8e9',13*charScale);
      label(ctx,this.reply,x,y,11*charScale,'#533450',width-12);
    }

    // Aralarından süzülen minik pastel kalpler
    for (const ch of this.coupleHearts) {
      const a = Math.max(0, Math.min(1, ch.life / ch.maxLife));
      const hx = centerX + ch.ox * charScale + Math.sin(t * 3 + ch.phase) * 5;
      const hy = footY - 82 * charScale + ch.oy * charScale;
      this._drawMiniHeart(ctx, hx, hy, ch.size * charScale, ch.color, a);
    }

    // 9. Yumuşak altın ateşböcekleri
    for (const f of this.fireflies) {
      const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * f.speed * 2.2 + f.phase));
      const fx = f.x * w + Math.sin(t * f.speed + f.phase) * 14 - this.px * 20;
      const fy = f.y * h + Math.cos(t * f.speed * 0.8 + f.phase) * 8;
      ctx.fillStyle = `rgba(255, 240, 170, ${(pulse * 0.34).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 252, 224, ${(pulse * 0.9).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawPastelCloud(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255, 220, 206, 0.26)';
    ctx.beginPath();
    ctx.arc(0, 4, 22, 0, Math.PI * 2);
    ctx.arc(24, -4, 28, 0, Math.PI * 2);
    ctx.arc(52, 3, 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 242, 232, 0.42)';
    ctx.beginPath();
    ctx.arc(2, 0, 19, 0, Math.PI * 2);
    ctx.arc(24, -7, 24, 0, Math.PI * 2);
    ctx.arc(48, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _drawFloatingHeartBalloon(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = 'rgba(255, 240, 235, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.9);
    ctx.quadraticCurveTo(3, size * 1.9, -2, size * 2.8);
    ctx.stroke();

    ctx.fillStyle = 'rgba(239, 68, 102, 0.84)';
    ctx.strokeStyle = 'rgba(255, 240, 244, 0.72)';
    ctx.lineWidth = 1.2;
    const s = size * 0.85;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.2, s * 0.1, -s * 1.15, -s * 0.85, -s * 0.48, -s * 0.85);
    ctx.bezierCurveTo(-s * 0.14, -s * 0.85, 0, -s * 0.52, 0, -s * 0.35);
    ctx.bezierCurveTo(0, -s * 0.52, s * 0.14, -s * 0.85, s * 0.48, -s * 0.85);
    ctx.bezierCurveTo(s * 1.15, -s * 0.85, s * 1.2, s * 0.1, 0, s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawMiniHeart(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    const s = size * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(-s * 1.35, 0, -s * 1.25, -s, -s * 0.55, -s);
    ctx.bezierCurveTo(-s * 0.15, -s, 0, -s * 0.6, 0, -s * 0.42);
    ctx.bezierCurveTo(0, -s * 0.6, s * 0.15, -s, s * 0.55, -s);
    ctx.bezierCurveTo(s * 1.25, -s, s * 1.35, 0, 0, s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  _drawSkyEvent(ctx, w, h, t) {
    const se = this.skyEvent;
    ctx.save();
    const x = -50 + se.progress * (w + 100);
    const y = se.startY * h + se.progress * (se.isPlane ? h * 0.08 : h * 0.18);

    if (se.isPlane) {
      // Arada bir geçen sevimli küçük SkyView uçak silüeti!
      const trail = ctx.createLinearGradient(x - 78, y - 6, x, y);
      trail.addColorStop(0, 'rgba(255, 255, 255, 0)');
      trail.addColorStop(1, 'rgba(255, 245, 238, 0.52)');
      ctx.strokeStyle = trail;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 78, y - 6);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.translate(x, y);
      ctx.rotate(0.06);
      ctx.fillStyle = 'rgba(255, 250, 245, 0.9)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-1, -1);
      ctx.lineTo(-5, -7.5);
      ctx.lineTo(2, -1);
      ctx.moveTo(-1, 1);
      ctx.lineTo(-5, 7.5);
      ctx.lineTo(2, 1);
      ctx.fill();

      const blink = Math.floor(t * 8) % 2 === 0;
      ctx.fillStyle = blink ? '#ff5a67' : '#ffffff';
      ctx.beginPath();
      ctx.arc(-4, -6.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // İnce parlayan kayan yıldız
      const alpha = Math.sin(Math.min(1, se.progress) * Math.PI);
      ctx.globalAlpha = Math.max(0, alpha);
      const grad = ctx.createLinearGradient(x - 86, y - 24, x, y);
      grad.addColorStop(0, 'rgba(255, 252, 224, 0)');
      grad.addColorStop(1, 'rgba(255, 252, 232, 0.95)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 86, y - 24);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.fillStyle = '#fffdf0';
      ctx.beginPath();
      ctx.arc(x, y, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
