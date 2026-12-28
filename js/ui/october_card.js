import { drawCharacterHead, getStoryObjectImage } from '../assets.js';
import { drawGoldStarfishNecklace } from '../engine/player.js';
import { sound } from '../audio.js';

// Gerçek iç sayfa hazır olduğunda yolunu buraya eklemek yeterli.
const insidePhoto = null;
const dialog = document.getElementById('green-card-overlay');
const cover = document.getElementById('card-cover');
let done = null;
let openedAt = 0;

export function openOctoberCard(onClose = null) {
  if (dialog.open) return;
  openedAt = performance.now();
  done = onClose;
  dialog.classList.remove('unfolded');
  renderCollage();
  dialog.showModal();
  cover.focus();
}
export function dismissOctoberCard() {
  done = null;
  if (dialog.open) dialog.close();
}
cover.onclick = () => {
  if (performance.now()-openedAt < 220) return;
  sound.playCardFlip();
  dialog.classList.add('unfolded');
  document.getElementById('btn-green-card-close').focus();
};
document.getElementById('btn-green-card-close').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  const callback = done;
  done = null;
  callback?.();
});
function renderCollage() {
    const collageCanvas = document.getElementById("green-card-collage");
    if (!collageCanvas) return;
    if (insidePhoto) {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(collageCanvas.width/image.width,collageCanvas.height/image.height);
        const w = image.width*scale,h = image.height*scale;
        const ctx = collageCanvas.getContext('2d');
        ctx.clearRect(0,0,collageCanvas.width,collageCanvas.height);
        ctx.drawImage(image,(collageCanvas.width-w)/2,(collageCanvas.height-h)/2,w,h);
      };
      image.src = insidePhoto;
    }
    const ctx = collageCanvas.getContext('2d');
    const w = collageCanvas.width;
    const h = collageCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // El yapımı nane yeşili kağıt dokulu kolaj zemini
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#d1fae5');
    bg.addColorStop(1, '#a7f3d0');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, 16);
    ctx.fill();

    // İnce kağıt nokta deseni
    ctx.fillStyle = 'rgba(22, 163, 74, 0.1)';
    for (let gy = 18; gy < h - 12; gy += 22) {
      for (let gx = 18; gx < w - 12; gx += 22) {
        ctx.beginPath();
        ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Sol büyük polaroid fotoğraf (Zelda)
    ctx.save();
    ctx.translate(w * 0.29, h * 0.52);
    ctx.rotate(-0.09);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(-56, -64, 118, 136);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 2;
    ctx.fillRect(-58, -68, 116, 134);
    ctx.strokeRect(-58, -68, 116, 134);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(-50, -60, 100, 94);
    drawCharacterHead(ctx, 'zelda', 'mutlu', 0, -6, 33, 1, { showDecor: false, noShadow: true });
    drawGoldStarfishNecklace(ctx, 0, 23, 1.2, 1.05, 0);
    // Üst sarı washi bant
    ctx.fillStyle = 'rgba(251, 191, 36, 0.78)';
    ctx.fillRect(-22, -74, 44, 12);
    ctx.fillStyle = '#15803d';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Zelda ⭐', 0, 52);
    ctx.restore();

    // Sağ büyük polaroid fotoğraf (Enes)
    ctx.save();
    ctx.translate(w * 0.71, h * 0.53);
    ctx.rotate(0.08);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.fillRect(-56, -64, 118, 136);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#86efac';
    ctx.lineWidth = 2;
    ctx.fillRect(-58, -68, 116, 134);
    ctx.strokeRect(-58, -68, 116, 134);
    ctx.fillStyle = '#fce7f3';
    ctx.fillRect(-50, -60, 100, 94);
    drawCharacterHead(ctx, 'enes', 'mutlu', 0, -6, 33, -1, { showDecor: false, noShadow: true });
    // Üst pembe washi bant
    ctx.fillStyle = 'rgba(244, 114, 182, 0.75)';
    ctx.fillRect(-22, -74, 44, 12);
    ctx.fillStyle = '#15803d';
    ctx.font = '900 12px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Enes 🦭', 0, 52);
    ctx.restore();

    // Ortada kalp & alt ortada minik anı kartı süsü
    const cardImg = getStoryObjectImage('yesil_ani_karti');
    if (cardImg) {
      ctx.drawImage(cardImg, w / 2 - 20, h - 46, 40, 40);
    }
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('❤️', w / 2, 36);
  }

