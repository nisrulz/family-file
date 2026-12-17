import { describe, expect, it } from 'vitest';
import {
  PREFS_KEY,
  PREFS_VERSION,
  clampTextScale,
  findStepIndexByHash,
  initialTextScale,
  initialTheme,
  loadPrefs,
  savePrefs,
  stepTextScale
} from '../../src/lib/prefs.js';

class MemoryStorage {
  constructor() {
    this.data = new Map();
  }
  getItem(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }
  setItem(key, value) {
    this.data.set(key, String(value));
  }
}

describe('preferences', () => {
  it('saves and loads prefs', () => {
    const storage = new MemoryStorage();
    expect(savePrefs(storage, { textScale: 1.2, stepId: 'basics-1' })).toBe(true);
    expect(loadPrefs(storage)).toEqual({ textScale: 1.2, stepId: 'basics-1' });
  });

  it('starts with empty prefs for broken or missing storage', () => {
    const storage = new MemoryStorage();
    storage.setItem(PREFS_KEY, '{broken');
    expect(loadPrefs(storage)).toEqual({});
    expect(loadPrefs(null)).toEqual({});
    expect(savePrefs(null, {})).toBe(false);
  });

  it('writes the schema version and drops unknown or invalid values', () => {
    const storage = new MemoryStorage();
    expect(
      savePrefs(storage, {
        textScale: 9,
        stepId: 'x'.repeat(200),
        theme: 'neon',
        unknown: 'ignored'
      })
    ).toBe(true);

    const raw = JSON.parse(storage.getItem(PREFS_KEY));
    expect(raw.version).toBe(PREFS_VERSION);
    expect(raw.textScale).toBe(1.4);
    expect(raw.theme).toBeUndefined();
    expect(raw.unknown).toBeUndefined();
    expect(raw.stepId.length).toBeLessThanOrEqual(80);

    storage.setItem(PREFS_KEY, JSON.stringify({ version: 99, textScale: 1.2 }));
    expect(loadPrefs(storage)).toEqual({});
  });

  it('defaults to dark theme and remembers a chosen theme', () => {
    expect(initialTheme({})).toBe('dark');
    expect(initialTheme({ theme: 'neon' })).toBe('dark');
    expect(initialTheme({ theme: 'light' })).toBe('light');

    const storage = new MemoryStorage();
    savePrefs(storage, { theme: 'light' });
    expect(loadPrefs(storage)).toMatchObject({ theme: 'light' });
  });

  it('survives storage that throws', () => {
    const blocked = {
      getItem() {
        throw new Error('blocked');
      },
      setItem() {
        throw new Error('blocked');
      }
    };
    expect(loadPrefs(blocked)).toEqual({});
    expect(savePrefs(blocked, { theme: 'light' })).toBe(false);
  });

  it('clamps the text scale and migrates bigText', () => {
    expect(clampTextScale(5)).toBe(1.4);
    expect(clampTextScale(0.1)).toBe(0.9);
    expect(clampTextScale('large')).toBe(1);
    expect(initialTextScale({})).toBe(1);
    expect(initialTextScale({ bigText: true })).toBe(1.15);
    expect(initialTextScale({ textScale: 9 })).toBe(1.4);
  });

  it('steps the text scale by one tenth', () => {
    expect(stepTextScale(1, 1)).toBe(1.1);
    expect(stepTextScale(1.4, 1)).toBe(1.4);
    expect(stepTextScale(0.9, -1)).toBe(0.9);
  });

  it('finds a step by id or anchor in the hash', () => {
    const steps = [
      { id: 'basics-1' },
      { id: 'basics-2', anchor: 'custom-basics' }
    ];
    expect(findStepIndexByHash('#step=basics-1', steps)).toBe(0);
    expect(findStepIndexByHash('#step=custom-basics', steps)).toBe(1);
    expect(findStepIndexByHash('#step=missing', steps)).toBe(-1);
    expect(findStepIndexByHash('', steps)).toBe(-1);
  });
});
