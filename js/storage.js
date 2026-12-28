const STORAGE_KEY = 'zelda_enes_maceralari_save_v2';

const DEFAULT_SAVE = {
  unlockedLevel: 2,
  stars: {},            // { [levelId]: 0..3 }
  bestScores: {},       // { [levelId]: number }
  completed: {},        // { [levelId]: true }
  collectedMemories: {}, // { [assetKey]: true }
  soundEnabled: true,
  hasStarted: false,
  migratedTo8Levels: true,
};

function cloneDefaults() {
  return {
    unlockedLevel: DEFAULT_SAVE.unlockedLevel,
    stars: {},
    bestScores: {},
    completed: {},
    collectedMemories: {},
    soundEnabled: DEFAULT_SAVE.soundEnabled,
    hasStarted: DEFAULT_SAVE.hasStarted,
    migratedTo8Levels: true,
  };
}

/**
 * 9 bölümden 8 bölüme geçerken eski 1. bölüm (Karasu) ilerlemesini/yıldızlarını
 * kaybetmeden yeni 2. bölüme (Zelda'nın Doğum Günü) tek seferlik aktarır.
 */
function migrateSaveIfNeeded(save) {
  if (save.migratedTo8Levels) {
    if (save.unlockedLevel < 1) {
      save.unlockedLevel = 1;
      writeSave(save);
    }
    return save;
  }

  const migratedStars = {};
  const migratedScores = {};
  const migratedCompleted = {};

  if (save.stars && save.stars[1] !== undefined) {
    migratedStars[2] = save.stars[1];
  }
  if (save.bestScores && save.bestScores[1] !== undefined) {
    migratedScores[2] = save.bestScores[1];
  }
  if (save.completed && save.completed[1]) {
    migratedCompleted[2] = true;
  }

  const nextUnlocked = migratedCompleted[2] ? Math.max(3, save.unlockedLevel || 2) : Math.max(2, save.unlockedLevel || 2);

  const migrated = {
    ...save,
    unlockedLevel: Math.min(8, nextUnlocked),
    stars: migratedStars,
    bestScores: migratedScores,
    completed: migratedCompleted,
    collectedMemories: { ...(save.collectedMemories || {}) },
    migratedTo8Levels: true,
  };
  writeSave(migrated);
  return migrated;
}

export function loadSave() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    const merged = {
      ...cloneDefaults(),
      ...parsed,
      stars: { ...(parsed.stars || {}) },
      bestScores: { ...(parsed.bestScores || {}) },
      completed: { ...(parsed.completed || {}) },
      collectedMemories: { ...(parsed.collectedMemories || {}) },
      migratedTo8Levels: Boolean(parsed.migratedTo8Levels),
    };
    return migrateSaveIfNeeded(merged);
  } catch {
    return cloneDefaults();
  }
}

export function writeSave(data) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Gizli sekme vb. durumlarda oyun bozulmasın
  }
}

/**
 * Daha önce kazanılmış yıldızlar varsa ama collectedMemories henüz dolmamışsa,
 * mevcut ilerlemeyi koruyarak o bölümün anı objelerini geriye dönük eşitler.
 */
export function syncLegacyMemories(levelsMeta, getLevelMemoriesFn) {
  const save = loadSave();
  let changed = false;

  for (const lvl of levelsMeta) {
    if (!lvl.ready || !lvl.data) continue;
    const earned = Number(save.stars[lvl.id] || 0);
    if (earned <= 0) continue;

    const mems = getLevelMemoriesFn(lvl);
    const alreadyOwned = mems.filter((m) => save.collectedMemories[m.assetKey]).length;
    if (alreadyOwned < earned) {
      for (let i = 0; i < Math.min(earned, mems.length); i++) {
        if (!save.collectedMemories[mems[i].assetKey]) {
          save.collectedMemories[mems[i].assetKey] = true;
          changed = true;
        }
      }
    }
  }

  if (changed) writeSave(save);
  return save;
}

export function recordMemoryCollected(assetKey, levelId = null) {
  if (!assetKey) return loadSave();
  const save = loadSave();
  save.hasStarted = true;
  if (!save.collectedMemories[assetKey]) {
    save.collectedMemories[assetKey] = true;
  }
  if (levelId !== null && levelId !== undefined) {
    // Bölüm tamamlanmadan çıkılsa bile toplanan anı sayısını koru
    save.stars[levelId] = Math.max(save.stars[levelId] || 0, 1);
  }
  writeSave(save);
  return save;
}

export function recordLevelCompletion(levelId, starsEarned, score, totalLevels = 8, collectedKeys = []) {
  const save = loadSave();
  save.hasStarted = true;
  save.completed[levelId] = true;
  for (const key of collectedKeys) {
    if (key) save.collectedMemories[key] = true;
  }
  const prevStars = save.stars[levelId] || 0;
  save.stars[levelId] = Math.max(prevStars, Math.min(3, starsEarned));
  const prevScore = save.bestScores[levelId] || 0;
  save.bestScores[levelId] = Math.max(prevScore, score);
  if (levelId >= save.unlockedLevel && levelId < totalLevels) {
    save.unlockedLevel = levelId + 1;
  }
  writeSave(save);
  return save;
}

export function markStarted(levelId = null) {
  const save = loadSave();
  if (!save.hasStarted || (levelId !== null && save.lastPlayedLevelId !== levelId)) {
    save.hasStarted = true;
    if (levelId !== null) save.lastPlayedLevelId = levelId;
    writeSave(save);
  }
  return save;
}

export function setSoundPreference(enabled) {
  const save = loadSave();
  save.soundEnabled = Boolean(enabled);
  writeSave(save);
  return save;
}

export function getTotalStars(save) {
  return Object.values(save.stars || {}).reduce((sum, n) => sum + (Number(n) || 0), 0);
}

export function getCollectedMemoriesCount(save) {
  return Object.values(save.collectedMemories || {}).filter(Boolean).length;
}
