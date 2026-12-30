// Mobil-öncelikli çoklu dokunuş (multi-touch) + kaydırılabilir D-Pad + klavye kontrolleri:
// - Sol başparmak ◀ ve ▶ arasında parmağı kaldırmadan pürüzsüzce kayabilir;
//   parmak tuş alanından fazla uzaklaşırsa yön otomatik bırakılır (takılı kalma %0!).
// - Sağ başparmak Zıpla (▲) tuşunu tamamen bağımsız multi-touch olarak yönetir.
// - Bildirim, arka plan veya odak kaybında tüm girdiler anında sıfırlanır.

export class InputManager {
  constructor({ leftBtn, rightBtn, jumpBtn, actionBtn, onAnyInteraction, onPauseKey, onSwitchCharKey }) {
    this.leftBtn = leftBtn;
    this.rightBtn = rightBtn;
    this.jumpBtn = jumpBtn;
    this.actionBtn = actionBtn || null;
    this.dpadZone = leftBtn ? leftBtn.parentElement : null;

    this.keys = {
      left: false,
      right: false,
      jump: false,
      action: false,
    };
    this.touch = {
      left: false,
      right: false,
      jump: false,
      action: false,
    };

    // pointerId -> 'left' | 'right'
    this.dpadPointers = new Map();
    this.jumpPointers = new Set();
    this.actionPointers = new Set();
    this._dpadBounds = null;

    this._jumpJustPressed = false;
    this._actionJustPressed = false;

    this.onAnyInteraction = onAnyInteraction;
    this.onPauseKey = onPauseKey;
    this.onSwitchCharKey = onSwitchCharKey;

    this._bindKeyboard();
    this._bindSlidingDpad();
    this._bindJumpButton();
    this._bindActionButton();
    this._bindDefensiveGuards();
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (this.onAnyInteraction) this.onAnyInteraction();

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        this.keys.left = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        this.keys.right = true;
      } else if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (!this.keys.jump) {
          this._jumpJustPressed = true;
        }
        this.keys.jump = true;
        if (e.code === 'Space' || e.code === 'ArrowUp') {
          e.preventDefault();
        }
      } else if (e.code === 'KeyE' || e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        if (!this.keys.action) {
          this._actionJustPressed = true;
        }
        this.keys.action = true;
      } else if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.onPauseKey) this.onPauseKey();
      } else if (e.code === 'KeyC') {
        if (this.onSwitchCharKey) this.onSwitchCharKey();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        this.keys.left = false;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        this.keys.right = false;
      } else if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        this.keys.jump = false;
      } else if (e.code === 'KeyE' || e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.keys.action = false;
      }
    });
  }

  _refreshDpadBounds() {
    if (!this.leftBtn || !this.rightBtn) {
      this._dpadBounds = null;
      return null;
    }
    const lRect = this.leftBtn.getBoundingClientRect();
    const rRect = this.rightBtn.getBoundingClientRect();
    if (!lRect.width || !rRect.width) return null;
    const padX = 48;
    const padY = 56;
    this._dpadBounds = {
      minX: Math.min(lRect.left, rRect.left) - padX,
      maxX: Math.max(lRect.right, rRect.right) + padX,
      minY: Math.min(lRect.top, rRect.top) - padY,
      maxY: Math.max(lRect.bottom, rRect.bottom) + padY,
      midX: (lRect.right + rRect.left) * 0.5,
    };
    return this._dpadBounds;
  }

  _resolveDpadDirection(clientX, clientY, refresh = false) {
    const b = (refresh || !this._dpadBounds) ? this._refreshDpadBounds() : this._dpadBounds;
    if (!b) return null;
    if (clientX < b.minX || clientX > b.maxX || clientY < b.minY || clientY > b.maxY) {
      return null;
    }
    return clientX < b.midX ? 'left' : 'right';
  }

  _syncDpadVisuals() {
    let hasLeft = false;
    let hasRight = false;
    for (const dir of this.dpadPointers.values()) {
      if (dir === 'left') hasLeft = true;
      else if (dir === 'right') hasRight = true;
    }
    this.touch.left = hasLeft;
    this.touch.right = hasRight;
    if (this.leftBtn) this.leftBtn.classList.toggle('pressed', hasLeft);
    if (this.rightBtn) this.rightBtn.classList.toggle('pressed', hasRight);
  }

  _bindSlidingDpad() {
    if (!this.dpadZone) return;
    const zone = this.dpadZone;

    const releasePointer = (e) => {
      if (this.dpadPointers.delete(e.pointerId)) {
        this._syncDpadVisuals();
      }
    };

    const invalidateBounds = () => {
      this._dpadBounds = null;
    };
    window.addEventListener('resize', invalidateBounds, { passive: true });
    window.addEventListener('orientationchange', invalidateBounds, { passive: true });

    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.onAnyInteraction) this.onAnyInteraction();
      const dir = this._resolveDpadDirection(e.clientX, e.clientY, true);
      if (!dir) return;

      this.dpadPointers.set(e.pointerId, dir);
      if (zone.setPointerCapture) {
        try {
          zone.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      this._syncDpadVisuals();
    });

    zone.addEventListener('pointermove', (e) => {
      if (!this.dpadPointers.has(e.pointerId)) return;
      e.preventDefault();
      const dir = this._resolveDpadDirection(e.clientX, e.clientY);
      if (dir) {
        this.dpadPointers.set(e.pointerId, dir);
      } else {
        this.dpadPointers.delete(e.pointerId);
      }
      this._syncDpadVisuals();
    });

    zone.addEventListener('pointerup', releasePointer);
    zone.addEventListener('pointercancel', releasePointer);
    zone.addEventListener('lostpointercapture', releasePointer);
    zone.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindJumpButton() {
    const btn = this.jumpBtn;
    if (!btn) return;

    const release = (e) => {
      if (this.jumpPointers.delete(e.pointerId)) {
        if (this.jumpPointers.size === 0) {
          this.touch.jump = false;
          btn.classList.remove('pressed');
        }
      }
    };

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.onAnyInteraction) this.onAnyInteraction();
      if (!this.touch.jump) {
        this._jumpJustPressed = true;
      }
      this.jumpPointers.add(e.pointerId);
      if (btn.setPointerCapture) {
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      this.touch.jump = true;
      btn.classList.add('pressed');
    });

    btn.addEventListener('pointermove', (e) => {
      if (!this.jumpPointers.has(e.pointerId)) return;
      const r = btn.getBoundingClientRect();
      const margin = 64;
      if (
        e.clientX < r.left - margin ||
        e.clientX > r.right + margin ||
        e.clientY < r.top - margin ||
        e.clientY > r.bottom + margin
      ) {
        release(e);
      }
    });

    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindActionButton() {
    const btn = this.actionBtn;
    if (!btn) return;

    const release = (e) => {
      if (this.actionPointers.delete(e.pointerId)) {
        if (this.actionPointers.size === 0) {
          this.touch.action = false;
          btn.classList.remove('pressed');
        }
      }
    };

    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.onAnyInteraction) this.onAnyInteraction();
      if (!this.touch.action) {
        this._actionJustPressed = true;
      }
      this.actionPointers.add(e.pointerId);
      if (btn.setPointerCapture) {
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      this.touch.action = true;
      btn.classList.add('pressed');
    });

    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  _bindDefensiveGuards() {
    const safeReset = () => this.reset();
    window.addEventListener('blur', safeReset);
    window.addEventListener('pagehide', safeReset);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.reset();
    });

    // iOS Safari iki parmak yakınlaştırma (pinch-zoom) engeli
    const blockGesture = (e) => e.preventDefault();
    document.addEventListener('gesturestart', blockGesture, { passive: false });
    document.addEventListener('gesturechange', blockGesture, { passive: false });
    document.addEventListener('gestureend', blockGesture, { passive: false });
  }

  get left() {
    return this.keys.left || this.touch.left;
  }

  get right() {
    return this.keys.right || this.touch.right;
  }

  get jumpHeld() {
    return this.keys.jump || this.touch.jump;
  }

  consumeJumpPressed() {
    const pressed = this._jumpJustPressed;
    this._jumpJustPressed = false;
    return pressed;
  }

  consumeActionPressed() {
    const pressed = this._actionJustPressed;
    this._actionJustPressed = false;
    return pressed;
  }

  reset() {
    this.keys.left = false;
    this.keys.right = false;
    this.keys.jump = false;
    this.keys.action = false;
    this.touch.left = false;
    this.touch.right = false;
    this.touch.jump = false;
    this.touch.action = false;
    this.dpadPointers.clear();
    this.jumpPointers.clear();
    this.actionPointers.clear();
    this._jumpJustPressed = false;
    this._actionJustPressed = false;
    if (this.leftBtn) this.leftBtn.classList.remove('pressed');
    if (this.rightBtn) this.rightBtn.classList.remove('pressed');
    if (this.jumpBtn) this.jumpBtn.classList.remove('pressed');
    if (this.actionBtn) this.actionBtn.classList.remove('pressed');
  }
}
