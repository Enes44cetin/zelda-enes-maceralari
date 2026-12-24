// "Tatlı Zor" platformer fiziği sabitleri ve hareketli platform destekli çarpışma yardımcıları.

export const PHYSICS = {
  GRAVITY: 1380,
  MAX_FALL_SPEED: 740,
  MOVE_ACCEL: 2150,
  MOVE_DECEL: 2900,          // Tuş bırakılınca kaymadan temiz duruş
  AIR_ACCEL: 1550,
  AIR_DECEL: 1150,
  MAX_SPEED: 265,            // Sabit, dengeli ve akıcı maksimum koşma hızı
  JUMP_VELOCITY: -570,
  TRAMPOLINE_VELOCITY: -775, // Battaniye/yastık yığını yüksek fırlatma
  STOMP_BOUNCE: -420,        // Domates ezince tatlı sekme
  JUMP_CUT_MULTIPLIER: 0.52,
  COYOTE_TIME: 0.135,
  JUMP_BUFFER: 0.135,
  MUD_SPEED_MULT: 0.44,      // Çamurda belirgin yavaşlama
  MUD_JUMP_MULT: 0.76,       // Çamurda zıplama zorlaşması
};

export function aabbOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

export function circleRectOverlap(cx, cy, cr, rect) {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < cr * cr;
}

/**
 * Oyuncunun statik ve hareketli (servis minibüsü gibi) platformlarla
 * yatay/dikey çarpışmasını çözer. Üstünde durulan platformu entity.groundPlatform olarak kaydeder.
 */
export function moveAndCollide(entity, platforms, dt) {
  // Yatay hareket
  entity.x += entity.vx * dt;
  for (const p of platforms) {
    if (p.oneWay) continue;
    if (aabbOverlap(entity, p)) {
      if (entity.vx > 0) {
        entity.x = p.x - entity.w;
        entity.vx = 0;
      } else if (entity.vx < 0) {
        entity.x = p.x + p.w;
        entity.vx = 0;
      }
    }
  }

  // Dikey hareket
  const prevBottom = entity.y + entity.h;
  entity.y += entity.vy * dt;
  entity.onGround = false;
  entity.groundPlatform = null;

  for (const p of platforms) {
    if (p.oneWay) {
      // Tek yönlü ve hareketli/kayan platformlar (minibüs, DM balonu vb.)
      const tolerance = (p.moving || p.slideOnLand) ? 16 : 11;
      if (
        entity.vy >= 0 &&
        prevBottom <= p.y + tolerance &&
        entity.x + entity.w > p.x + 3 &&
        entity.x < p.x + p.w - 3 &&
        entity.y + entity.h >= p.y - 2 &&
        entity.y + entity.h <= p.y + p.h + 6
      ) {
        entity.y = p.y - entity.h;
        entity.vy = 0;
        entity.onGround = true;
        entity.groundPlatform = p;
      }
      continue;
    }

    if (aabbOverlap(entity, p)) {
      if (entity.vy > 0) {
        entity.y = p.y - entity.h;
        entity.vy = 0;
        entity.onGround = true;
        entity.groundPlatform = p;
      } else if (entity.vy < 0) {
        entity.y = p.y + p.h;
        entity.vy = 0;
      }
    }
  }
}
