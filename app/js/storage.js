const STORAGE_KEY = "loopcraft_studio_state_v1";

export const DEFAULT_STATE = {
  challenges: {}, // { [id]: { status: 'gold'|'silver', hintsRevealed: number, draft: string } }
  superChecklists: {}, // { [superId]: { [idx]: boolean } }
  superHints: {}, // { [superId]: number }
  notes: {}, // { [topicId]: [{ id: string, title: string, body: string, updatedAt: string }] }
  arenaStreak: 0,
  bestArenaStreak: 0,
};

let cloudSaveHook = null;

/**
 * Registers an optional owner-only cloud persistence hook.
 * Guests never attach/trigger cloud writes; only authenticated Owner sessions sync to Firebase.
 */
export function setCloudSaveHook(fn) {
  cloudSaveHook = fn;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      notes: parsed.notes || {},
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state, { immediateCloud = false, skipCloud = false } = {}) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
  if (!skipCloud && typeof cloudSaveHook === "function") {
    cloudSaveHook(state, immediateCloud);
  }
}

export function replaceLocalStateFromCloud(targetState, cloudData) {
  const merged = {
    ...structuredClone(DEFAULT_STATE),
    challenges: cloudData.challenges || {},
    superChecklists: cloudData.superChecklists || {},
    superHints: cloudData.superHints || {},
    notes: cloudData.notes || {},
    arenaStreak: Number(cloudData.arenaStreak) || 0,
    bestArenaStreak: Number(cloudData.bestArenaStreak) || 0,
  };
  Object.assign(targetState, merged);
  saveState(targetState, { skipCloud: true });
}

export function getChallengeRecord(state, challengeId) {
  if (!state.challenges[challengeId]) {
    state.challenges[challengeId] = {
      status: null,
      hintsRevealed: 0,
      draft: null,
    };
  }
  return state.challenges[challengeId];
}

export function markChallengeSolved(state, challengeId, hintsUsed) {
  const rec = getChallengeRecord(state, challengeId);
  const earned = hintsUsed === 0 ? "gold" : "silver";
  if (rec.status !== "gold") {
    rec.status = earned;
  }
  saveState(state, { immediateCloud: true });
  return earned;
}

export function resetChallengeForGold(state, challengeId) {
  const rec = getChallengeRecord(state, challengeId);
  rec.hintsRevealed = 0;
  rec.draft = null;
  saveState(state, { immediateCloud: true });
}

export function clearAllProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return structuredClone(DEFAULT_STATE);
}
