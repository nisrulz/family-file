/** Load and save small interface preferences. They never enter a backup. */

export const PREFS_KEY = 'family-file-prefs';
export const PREFS_VERSION = 1;
export const MIN_TEXT_SCALE = 0.9;
export const MAX_TEXT_SCALE = 1.4;
const DEFAULT_TEXT_SCALE = 1;
const LEGACY_BIG_TEXT_SCALE = 1.15;
const TEXT_SCALE_STEP = 0.1;
const MAX_STEP_ID_LENGTH = 80;
const THEMES = ['dark', 'light'];
const DEFAULT_THEME = 'dark';

function isRecord(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function sanitizePrefs(input) {
  if (!isRecord(input)) return {};
  const prefs = {};
  if (typeof input.textScale === 'number' && Number.isFinite(input.textScale)) {
    prefs.textScale = clampTextScale(input.textScale);
  }
  if (typeof input.stepId === 'string') {
    prefs.stepId = input.stepId.slice(0, MAX_STEP_ID_LENGTH);
  }
  if (typeof input.theme === 'string' && THEMES.includes(input.theme)) {
    prefs.theme = input.theme;
  }
  if (typeof input.bigText === 'boolean') prefs.bigText = input.bigText;
  return prefs;
}

export function loadPrefs(storage) {
  if (!storage) return {};
  try {
    const raw = storage.getItem(PREFS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!isRecord(parsed)) return {};
    if (parsed.version !== undefined && parsed.version !== PREFS_VERSION) return {};
    return sanitizePrefs(parsed);
  } catch (error) {
    return {};
  }
}

export function savePrefs(storage, prefs) {
  if (!storage) return false;
  try {
    storage.setItem(PREFS_KEY, JSON.stringify({ version: PREFS_VERSION, ...sanitizePrefs(prefs) }));
    return true;
  } catch (error) {
    // Preferences are a convenience. Ignore a blocked storage.
    return false;
  }
}

export function clampTextScale(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_TEXT_SCALE;
  return Math.min(MAX_TEXT_SCALE, Math.max(MIN_TEXT_SCALE, value));
}

export function initialTextScale(prefs) {
  if (typeof prefs.textScale === 'number') return clampTextScale(prefs.textScale);
  if (prefs.bigText) return clampTextScale(LEGACY_BIG_TEXT_SCALE);
  return DEFAULT_TEXT_SCALE;
}

export function initialTheme(prefs) {
  return prefs && prefs.theme === 'light' ? 'light' : DEFAULT_THEME;
}

export function stepTextScale(current, direction) {
  const next = Math.round((clampTextScale(current) + direction * TEXT_SCALE_STEP) * 10) / 10;
  return clampTextScale(next);
}

export function findStepIndexByHash(hash, steps) {
  const match = /^#step=(.+)$/.exec(hash || '');
  if (!match) return -1;
  const stepId = match[1];
  return steps.findIndex((step) => step.id === stepId || step.anchor === stepId);
}
