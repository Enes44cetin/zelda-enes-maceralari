import { getLevelMemories } from '../levels/index.js';
import { createMemoryThumbHtml } from './album.js';
import { sound } from '../audio.js';
import {
  MAP_WORLD_W,
  MAP_WORLD_H,
  MAP_NODES,
  renderPanoramicMap,
} from './map_renderer.js';

// Tam ekran, parmakla kaydırılabilir (swipeable) 8 Aylık Yol Haritası +
// Yandan kayan kompakt Bölüm Önizleme Kartı (Drawer) kontrolcüsü.

export class MapController {
  constructor({ onPlayLevel }) {
    this.canvas = document.getElementById('map-canvas');
    this.ctx = this.canvas.getContext('2d', { alpha: false });
    this.totalStarsEl = document.getElementById('map-total-stars');
    this.swipeHintEl = document.querySelector('.map-swipe-hint');
    this.toastEl = document.getElementById('map-toast');

    // Yandan kayan Bölüm Önizleme Kartı elementleri
    this.drawer = document.getElementById('map-preview-drawer');
    this.drawerCloseBtn = document.getElementById('btn-preview-close');
    this.drawerPeriod = document.getElementById('preview-period');
    this.drawerTitle = document.getElementById('preview-title');
    this.drawerCharBadge = document.getElementById('preview-char-badge');
    this.drawerSubtitle = document.getElementById('preview-subtitle');
    this.drawerMemories = document.getElementById('preview-memories');
    this.drawerStats = document.getElementById('preview-stats');
    this.drawerPlayBtn = document.getElementById('btn-preview-play');

    this.onPlayLevel = onPlayLevel;

    this.levelsMeta = [];
    this.save = null;
    this.selectedId = 1;
    this.drawerOpen = false;

    // Panoramik kamera & parmak sürükleme fiziği
    this.camX = 0;
    this.targetCamX = null;
    this.velX = 0;
    this.scale = 1;
    this.viewW = 800;
    this.viewH = 400;

    // Patikada pıtı pıtı yürüyen avatar durumu
    this.avatarPos = 0;
    this.avatarTargetPos = 0;
    this.avatarHop = 0;
    this.avatarFacing = 1;
    this.stepSoundTimer = 0;

    this.dragging = false;
    this.dragPointerId = null;
    this.dragStartX = 0;
    this.dragLastX = 0;
    this.dragTotalDist = 0;

    this.running = false;
    this.rafId = null;
    this.prevTime = 0;
    this.elapsed = 0;
    this.toastTimer = null;

    this._onResize = () => {
      if (this.running) this._measure();
    };
    window.addEventListener('resize', this._onResize, { passive: true });
    window.addEventListener('orientationchange', this._onResize, { passive: true });

    this._bindEvents();
  }

  _bindEvents() {
    this.drawerCloseBtn.addEventListener('click', () => {
      sound.playUiTap();
      this.closeDrawer();
    });

    this.drawerPlayBtn.addEventListener('click', () => {
      const lvl = this.levelsMeta.find((l) => l.id === this.selectedId);
      if (!lvl || !lvl.ready || !lvl.data) {
        sound.playUiTap();
        this.showToast(`"${lvl ? lvl.mapTitle : 'Bu bölüm'}" çok yakında eklenecek ✨`);
        return;
      }
      sound.playUiTap();
      if (this.onPlayLevel) this.onPlayLevel(lvl);
    });

    // Parmakla / fareyle sürükle + dokunarak durak seç
    this.canvas.addEventListener('pointerdown', (e) => {
      sound.unlock();
      if (this.dragPointerId !== null) return;
      this.dragPointerId = e.pointerId;
      this.dragging = true;
      this.dragStartX = e.clientX;
      this.dragLastX = e.clientX;
      this.dragTotalDist = 0;
      this.velX = 0;
      this.targetCamX = null;
      if (this.canvas.setPointerCapture) {
        try {
          this.canvas.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging || e.pointerId !== this.dragPointerId) return;
      const dx = e.clientX - this.dragLastX;
      this.dragLastX = e.clientX;
      this.dragTotalDist += Math.abs(dx);

      const worldDx = dx / Math.max(0.5, this.scale);
      this.camX = this._clampCamX(this.camX - worldDx);
      this.velX = -worldDx * 14;
      if (this.dragTotalDist > 24 && this.swipeHintEl) {
        this.swipeHintEl.classList.add('faded');
      }
    });

    const endDrag = (e) => {
      if (!this.dragging || e.pointerId !== this.dragPointerId) return;
      this.dragging = false;
      this.dragPointerId = null;
      if (e.type === "pointerup" && this.dragTotalDist < 12) {
        this.velX = 0;
        this._handleTap(e.clientX, e.clientY);
      }
    };

    this.canvas.addEventListener('pointerup', endDrag);
    this.canvas.addEventListener('pointercancel', endDrag);

    // Masaüstü fare tekerleği ile akıcı yatay kaydırma
    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.running) return;
        e.preventDefault();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        this.targetCamX = null;
        this.camX = this._clampCamX(this.camX + delta * 0.9);
      },
      { passive: false }
    );
  }

  render(levelsMeta, save, focusLevelId = null) {
    this.levelsMeta = levelsMeta;
    const stars = {};
    let total = 0, count = 0;
    for (const level of levelsMeta.filter(l => l.ready)) {
      const items = getLevelMemories(level);
      stars[level.id] = items.filter(item => save.collectedMemories[item.assetKey]).length;
      count += stars[level.id];
      total += items.length;
    }
    this.save = { ...save, stars };
    this.totalStarsEl.textContent = '⭐ ' + count + ' / ' + total;

    if (focusLevelId) {
      this.selectedId = focusLevelId;
    } else if (!this.levelsMeta.some((l) => l.id === this.selectedId)) {
      this.selectedId = 1;
    }

    const idx = Math.max(0, this.levelsMeta.findIndex((l) => l.id === this.selectedId));
    this.avatarPos = idx;
    this.avatarTargetPos = idx;

    this._measure();
    this.camX = this._focusCamForNode(idx, false);
    this.targetCamX = null;
    this.closeDrawer();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.prevTime = performance.now();
    this._measure();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.prevTime) / 1000));
      this.prevTime = now;
      this.elapsed += dt;
      this._update(dt);
      this._draw();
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

  openDrawerFor(levelMeta) {
    if (!levelMeta || !this.save) return;
    this.selectedId = levelMeta.id;
    this.drawerOpen = true;

    this.drawerPeriod.textContent = `${levelMeta.id}. Bölüm • ${levelMeta.period}`;
    this.drawerTitle.textContent = levelMeta.mapTitle;
    this.drawerSubtitle.textContent = levelMeta.subtitle || '';

    const isEnes = levelMeta.character === 'enes';
    this.drawerCharBadge.textContent = isEnes ? 'Enes 🦭' : 'Zelda ⭐';
    this.drawerCharBadge.className = `preview-char-badge ${isEnes ? 'enes' : 'zelda'}`;

    // 3 Özel Anı Önizleme İkonları (toplanan renkli, toplanmayan koyu silüet)
    const memories = getLevelMemories(levelMeta);
    const ownedMap = this.save.collectedMemories || {};
    this.drawerMemories.innerHTML = memories
      .map((m) => {
        const owned = !m.upcoming && Boolean(ownedMap[m.assetKey]);
        return `
          <div class="preview-mem-slot ${owned ? 'owned' : 'missing'}" title="${owned ? m.title : 'Gizli Anı'}">
            ${createMemoryThumbHtml(m, owned)}
          </div>
        `;
      })
      .join('');

    const stars = Number(this.save.stars[levelMeta.id] || 0);
    const best = Number(this.save.bestScores[levelMeta.id] || 0);
    let starStr = '';
    for (let i = 0; i < 3; i++) starStr += i < stars ? '⭐' : '☆';
    this.drawerStats.textContent = levelMeta.ready
      ? `${starStr}  •  En İyi: ${best}`
      : 'Yakında açılacak ✨';

    if (levelMeta.ready && levelMeta.data) {
      this.drawerPlayBtn.textContent = 'Oyna ▶';
      this.drawerPlayBtn.classList.remove('coming-soon');
    } else {
      this.drawerPlayBtn.textContent = 'Yakında ✨';
      this.drawerPlayBtn.classList.add('coming-soon');
    }

    this.drawer.classList.add('open');
    this.drawer.setAttribute('aria-hidden', 'false');
    if (this.swipeHintEl) this.swipeHintEl.classList.add('faded');
  }

  closeDrawer() {
    this.drawerOpen = false;
    this.drawer.classList.remove('open');
    this.drawer.setAttribute('aria-hidden', 'true');
  }

  _measure() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || window.innerWidth);
    const h = Math.max(220, rect.height || window.innerHeight);
    this.viewW = w;
    this.viewH = h;
    this.scale = Math.max(0.76, Math.min(1.18, h / MAP_WORLD_H));
    this.camX = this._clampCamX(this.camX);
  }

  _clampCamX(x) {
    const logicalViewW = this.viewW / Math.max(0.5, this.scale);
    const maxCam = Math.max(0, MAP_WORLD_W - logicalViewW);
    return Math.max(0, Math.min(maxCam, x));
  }

  _focusCamForNode(nodeIdx, withDrawerOffset = true) {
    const node = MAP_NODES[nodeIdx];
    if (!node) return 0;
    const logicalViewW = this.viewW / Math.max(0.5, this.scale);
    // Önizleme kartı sağdan açıldığı için durağı ekranın sol-ortasına (~%34) odaklar!
    const anchorRatio = withDrawerOffset ? 0.34 : 0.48;
    return this._clampCamX(node.x - logicalViewW * anchorRatio);
  }

  _handleTap(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;

    const logicalViewH = this.viewH / this.scale;
    const yOffset = Math.max(0, (logicalViewH - MAP_WORLD_H) * 0.5);
    const worldX = lx / this.scale + this.camX;
    const worldY = ly / this.scale - yOffset;

    // En yakın durağı bul (geniş parmak dostu 44px dokunma yarıçapı!)
    let hitIdx = -1;
    let bestDist = 48;
    for (let i = 0; i < MAP_NODES.length; i++) {
      const n = MAP_NODES[i];
      const d = Math.hypot(worldX - n.x, worldY - n.y);
      if (d < bestDist) {
        bestDist = d;
        hitIdx = i;
      }
    }

    if (hitIdx < 0) {
      if (this.drawerOpen) {
        sound.playUiTap();
        this.closeDrawer();
      }
      return;
    }

    const lvl = this.levelsMeta[hitIdx];
    if (!lvl) return;

    const isUnlocked = lvl.id <= this.save.unlockedLevel || Boolean(lvl.forceUnlocked);
    if (!lvl.ready) {
      // Kilitli gelecek bölümlerde de önizleme kartıyla "Yakında" bilgisini nazikçe göster
      sound.playNodeSelect();
      this.targetCamX = this._focusCamForNode(hitIdx, true);
      this.openDrawerFor(lvl);
      return;
    }

    if (!isUnlocked) {
      sound.playHurt();
      const prevTitle = this.levelsMeta[hitIdx - 1]?.mapTitle || `${lvl.id - 1}. Bölümü`;
      this.showToast(`Önce "${prevTitle}" bölümünü tamamlamalısın 🔒`);
      return;
    }

    sound.playNodeSelect();
    if (hitIdx !== this.avatarTargetPos) {
      this.avatarFacing = hitIdx > this.avatarPos ? 1 : -1;
      this.avatarTargetPos = hitIdx;
    }
    this.targetCamX = this._focusCamForNode(hitIdx, true);
    this.openDrawerFor(lvl);
  }

  _update(dt) {
    // Kamera ataleti veya seçili durağa yumuşak odaklanma (DOM reflow olmadan!)
    if (!this.dragging) {
      if (this.targetCamX !== null) {
        const diff = this.targetCamX - this.camX;
        this.camX = this._clampCamX(this.camX + diff * Math.min(1, dt * 6.5));
        if (Math.abs(diff) < 1) {
          this.camX = this.targetCamX;
          this.targetCamX = null;
        }
      } else if (Math.abs(this.velX) > 2) {
        this.camX = this._clampCamX(this.camX + this.velX * dt);
        this.velX *= Math.pow(0.035, dt);
        if (Math.abs(this.velX) < 3) this.velX = 0;
      }
    }

    // Patikada pıtı pıtı sekerek yürüyen Zelda & Enes avatarları!
    const diffPos = this.avatarTargetPos - this.avatarPos;
    if (Math.abs(diffPos) > 0.01) {
      const dir = Math.sign(diffPos);
      this.avatarFacing = dir;
      const step = Math.min(Math.abs(diffPos), dt * 1.85);
      this.avatarPos += dir * step;
      this.avatarHop = Math.abs(Math.sin(this.elapsed * 14));
      this.stepSoundTimer -= dt;
      if (this.stepSoundTimer <= 0) {
        this.stepSoundTimer = 0.22;
        sound.playAvatarStep();
      }
    } else {
      this.avatarPos = this.avatarTargetPos;
      this.avatarHop *= Math.pow(0.001, dt);
    }
  }

  _draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, this.viewH <= 480 ? 1.5 : 2);
    const tw = Math.round(this.viewW * dpr);
    const th = Math.round(this.viewH * dpr);
    if (this.canvas.width !== tw || this.canvas.height !== th) {
      this.canvas.width = tw;
      this.canvas.height = th;
    }

    this.ctx.save();
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderPanoramicMap(this.ctx, {
      viewW: this.viewW,
      viewH: this.viewH,
      camX: this.camX,
      scale: this.scale,
      time: this.elapsed,
      levelsMeta: this.levelsMeta,
      save: this.save,
      selectedId: this.selectedId,
      avatarPos: this.avatarPos,
      avatarHop: this.avatarHop,
      avatarFacing: this.avatarFacing,
    });
    this.ctx.restore();
  }

  showToast(message) {
    this.toastEl.textContent = message;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.add('hidden');
    }, 2600);
  }
}
