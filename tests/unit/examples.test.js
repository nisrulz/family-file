import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { FILE_EXAMPLES } from '../../src/data/examples.js';
import { allFields } from '../../src/lib/schema.js';
import { createEmptyState, normalizeState } from '../../src/lib/storage.js';
import { buildSummary } from '../../src/lib/summary.js';
import { buildChapters, buildSteps } from '../../src/lib/wizard.js';
import { buildContentMap } from '../../src/lib/overview.js';

const FIELD_KEYS = new Set(allFields(SECTIONS).map((field) => field.k));
const SECTION_IDS = new Set(SECTIONS.map((section) => section.id));
const STEPS = buildSteps(SECTIONS, LISTS);
const CHAPTERS = buildChapters(STEPS, SECTIONS);

function exampleState(example) {
  return normalizeState(
    {
      mode: example.mode,
      form: example.data.form,
      lists: example.data.lists,
      custom: example.data.custom
    },
    SECTIONS,
    LISTS
  );
}

describe('example library', () => {
  it('has unique ids and one blank reset option', () => {
    const ids = FILE_EXAMPLES.map((example) => example.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(FILE_EXAMPLES.length).toBeGreaterThanOrEqual(5);
    const blank = FILE_EXAMPLES.filter((example) => example.reset);
    expect(blank).toHaveLength(1);
    expect(blank[0].data).toBeNull();
    for (const example of FILE_EXAMPLES) {
      expect(example.title, example.id).toBeTruthy();
      expect(example.description, example.id).toBeTruthy();
    }
  });

  it('gives every filled example a mode', () => {
    for (const example of FILE_EXAMPLES) {
      if (example.reset) {
        expect(example.mode).toBeUndefined();
        continue;
      }
      expect(['self', 'other'], example.id).toContain(example.mode);
    }
    const selfExample = FILE_EXAMPLES.find((example) => example.id === 'single-parent');
    expect(selfExample.mode).toBe('self');
    expect(exampleState(selfExample).mode).toBe('self');
  });

  it('uses only valid schema keys in every example', () => {
    for (const example of FILE_EXAMPLES) {
      if (example.reset) continue;
      for (const key of Object.keys(example.data.form || {})) {
        expect(FIELD_KEYS.has(key), `${example.id}.${key}`).toBe(true);
      }
      for (const [listKey, rows] of Object.entries(example.data.lists || {})) {
        const def = LISTS[listKey];
        expect(def, `${example.id}.${listKey}`).toBeTruthy();
        for (const row of rows) {
          for (const key of Object.keys(row)) {
            expect(
              def.columns.some((column) => column.k === key),
              `${example.id}.${listKey}.${key}`
            ).toBe(true);
          }
        }
      }
      for (const sectionId of Object.keys(example.data.custom || {})) {
        expect(SECTION_IDS.has(sectionId), `${example.id}.${sectionId}`).toBe(true);
      }
    }
  });

  it('builds rich, unique examples with working summaries and milestones', () => {
    const titles = new Set();
    for (const example of FILE_EXAMPLES) {
      if (example.reset) continue;
      const state = exampleState(example);
      expect(Object.keys(example.data.form || {}).length, example.id).toBeGreaterThan(10);
      const summary = buildSummary(state.form, state.lists, { mode: state.mode });
      expect(summary.title, example.id).not.toBe('Emergency information');
      expect(titles.has(summary.title), example.id).toBe(false);
      titles.add(summary.title);

      const map = buildContentMap(CHAPTERS, SECTIONS, LISTS, state);
      const done = map.achievements.filter((item) => item.done).length;
      expect(done, example.id).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps the blank option empty', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    expect(Object.values(state.form).every((value) => value === '')).toBe(true);
    for (const rows of Object.values(state.custom)) expect(rows).toEqual([]);
  });
});
