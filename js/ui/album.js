import {snowPhotos} from '../levels/level8.js';
import {openLetter} from './new_year_letter.js';
import { openOctoberCard } from './october_card.js';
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

const photos = [
  ...snowPhotos,
  {levelId:7, title:'1 Aralık • Kalp yastık', src:'fotolar/kalp_kafe.jpg'},
  {levelId:6, title:'21 Ekim • Yarım yıl', src:'fotolar/yarim_yil.jpg'},
  {levelId:2, title:'The Muze', src:'fotolar/the_muze.jpg'},
  {levelId:3, title:'14 Mayıs • DÜFEST', src:'fotolar/dufest.jpg'},
  {levelId:3, title:'4 Haziran • Parkta', src:'fotolar/park.jpg'}
];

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
    this.goBtn = document.getElementById('btn-locate');
    this.detailCloseBtn = document.getElementById('btn-album-detail-close');

    let origin;
    this.gridEl.addEventListener('touchstart', e => { origin = e.touches[0]; }, {passive:true});
    this.gridEl.addEventListener('touchend', e => {
      if (!origin || !this.gridEl.classList.contains('spread')) return;
      const dx = e.changedTouches[0].clientX - origin.clientX;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(e.changedTouches[0].clientY-origin.clientY)) return;
      const tab = this.tabsEl.querySelector('.active');
      (dx < 0 ? tab.nextElementSibling : tab.previousElementSibling)?.click();
    }, {passive:true});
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


  }

  open(save, initialFilter = 'all') {
    this.save = save;
    this.activeFilter = String(initialFilter);
    this.gridEl.scrollLeft = 0;
    this.active = true;
    this.closeDetail();
    this._render();
    this.returnFocus = document.activeElement;
    this.overlay.classList.remove('hidden');
    this.closeBtn.focus({preventScroll:true});
    this.gridEl.scrollLeft = 0;
    this.tabsEl.querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'});
    sound.playAlbumFlip();
  }

  close() {
    this.active = false;
    this.closeDetail();
    this.overlay.classList.add('hidden');
    this.returnFocus?.focus({preventScroll:true});
    this.returnFocus = null;
  }

  refresh(save) {
    if (!this.active) return;
    this.save = save;
    this._render();
  }

  openDetail(item, locked = false) {
    const read = document.getElementById('btn-read-card');
    const letter=item.assetKey==='yilbasi_mektubu';
    read.hidden = locked || (!letter && item.assetKey !== 'yesil_ani_karti');
    read.textContent=letter?'Notu Tekrar Oku 💌':'Kartı Tekrar Aç 💚';
    read.onclick = () => letter?openLetter():openOctoberCard();
    this.detailReturn = document.activeElement;
    this.goBtn.hidden = !locked || !this.onLocate || Boolean(document.querySelector('#screen-game.active'));
    this.goBtn.onclick = () => {
      this.close();
      this.onLocate(item.levelId);
    };
    this.detailOverlay.classList.toggle('photo-view', Boolean(item.src));
    if (item.src) {
      const image = new Image();
      image.alt = item.title;
      image.src = item.src;
      this.detailArt.replaceChildren(image);
    } else this.detailArt.innerHTML = createMemoryThumbHtml(item, !locked);
    this.detailMeta.textContent = `${item.levelId}. Bölüm • ${item.period} • ${item.levelTitle}`;
    if (item.src) this.detailMeta.textContent = item.levelId + '. Bölüm';
    this.detailTitle.textContent = locked ? 'Gizli Anı' : item.title;
    this.detailNote.textContent = item.note ? `“${item.note}”` : "";
    if (locked) this.detailNote.textContent = 'Bu anıyı ' + item.levelId + '. bölümde bulabilirsin.';
    this.detailOverlay.classList.remove('hidden');
    this.detailCloseBtn.focus({preventScroll:true});
    sound.playAlbumFlip();
  }

  closeDetail() {
    this.detailOverlay.classList.add('hidden');
    this.detailReturn?.focus({preventScroll:true});
    this.detailReturn = null;
  }

  _render() {
    const catalog = getAllMemoriesCatalog();
    const ownedMap = (this.save && this.save.collectedMemories) || {};
    const totalOwned = catalog.filter((m) => !m.upcoming && Boolean(ownedMap[m.assetKey])).length;
    this.counterEl.textContent = `⭐ ${totalOwned} / ${catalog.filter(m => !m.upcoming).length}`;

    this._renderTabs(catalog, ownedMap);
    this._renderCards(catalog, ownedMap);
  }

  _renderTabs(catalog, ownedMap) {
    this.tabsEl.innerHTML = '';

    const tabs = [
      { id: 'all', label: 'Tümü' },
      { id: 'photos', label: 'Fotoğraflar' },
      ...LEVELS_META.filter((l) => l.ready).map((l) => ({
        id: String(l.id),
        label: `${l.id}. ${l.shortMonth}`,
      })),
      ...(LEVELS_META.some(l => !l.ready) ? [{id:'upcoming',label: LEVELS_META.filter(l => !l.ready).map(l => l.id).join('–') + ' Yakında'}] : []),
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
        this.gridEl.scrollLeft = 0;
        this.tabsEl.querySelector('.active')?.scrollIntoView({block:'nearest', inline:'nearest'});
      });
      this.tabsEl.appendChild(btn);
    }
  }

  _renderCards(catalog, ownedMap) {
    this.gridEl.innerHTML = '';

    this.gridEl.classList.toggle('spread', !['all','upcoming'].includes(this.activeFilter));
    if (this.activeFilter === 'photos') {
      for (const photo of photos) {
        const card = document.createElement('button');
        card.className = 'polaroid';
        const caption = document.createElement('span');
        card.disabled = photo.unlock ? !ownedMap[photo.unlock] : !this.save.completed[photo.levelId];
        if (card.disabled) {
          caption.textContent = photo.unlock ? "İlk durakta açılır" : photo.levelId + '. bölümü bitirince açılır';
        } else {
          const image = new Image();
          image.loading = 'lazy';
          image.alt = '';
          image.src = photo.src;
          card.append(image);
          caption.textContent = photo.title;
          card.onclick = () => this.openDetail(photo);
        }
        card.append(caption);
        this.gridEl.append(card);
      }
      return;
    }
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

      const chapterBadge = `${item.levelId}. Bölüm • ${item.period.replace(' 2026','')}`;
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
        } else if (!item.upcoming) {
          this.openDetail(item,true);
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
