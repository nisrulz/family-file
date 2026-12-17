import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { SAMPLE_FORM, SAMPLE_LISTS, SAMPLE_CUSTOM } from '../../src/data/sample.js';
import { buildChapters, buildSteps } from '../../src/lib/wizard.js';
import { createEmptyState, normalizeState } from '../../src/lib/storage.js';
import { buildContentMap } from '../../src/lib/overview.js';

const STEPS = buildSteps(SECTIONS, LISTS);
const CHAPTERS = buildChapters(STEPS, SECTIONS);

function sampleState() {
  return normalizeState(
    { form: SAMPLE_FORM, lists: SAMPLE_LISTS, custom: SAMPLE_CUSTOM },
    SECTIONS,
    LISTS
  );
}

describe('content map', () => {
  it('gives every chapter a progress record and status', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    const map = buildContentMap(CHAPTERS, SECTIONS, LISTS, state);

    expect(map.chapters).toHaveLength(CHAPTERS.length);
    for (const chapter of map.chapters) {
      if (chapter.id === 'welcome' || chapter.id === 'finish') {
        expect(chapter.progress).toBeNull();
        continue;
      }
      expect(chapter.progress, chapter.id).toBeTruthy();
      expect(chapter.status, chapter.id).toBe('Not started');
    }
  });

  it('shows practical milestones for the example file', () => {
    const map = buildContentMap(CHAPTERS, SECTIONS, LISTS, sampleState());
    const done = map.achievements.filter((item) => item.done).map((item) => item.id);

    expect(done).toContain('basics');
    expect(done).toContain('contacts');
    expect(done).toContain('medicines');
    expect(done).toContain('money');
    expect(done).toContain('papers');
    expect(done).toContain('wishes');
    expect(done).toContain('shared');
    expect(done).not.toContain('review');
  });

  it('starts with no completed milestones on a blank file', () => {
    const map = buildContentMap(CHAPTERS, SECTIONS, LISTS, createEmptyState(SECTIONS, LISTS));
    expect(map.achievements.every((item) => item.done === false)).toBe(true);
  });

  it('marks the yearly review milestone after a tick', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    state.lists.review[0].done = true;
    const map = buildContentMap(CHAPTERS, SECTIONS, LISTS, state);
    expect(map.achievements.find((item) => item.id === 'review').done).toBe(true);
  });
});
