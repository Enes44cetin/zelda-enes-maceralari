import { sound } from '../audio.js';

const PARAGRAPHS = [
  'askımm ❤️',
  'sana yılbaşında ne alsam diye düşünürken aklıma böyle bi şey geldi. başta bu kadar uğraşırım diye düşünmüyodum da biraz abartmış olabilirim',
  '21 nisandan beri yaşadığımız şeyleri elimden geldiğince koymaya çalıştım buraya. kesin unuttuğum bi sürü şey vardır sen söylersin artık onları da',
  'yaparken bazılarına tekrar tekrar güldüm valla. umarım sen de eğlenmişsindir',
  'iyi ki o gün buluşmuşuz iyi ki tanımışım seni. bu sene başıma gelen en güzel şey sensin askımm',
  'beraber geçirdiğimiz her gün için esekk ederimm ❤️ daha bi sürü yeni yıla beraber girelim',
  'seni çok seviyorum bitanem. mutlu yıllarr ❤️',
];

export function openLetter(onRead) {
  const dialog = document.getElementById('new-year-letter');
  if (!dialog || dialog.open) return;

  const body = dialog.querySelector('.letter-body');
  const scrollBox = dialog.querySelector('.letter-scroll');
  const scrollHint = dialog.querySelector('.letter-scroll-hint');
  const next = dialog.querySelector('.letter-next');
  const close = dialog.querySelector('.letter-close');

  body.replaceChildren(
    ...PARAGRAPHS.map((text, idx) => {
      const p = document.createElement('p');
      if (idx === 0) p.className = 'letter-salutation';
      else if (idx === PARAGRAPHS.length - 1) p.className = 'letter-closing';
      p.textContent = text;
      return p;
    })
  );

  let unlockTimer = null;
  let readyToContinue = !onRead;

  const updateScrollHint = () => {
    const remaining = scrollBox.scrollHeight - scrollBox.clientHeight - scrollBox.scrollTop;
    const hasMore = remaining > 14;
    scrollHint.classList.toggle('hidden-hint', !hasMore);
    scrollBox.classList.toggle('has-more', hasMore);
    if (!hasMore && !readyToContinue) {
      readyToContinue = true;
      next.disabled = false;
      if (unlockTimer) {
        window.clearTimeout(unlockTimer);
        unlockTimer = null;
      }
    }
  };

  close.hidden = Boolean(onRead);
  next.textContent = onRead ? 'Devam et ♥' : 'Kapat';
  next.disabled = Boolean(onRead);

  dialog.oncancel = (e) => {
    if (onRead) e.preventDefault();
  };
  dialog.onclose = () => {
    if (unlockTimer) {
      window.clearTimeout(unlockTimer);
      unlockTimer = null;
    }
    scrollBox.onscroll = null;
  };
  close.onclick = () => {
    sound.playUiTap();
    dialog.close();
  };
  next.onclick = () => {
    if (!readyToContinue) return;
    sound.playCardFlip();
    dialog.close();
    onRead?.();
  };

  scrollBox.scrollTop = 0;
  scrollBox.onscroll = updateScrollHint;

  sound.playCardFlip();
  dialog.showModal();
  window.requestAnimationFrame(updateScrollHint);

  if (onRead) {
    unlockTimer = window.setTimeout(() => {
      readyToContinue = true;
      next.disabled = false;
      unlockTimer = null;
    }, 2200);
    scrollBox.focus({ preventScroll: true });
  } else {
    next.focus({ preventScroll: true });
  }
}
