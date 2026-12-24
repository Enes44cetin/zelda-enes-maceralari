// Yakınlaştırılmış, yumuşak takip eden yan kamera.

export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
  }

  snapTo(targetX, viewW, levelW) {
    const desired = targetX - viewW * 0.34;
    this.x = Math.max(0, Math.min(Math.max(0, levelW - viewW), desired));
  }

  update(targetX, facing, viewW, levelW, dt) {
    const lookAhead = facing * 55;
    const desired = targetX + lookAhead - viewW * 0.36;
    const maxCamX = Math.max(0, levelW - viewW);
    const clamped = Math.max(0, Math.min(maxCamX, desired));
    const lerpFactor = Math.min(1, dt * 6.8);
    this.x += (clamped - this.x) * lerpFactor;
  }
}
