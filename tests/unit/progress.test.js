import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { computeProgress, isFilled, rowHasData, sectionHasData } from '../../src/lib/progress.js';
import { createEmptyState } from '../../src/lib/storage.js';

describe('progress', () => {
  it('is zero on an empty form, even with seeded checklists', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    expect(computeProgress(SECTIONS, LISTS, state).percent).toBe(0);
  });

  it('counts a filled field', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.form.father_name = 'Ramesh';
    const result = computeProgress(SECTIONS, LISTS, state);
    expect(result.done).toBe(1);
    expect(result.percent).toBeGreaterThan(0);
  });

  it('ignores an empty added row', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.lists.meds.push({ who: '', name: '', dose: '', when: '', for: '' });
    expect(computeProgress(SECTIONS, LISTS, state).done).toBe(0);
  });

  it('counts filled cells in a row', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.lists.meds.push({ who: 'Father', name: 'Telma', dose: '', when: '', for: '' });
    const result = computeProgress(SECTIONS, LISTS, state);
    expect(result.done).toBe(2);
  });

  it('counts an own detail row', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.custom.basics.push({ label: 'Family trust', value: 'Managed by Ram Prakash' });
    expect(computeProgress(SECTIONS, LISTS, state).done).toBe(2);
  });

  it('counts a ticked checklist item', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.lists.review[0].done = true;
    expect(computeProgress(SECTIONS, LISTS, state).done).toBeGreaterThan(0);
  });

  it('never goes above 100 percent', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    for (const key of Object.keys(state.form)) state.form[key] = 'x';
    for (const rows of Object.values(state.lists)) {
      for (const row of rows) {
        for (const key of Object.keys(row)) {
          if (typeof row[key] === 'boolean') row[key] = true;
          else row[key] = 'x';
        }
      }
    }
    for (const rows of Object.values(state.custom)) {
      rows.push({ label: 'x', value: 'y' });
    }
    const result = computeProgress(SECTIONS, LISTS, state);
    expect(result.percent).toBeLessThanOrEqual(100);
    expect(result.percent).toBe(100);
  });

  it('has small helpers with clear behaviour', () => {
    expect(isFilled('  ')).toBe(false);
    expect(isFilled(' x ')).toBe(true);
    expect(rowHasData({ name: '', done: true }, [{ k: 'name' }, { k: 'done', type: 'checkbox' }])).toBe(true);
  });

  it('tells when a section has data to print', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    const home = SECTIONS.find((section) => section.id === 'home');
    expect(sectionHasData(home, state, LISTS)).toBe(false);
    state.custom.home.push({ label: 'Note', value: 'Keep' });
    expect(sectionHasData(home, state, LISTS)).toBe(true);
  });
});
