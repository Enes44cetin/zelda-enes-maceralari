import { drawCharacterSprite } from './player.js';
import { drawSpeechBubble } from './renderer.js';

// 1. Bölüm — Mackbear Sonrası "Zelda Yoldaş (Follower)" Modu!
// - Mackbear ara sahnesi bitince Zelda kaybolmaz; ~0.38–0.42 saniye gecikmeli iz takibiyle
//   Enes'in arkasından koşar, gece platformlarına seke seke zıplar.
// - Boşluğa düşüp ölmez; geride kalırsa pürüzsüz hızlanmayla Enes'e yetişir.
// - Yürürken aralarında ara sıra minik pembe kalpler uçuşur, mavi ceketi ve altın deniz yıldızı
//   kolyesi rüzgarda hafifçe sallanır!
// - Kız Yurdu kapısına ulaşınca durup Enes'e el sallar ve "Görüşürüzz, dikkat et!" der.

export class ZeldaFollower {
  constructor(config = {}) {
    this.cfg = config;
    this.reset();
  }

  reset() {
    this.active = false;
    this.parked = false;
    this.farewellShown = false;

    this.x = 0;
    this.y = 372;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = true;
    this.isMoving = false;
    this.walkCycle = 0;
    this.lean = 0;
    this.clothFlow = 0;
    this.pendantSwing = 0;
    this.expression = 'mutlu';
    this.waving = false;
    this.showHeart = false;

    this.trail = [];
    this.delay = this.cfg.delay || 0.4;
    this.stopAtX = this.cfg.stopAtX || 5528;
    this.stopY = this.cfg.stopY || 372;
    this.farewellText = this.cfg.farewellText || 'Görüşürüzz, dikkat et!';

    this.bubble = null;
    this.walkHearts = [];
    this.heartSpawnTimer = 1.1;
  }

  activate(footX, footY, facing = 1) {
    this.active = true;
    this.parked = false;
    this.farewellShown = false;
    this.x = footX;
    this.y = footY;
    this.vx = 0;
    this.vy = 0;
    this.facing = facing;
    this.onGround = true;
    this.isMoving = false;
    this.walkCycle = 0;
    this.lean = 0;
    this.clothFlow = 0;
    this.pendantSwing = 0;
    this.expression = 'mutlu';
    this.waving = false;
    this.showHeart = false;
    this.trail = [];
    this.walkHearts = [];
    this.heartSpawnTimer = 0.85;
  }

  showBubble(text, duration = 2.4) {
    this.bubble = { text, timer: duration, duration };
  }

  update(dt, player, elapsed) {
    if (!this.active) return;

    const prevX = this.x;
    const prevY = this.y;

    if (this.bubble) {
      this.bubble.timer -= dt;
      if (this.bubble.timer <= 0) this.bubble = null;
    }

    // Beraber yürürken aralarında süzülen minik pembe kalpler
    for (let i = this.walkHearts.length - 1; i >= 0; i--) {
      const h = this.walkHearts[i];
      h.y += h.vy * dt;
      h.x += Math.sin(elapsed * 4.2 + h.phase) * 16 * dt;
      h.life -= dt;
      if (h.life <= 0) this.walkHearts.splice(i, 1);
    }

    const playerFootX = player.x + player.w / 2;
    const playerFootY = player.y + player.h;

    // Kız Yurdu kapısına gelindiğinde Zelda orada durur, el sallar ve vedalaşır!
    if (!this.parked && playerFootX >= this.stopAtX - 10) {
      this.parked = true;
    }

    if (this.parked) {
      const dx = this.stopAtX - this.x;
      const dy = this.stopY - this.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        const moveStep = Math.min(Math.abs(dx), 260 * dt);
        this.x += Math.sign(dx) * moveStep;
        this.y += dy * Math.min(1, dt * 10);
        this.facing = dx >= 0 ? 1 : -1;
        this.isMoving = Math.abs(dx) > 5;
        this.onGround = Math.abs(dy) < 6;
        this.walkCycle += dt * 10;
      } else {
        this.x = this.stopAtX;
        this.y = this.stopY;
        this.isMoving = false;
        this.onGround = true;
        this.walkCycle = 0;
        this.facing = playerFootX >= this.x ? 1 : -1;
        this.waving = true;
        this.showHeart = true;
        this.expression = 'mutlu';
        if (!this.farewellShown) {
          this.farewellShown = true;
          this.showBubble(this.farewellText, 3.4);
        }
      }
      this._updateSecondaryMotion(dt, prevX, prevY);
      return;
    }

    // Beraber yürürken ara sıra ikisinin arasından minik pembe kalp yükselsin!
    const pairDist = Math.abs(playerFootX - this.x);
    if (pairDist < 175) {
      this.heartSpawnTimer -= dt;
      if (this.heartSpawnTimer <= 0) {
        this.heartSpawnTimer = 1.4 + Math.random() * 0.75;
        const midX = (playerFootX + this.x) * 0.5 + (Math.random() - 0.5) * 20;
        const midY = Math.min(playerFootY, this.y) - 64 - Math.random() * 14;
        this.walkHearts.push({
          x: midX,
          y: midY,
          vy: -32 - Math.random() * 14,
          size: 8.5 + Math.random() * 3.2,
          phase: Math.random() * Math.PI * 2,
          color: Math.random() > 0.25 ? '#ff7aa8' : '#fda4af',
          life: 1.35,
          maxLife: 1.35,
        });
      }
    }

    // Enes'in yürüyüş & zıplama izini zaman damgasıyla kaydet
    this.trail.push({
      t: elapsed,
      x: playerFootX,
      y: playerFootY,
      facing: player.facing,
      onGround: player.onGround,
      isMoving: player.onGround && Math.abs(player.vx) > 16,
    });

    // Eski izleri temizle (~1.6s'den eski kayıtlar gereksiz)
    while (this.trail.length > 2 && this.trail[0].t < elapsed - 1.6) {
      this.trail.shift();
    }

    const playerStanding = player.onGround && Math.abs(player.vx) < 18;
    let targetX = playerFootX - player.facing * 52;
    let targetY = playerFootY;
    let targetOnGround = player.onGround;
    let targetFacing = player.facing;

    if (!playerStanding && this.trail.length > 1) {
      const targetTime = elapsed - this.delay;
      let sample = this.trail[0];
      for (let i = 0; i < this.trail.length; i++) {
        if (this.trail[i].t >= targetTime) {
          sample = this.trail[i];
          break;
        }
      }
      targetX = sample.x - sample.facing * 26;
      targetY = sample.y;
      targetOnGround = sample.onGround;
      targetFacing = sample.facing;
    } else {
      // Enes durduğunda Zelda arkasında temizce durur ve ona döner
      targetX = Math.max(4180, playerFootX - player.facing * 52);
      targetY = playerFootY;
      targetOnGround = true;
      targetFacing = playerFootX >= this.x ? 1 : -1;
    }

    // Güvenlik: Zelda asla boşluğun dibine düşmez
    targetY = Math.min(372, targetY);

    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    // Geride kalırsa pürüzsüz hızlanarak yetiş (asla takılmaz)
    const followSpeed = dist > 160 ? 14 : dist > 70 ? 10.5 : 8.2;
    this.x += dx * Math.min(1, dt * followSpeed);
    this.y += dy * Math.min(1, dt * (followSpeed + 2.5));

    this.onGround = targetOnGround && Math.abs(dy) < 12;
    this.isMoving = this.onGround && Math.abs(dx) > 6;
    if (Math.abs(dx) > 5) {
      this.facing = dx > 0 ? 1 : -1;
    } else {
      this.facing = targetFacing;
    }

    if (this.isMoving) {
      this.walkCycle += dt * 10.5;
    } else {
      this.walkCycle = 0;
    }

    this._updateSecondaryMotion(dt, prevX, prevY);
  }

  _updateSecondaryMotion(dt, prevX, prevY) {
    const safeDt = Math.max(0.008, dt);
    this.vx = (this.x - prevX) / safeDt;
    this.vy = (this.y - prevY) / safeDt;
    const normVx = Math.max(-1, Math.min(1, this.vx / 250));
    this.lean += (normVx * 0.08 - this.lean) * Math.min(1, dt * 10);
    this.clothFlow += (-normVx - this.clothFlow) * Math.min(1, dt * 8);
    this.pendantSwing += (-normVx * 1.35 - this.pendantSwing) * Math.min(1, dt * 7);
  }

  draw(ctx, time) {
    if (!this.active) return;

    drawCharacterSprite(ctx, {
      charId: 'zelda',
      expression: this.expression,
      footX: this.x,
      footY: this.y,
      facing: this.facing,
      time,
      onGround: this.onGround,
      isMoving: this.isMoving,
      walkCycle: this.walkCycle,
      lean: this.lean,
      vx: this.vx,
      vy: this.vy,
      clothFlow: this.clothFlow,
      pendantSwing: this.pendantSwing,
      headTilt: this.lean * 0.85,
      waving: this.waving,
      showHeart: this.showHeart,
    });

    // Mackbear sonrası beraber yürürken aralarında uçuşan minik pembe kalpler!
    for (const h of this.walkHearts) {
      const a = Math.max(0, Math.min(1, h.life / h.maxLife));
      ctx.save();
      ctx.globalAlpha = a * 0.92;
      ctx.translate(h.x, h.y);
      const s = h.size * 0.55;
      ctx.fillStyle = h.color;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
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
  }

  drawBubble(ctx, camX, viewW, minTopY = 58) {
    if (!this.active || !this.bubble) return;
    drawSpeechBubble(
      ctx,
      this.bubble,
      this.x,
      this.y - 108,
      camX,
      viewW,
      'zelda',
      minTopY
    );
  }
}
