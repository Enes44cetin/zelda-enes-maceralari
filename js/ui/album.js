import { LEVELS_META, getAllMemoriesCatalog } from '../levels/index.js';
import { getStoryObjectImage } from '../assets.js';
import { sound } from '../audio.js';

// "Anı Defteri 📖" Koleksiyon Galerisi (Yatay Mobil 360-430px Öncelikli):
// - Tüm bölümlerin özel anı objelerini dinamik olarak LEVELS_META'dan çeker.
// - Toplanmış objeler objeler/ çizimleriyle parlak çerçevede görünür; dokununca büyüyen detay kartı açılır.
// - Toplanmamış objeler koyu silüet + "?" ve "Bu anıyı X. Bölümde keşfet!" ipucuyla motivasyon verir.

export function createMemoryThumbHtml(item, collected) {
  const customImg = !item.upcoming ? getStoryObjectImage(item.assetKey) : null;
  if (customImg && customImg.src) {
    const cls = collected ? 'mem-art-img' : 'mem-art-img silhouette';
    return `<img class="${cls}" src="${customImg.src}" alt="${collected ? item.title : 'Gizli Anı'}" draggable="false" />`;
  }
  if (collected) {
    return `<span class="mem-art-emoji" aria-hidden="true">${item.icon || '⭐'}</span>`;
  }
  return `<span class="mem-art-q" aria-hidden="true">?</span>`;
}

export class AlbumController {
  constructor() {
    this.overlay = document.getElementById('album-overlay');
    this.closeBtn = document.getElementById('btn-album-close');
    this.counterEl = document.getElementById('album-counter');
    this.tabsEl = document.getElementById('album-tabs');
    this.gridEl = document.getElementById('album-cards');

    this.detailOverlay = document.getElementById('album-detail');
    this.detailArt = document.getElementById('album-detail-art');
    this.detailMeta = document.getElementById('album-detail-meta');
    this.detailTitle = document.getElementById('album-detail-title');
    this.detailNote = document.getElementById('album-detail-note');
    this.detailCloseBtn = document.getElementById('btn-album-detail-close');

    this.activeFilter = 'all';
    this.save = null;
    this.active = false;

    this.closeBtn.addEventListener('click', () => {
      sound.playUiTap();
      this.close();
    });

    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) {
        sound.playUiTap();
        this.close();
      }
    });

    this.detailCloseBtn.addEventListener('click', () => {
      sound.playUiTap();
      this.closeDetail();
    });

    this.detailOverlay.addEventListener('click', (e) => {
      if (e.target === this.detailOverlay) {
        sound.playUiTap();
        this.closeDetail();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.code === 'Escape') {
        if (!this.detailOverlay.classList.contains('hidden')) {
          this.closeDetail();
        } else {
          this.close();
        }
      }
    });
  }

  open(save, initialFilter = 'all') {
    this.save = save;
    this.activeFilter = initialFilter;
    this.active = true;
    this.closeDetail();
    this._render();
    this.overlay.classList.remove('hidden');
    sound.playAlbumFlip();
  }

  close() {
    this.active = false;
    this.closeDetail();
    this.overlay.classList.add('hidden');
  }

  refresh(save) {
    if (!this.active) return;
    this.save = save;
    this._render();
  }

  openDetail(item) {
    this.detailArt.innerHTML = createMemoryThumbHtml(item, true);
    this.detailMeta.textContent = `${item.levelId}. Bölüm • ${item.period} • ${item.levelTitle}`;
    this.detailTitle.textContent = item.title;
    this.detailNote.textContent = `“${item.note}”`;
    this.detailOverlay.classList.remove('hidden');
    sound.playAlbumFlip();
  }

  closeDetail() {
    this.detailOverlay.classList.add('hidden');
  }

  _render() {
    const catalog = getAllMemoriesCatalog();
    const ownedMap = (this.save && this.save.collectedMemories) || {};
    const totalOwned = catalog.filter((m) => !m.upcoming && Boolean(ownedMap[m.assetKey])).length;
    this.counterEl.textContent = `⭐ ${totalOwned} / ${catalog.length}`;

    this._renderTabs(catalog, ownedMap);
    this._renderCards(catalog, ownedMap);
  }

  _renderTabs(catalog, ownedMap) {
    this.tabsEl.innerHTML = '';

    const tabs = [
      { id: 'all', label: 'Tümü' },
      ...LEVELS_META.filter((l) => l.ready).map((l) => ({
        id: String(l.id),
        label: `${l.id}. ${l.shortMonth}`,
      })),
      { id: 'upcoming', label: '4–8 Yakında' },
    ];

    for (const tab of tabs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `album-tab ${this.activeFilter === tab.id ? 'active' : ''}`;
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        if (this.activeFilter === tab.id) return;
        this.activeFilter = tab.id;
        sound.playUiTap();
        this._renderTabs(catalog, ownedMap);
        this._renderCards(catalog, ownedMap);
        this.gridEl.scrollTo({ left: 0, behavior: 'smooth' });
      });
      this.tabsEl.appendChild(btn);
    }
  }

  _renderCards(catalog, ownedMap) {
    this.gridEl.innerHTML = '';

    const filtered = catalog.filter((item) => {
      if (this.activeFilter === 'all') return true;
      if (this.activeFilter === 'upcoming') return item.upcoming;
      return String(item.levelId) === this.activeFilter;
    });

    for (const item of filtered) {
      const collected = !item.upcoming && Boolean(ownedMap[item.assetKey]);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `album-card ${collected ? 'collected' : 'locked'} ${item.upcoming ? 'upcoming' : ''}`;

      const chapterBadge = `${item.levelId}. Bölüm • ${item.period.split(' ')[0]}`;
      const titleText = collected ? item.title : '???';
      const noteText = collected
        ? item.note
        : item.upcoming
          ? `${item.levelId}. Bölüm yakında eklenecek ✨`
          : `Bu anıyı ${item.levelId}. Bölümde keşfet!`;

      card.innerHTML = `
        <div class="album-card-chapter">${chapterBadge}</div>
        <div class="album-card-art">
          ${createMemoryThumbHtml(item, collected)}
          ${!collected ? '<span class="album-lock-q">?</span>' : '<span class="album-sparkle">✦</span>'}
        </div>
        <div class="album-card-title">${titleText}</div>
        <p class="album-card-note">${noteText}</p>
      `;

      card.addEventListener('click', () => {
        if (collected) {
          this.openDetail(item);
        } else {
          sound.playUiTap();
          card.classList.remove('wiggle');
          // eslint-disable-next-line no-unused-expressions
          card.offsetWidth;
          card.classList.add('wiggle');
        }
      });

      this.gridEl.appendChild(card);
    }
  }
}
