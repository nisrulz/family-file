import { beforeEach, describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import {
  LEGACY_KEY,
  STORAGE_KEY,
  MAX_BACKUP_CHARS,
  MAX_CUSTOM_ROWS,
  MAX_LIST_ROWS,
  MAX_TEXT_LENGTH,
  clearState,
  createEmptyState,
  loadState,
  normalizeState,
  parseBackup,
  saveState,
  serializeBackup
} from '../../src/lib/storage.js';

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
  removeItem(key) {
    this.data.delete(key);
  }
}

let storage;

beforeEach(() => {
  storage = new MemoryStorage();
});

describe('state', () => {
  it('starts empty, with seeded checklists', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    expect(state.mode).toBe('');
    expect(state.form.father_name).toBe('');
    expect(state.lists.identity.length).toBe(LISTS.identity.seed.length);
    expect(state.lists.review[0].done).toBe(false);
    expect(state.custom.basics).toEqual([]);
  });

  it('saves the chosen mode and defaults old data to someone else', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.mode = 'self';
    expect(saveState(storage, state)).toBe(true);
    expect(loadState(storage, SECTIONS, LISTS).mode).toBe('self');

    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 2, form: { father_name: 'Ramesh' } })
    );
    expect(loadState(storage, SECTIONS, LISTS).mode).toBe('other');

    expect(normalizeState({ mode: '', form: {} }, SECTIONS, LISTS).mode).toBe('');
    expect(normalizeState({ mode: 'neighbour', form: {} }, SECTIONS, LISTS).mode).toBe('');
  });

  it('saves and loads a round trip', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.form.father_name = 'Ramesh';
    state.lists.meds.push({ who: 'Father', name: 'Telma', dose: '40 mg', when: '', for: '' });
    state.custom.basics.push({ label: 'Nickname', value: 'Papa' });

    expect(saveState(storage, state)).toBe(true);
    const loaded = loadState(storage, SECTIONS, LISTS);

    expect(loaded.form.father_name).toBe('Ramesh');
    expect(loaded.lists.meds[0].name).toBe('Telma');
    expect(loaded.custom.basics[0]).toEqual({ label: 'Nickname', value: 'Papa' });
  });

  it('migrates data from the old one-file version', () => {
    storage.setItem(
      LEGACY_KEY,
      JSON.stringify({
        fields: { father_name: 'Old name', mother_name: 'Old mother' },
        lists: { meds: [{ name: 'Old medicine' }] },
        printAll: true
      })
    );

    const loaded = loadState(storage, SECTIONS, LISTS);
    expect(loaded.form.father_name).toBe('Old name');
    expect(loaded.form.mother_name).toBe('Old mother');
    expect(loaded.lists.meds[0].name).toBe('Old medicine');
    expect(loaded.printAll).toBe(true);
  });

  it('ignores a broken saved value', () => {
    storage.setItem(STORAGE_KEY, '{not json');
    const loaded = loadState(storage, SECTIONS, LISTS);
    expect(loaded.form.father_name).toBe('');
  });

  it('keeps unknown keys and columns so no data is lost', () => {
    const state = normalizeState(
      {
        form: { father_name: 'Ramesh', future_field: 'keep me too' },
        lists: { banks: [{ bank: 'SBI', future_column: 'keep me' }] }
      },
      SECTIONS,
      LISTS
    );
    expect(state.form.father_name).toBe('Ramesh');
    expect(state.form.future_field).toBe('keep me too');
    expect(state.lists.banks[0].bank).toBe('SBI');
    expect(state.lists.banks[0].future_column).toBe('keep me');
  });

  it('clears both the new and the old key', () => {
    storage.setItem(STORAGE_KEY, '{}');
    storage.setItem(LEGACY_KEY, '{}');
    clearState(storage);
    expect(storage.getItem(STORAGE_KEY)).toBeNull();
    expect(storage.getItem(LEGACY_KEY)).toBeNull();
  });

  it('works when the browser blocks storage', () => {
    const state = loadState(null, SECTIONS, LISTS);
    expect(state.form.father_name).toBe('');
    expect(saveState(null, state)).toBe(false);
    expect(clearState(null)).toBe(false);
  });

  it('ignores prototype pollution keys in saved data', () => {
    const payload = JSON.parse(
      JSON.stringify({
        form: { father_name: 'Ramesh', ['__proto__']: { polluted: true }, constructor: 'bad' },
        lists: { banks: [{ bank: 'SBI', ['__proto__']: 'bad', prototype: 'bad' }] },
        custom: { basics: [{ label: 'Nickname', value: 'Papa' }] }
      })
    );
    const state = normalizeState(payload, SECTIONS, LISTS);
    expect(state.form.father_name).toBe('Ramesh');
    expect(Object.prototype.hasOwnProperty.call(state.form, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(state.form, 'constructor')).toBe(false);
    expect(state.form.polluted).toBeUndefined();
    expect(state.lists.banks[0].bank).toBe('SBI');
    expect(Object.prototype.hasOwnProperty.call(state.lists.banks[0], 'prototype')).toBe(false);
    expect({}.polluted).toBeUndefined();
  });

  it('rejects an unknown version and unknown list or section ids', () => {
    const wrongVersion = normalizeState(
      { version: 99, form: { father_name: 'Asha' } },
      SECTIONS,
      LISTS
    );
    expect(wrongVersion.form.father_name).toBe('');

    const state = normalizeState(
      {
        version: 2,
        lists: { not_a_list: [{ name: 'x' }] },
        custom: { not_a_section: [{ label: 'x', value: 'y' }] }
      },
      SECTIONS,
      LISTS
    );
    expect(state.lists.not_a_list).toBeUndefined();
    expect(state.custom.not_a_section).toBeUndefined();
  });

  it('moves the old English answer to the new option', () => {
    const state = normalizeState({ form: { english: 'Some' } }, SECTIONS, LISTS);
    expect(state.form.english).toBe('Little');
  });

  it('caps hostile backup sizes and row counts', () => {
    const longText = 'x'.repeat(MAX_TEXT_LENGTH + 100);
    const rows = Array.from({ length: MAX_LIST_ROWS + 10 }, (_, index) => ({ name: 'Row ' + index }));
    const customRows = Array.from({ length: MAX_CUSTOM_ROWS + 10 }, () => ({
      label: 'Label',
      value: 'Value'
    }));
    const state = normalizeState(
      {
        form: { father_name: longText },
        lists: { meds: rows },
        custom: { basics: customRows }
      },
      SECTIONS,
      LISTS
    );
    expect(state.form.father_name).toHaveLength(MAX_TEXT_LENGTH);
    expect(state.lists.meds).toHaveLength(MAX_LIST_ROWS);
    expect(state.custom.basics).toHaveLength(MAX_CUSTOM_ROWS);
  });
});

describe('backup files', () => {
  it('serialises and parses', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.mode = 'self';
    state.form.mother_name = 'Sushila';
    const text = serializeBackup(state, new Date('2026-12-09T10:00:00Z'));
    const data = parseBackup(text);
    expect(data.savedAt).toContain('2026-12-09');
    expect(data.mode).toBe('self');
    expect(data.form.mother_name).toBe('Sushila');
  });

  it('treats an old backup without a mode as someone else', () => {
    const data = parseBackup(JSON.stringify({ version: 2, form: { father_name: 'Ramesh' } }));
    expect(normalizeState(data, SECTIONS, LISTS).mode).toBe('other');
  });

  it('rejects a file that is not a backup', () => {
    expect(() => parseBackup('{"hello":"world"}')).toThrow();
    expect(() => parseBackup('not json')).toThrow();
  });

  it('rejects a backup that is too large', () => {
    expect(() => parseBackup('{"form":{}}' + ' '.repeat(MAX_BACKUP_CHARS))).toThrow();
  });
});
