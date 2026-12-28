// Oyun içi sade HUD yönetimi (yalnızca değişen alanları güncelleyerek mobil DOM yükünü azaltır):
// Zelda bölümlerinde 3 deniz yıldızı, Enes bölümlerinde 3 sevimli fok balığı can simgesi,
// 3 özel anı yıldızı yuvası ve puan sayacı.

const STARFISH_SVG = `
<svg class="starfish-icon" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#ffca50" stroke="#bd741f" stroke-width="1.4" stroke-linejoin="round"
    d="M12 2.2c.9 0 1.9 4.5 2.7 5.2.8.7 5.4.5 5.8 1.4.4.9-3.2 3.6-3.5 4.6-.3 1 1.5 5.2.7 5.9-.8.7-4.5-1.7-5.7-1.7s-4.9 2.4-5.7 1.7c-.8-.7 1-4.9.7-5.9-.3-1-3.9-3.7-3.5-4.6.4-.9 5-.7 5.8-1.4.8-.7 1.8-5.2 2.7-5.2z"/>
  <circle cx="12" cy="11.5" r="1.4" fill="#fff4d6"/>
</svg>`;

const SEAL_SVG = `
<svg class="starfish-icon seal-icon" viewBox="0 0 26 26" aria-hidden="true">
  <ellipse cx="13" cy="14.5" rx="10" ry="8.5" fill="#9fb6c8" stroke="#ffffff" stroke-width="1.5"/>
  <ellipse cx="13" cy="16.5" rx="6.2" ry="4.2" fill="#e6f0f7"/>
  <circle cx="9.6" cy="12" r="1.45" fill="#23293a"/>
  <circle cx="16.4" cy="12" r="1.45" fill="#23293a"/>
  <circle cx="9.2" cy="11.5" r="0.45" fill="#ffffff"/>
  <circle cx="16.0" cy="11.5" r="0.45" fill="#ffffff"/>
  <ellipse cx="13" cy="14.6" rx="1.8" ry="1.2" fill="#2b3347"/>
  <path d="M11.1 16.5 Q13 18 14.9 16.5" fill="none" stroke="#3c465c" stroke-width="1.15" stroke-linecap="round"/>
  <path d="M5.5 15.2 L8.2 15.6 M5.6 17.2 L8.3 16.8 M20.5 15.2 L17.8 15.6 M20.4 17.2 L17.7 16.8" stroke="#5b6d82" stroke-width="0.9" stroke-linecap="round"/>
</svg>`;

export class HudController {
  constructor() {
    this.livesEl = document.getElementById('hud-lives');
    this.starsEl = document.getElementById('hud-stars');
    this.scoreEl = document.getElementById('hud-score-value');
    this.levelNameEl = document.getElementById('hud-level-name');
    this.switchBtn = document.getElementById('btn-switch-char');

    this._lastLivesKey = '';
    this._lastStars = -1;
    this._lastScore = null;
    this._lastLevelName = '';
    this._lastSwitchKey = '';
  }

  update({ lives, maxLives = 3, stars, score, levelName, charId, allowCharacterSwitch }) {
    const livesKey = `${charId}:${lives}:${maxLives}`;
    if (livesKey !== this._lastLivesKey) {
      this._lastLivesKey = livesKey;
      const baseIcon = charId === 'enes' ? SEAL_SVG : STARFISH_SVG;
      let livesHtml = '';
      for (let i = 0; i < maxLives; i++) {
        const cls = i < lives ? 'starfish-icon' : 'starfish-icon lost';
        livesHtml += baseIcon.replace('class="starfish-icon', `class="${cls}`);
      }
      this.livesEl.innerHTML = livesHtml;
    }

    if (stars !== this._lastStars) {
      const gained = this._lastStars >= 0 && stars > this._lastStars;
      this._lastStars = stars;
      let starsHtml = '';
      for (let i = 0; i < 3; i++) {
        const collected = i < stars;
        starsHtml += `<span class="mem-star ${collected ? 'collected' : 'empty'}">⭐</span>`;
      }
      this.starsEl.innerHTML = starsHtml;
      if (gained) this.starsEl.children[stars-1]?.classList.add('earned');
    }

    if (score !== this._lastScore) {
      this._lastScore = score;
      this.scoreEl.textContent = String(score);
    }

    if (levelName && levelName !== this._lastLevelName) {
      this._lastLevelName = levelName;
      this.levelNameEl.textContent = levelName;
    }

    if (this.switchBtn) {
      const switchKey = `${Boolean(allowCharacterSwitch)}:${charId}`;
      if (switchKey !== this._lastSwitchKey) {
        this._lastSwitchKey = switchKey;
        if (allowCharacterSwitch) {
          this.switchBtn.classList.remove('hidden');
          this.switchBtn.textContent = charId === 'zelda' ? '🔄 Zelda' : '🔄 Enes';
        } else {
          this.switchBtn.classList.add('hidden');
        }
      }
    }
  }
}
