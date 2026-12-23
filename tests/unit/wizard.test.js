import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { allFields, sectionFields } from '../../src/lib/schema.js';
import { localizeLists, localizeSections } from '../../src/lib/copy.js';
import { buildChapters, buildSteps } from '../../src/lib/wizard.js';

const steps = buildSteps(SECTIONS, LISTS);
const formSteps = steps.filter((step) => step.kind === 'form');

function blockRows(block) {
  if (block.kind === 'grid') return Math.ceil(block.fields.length / (block.cols || 2));
  if (block.kind === 'panes') {
    return Math.max(...block.panes.map((pane) => Math.ceil(pane.fields.length / 2)));
  }
  if (block.kind === 'list') return 2;
  if (block.kind === 'custom') return 1.2;
  return 0.5;
}

function stepRows(step) {
  return step.blocks.reduce((total, block) => total + blockRows(block), 0);
}

describe('wizard steps', () => {
  it('starts with a welcome page and ends with the review', () => {
    expect(steps[0].kind).toBe('welcome');
    expect(steps[1]).toMatchObject({ kind: 'who', id: 'who', chapterTitle: 'Start' });
    expect(steps[steps.length - 1].kind).toBe('review');
    expect(steps.length).toBeGreaterThan(20);
  });

  it('gives every page a unique id and a title', () => {
    const ids = steps.map((step) => step.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const step of steps) expect(step.title, step.id).toBeTruthy();
  });

  it('keeps each page short enough to fit a screen', () => {
    for (const step of formSteps) {
      expect(stepRows(step), step.id).toBeLessThanOrEqual(5.5);
    }
  });

  it('shows every section', () => {
    for (const section of SECTIONS) {
      expect(formSteps.some((step) => step.sectionId === section.id), section.id).toBe(true);
    }
  });

  it('covers every field exactly once', () => {
    const shown = formSteps.flatMap((step) => sectionFields(step).map((field) => field.k));
    const expected = allFields(SECTIONS).map((field) => field.k);
    expect(shown.slice().sort()).toEqual(expected.slice().sort());
  });

  it('shows every list that a section uses', () => {
    const used = SECTIONS.flatMap((section) =>
      section.blocks
        .filter((block) => block.kind === 'list')
        .map((block) => block.key)
    );
    const shown = new Set(
      formSteps
        .flatMap((step) => step.blocks)
        .filter((block) => block.kind === 'list')
        .map((block) => block.key)
    );
    expect([...shown].sort()).toEqual([...new Set(used)].sort());
  });

  it('pages the long checklists instead of scrolling', () => {
    const identity = formSteps.filter((step) => step.slice && step.slice.listKey === 'identity');
    const review = formSteps.filter((step) => step.slice && step.slice.listKey === 'review');
    expect(identity.length).toBe(Math.ceil(LISTS.identity.seed.length / 5));
    expect(review.length).toBe(Math.ceil(LISTS.review.seed.length / 5));
    expect(identity[0].slice.start).toBe(0);
    expect(identity[0].slice.end).toBe(5);
  });

  it('starts every section with its lead text', () => {
    for (const section of SECTIONS) {
      const own = formSteps.filter((step) => step.sectionId === section.id);
      if (!section.lead) continue;
      expect(own[0].lead).toBe(section.lead);
      for (const later of own.slice(1)) expect(later.lead).toBeFalsy();
    }
  });

  it('splits long grids into balanced chunks', () => {
    const fields = Array.from({ length: 17 }, (_, index) => ({
      k: 'f' + index,
      label: 'Field ' + index,
      ph: 'Example'
    }));
    const section = {
      id: 'split-test',
      title: 'Split test',
      blocks: [{ kind: 'grid', cols: 3, fields }]
    };
    const splitSteps = buildSteps([section], {}).filter((step) => step.kind === 'form');
    expect(splitSteps).toHaveLength(2);
    const sizes = splitSteps.map((step) => step.blocks[0].fields.length);
    expect(sizes.reduce((sum, size) => sum + size, 0)).toBe(17);
    expect(Math.abs(sizes[0] - sizes[1])).toBeLessThanOrEqual(1);
  });

  it('marks which person each pane page belongs to', () => {
    const paneSteps = formSteps.filter((step) => step.person);
    expect(paneSteps.length).toBeGreaterThan(4);
    expect(paneSteps.some((step) => step.person === 1)).toBe(true);
    expect(paneSteps.some((step) => step.person === 2)).toBe(true);
    expect(paneSteps.every((step) => step.part >= 1)).toBe(true);
  });

  it('keeps the legacy field keys so old data still loads', () => {
    const keys = allFields(SECTIONS).map((field) => field.k);
    expect(keys).toContain('father_name');
    expect(keys).toContain('mother_name');
    expect(keys).toContain('first_relation');
  });

  it('keeps the same step ids and drops hidden fields in self mode', () => {
    const selfSections = localizeSections(SECTIONS, 'self');
    const selfSteps = buildSteps(selfSections, localizeLists(LISTS, 'self'));
    expect(selfSteps.map((step) => step.id)).toEqual(steps.map((step) => step.id));

    const selfForm = selfSteps.filter((step) => step.kind === 'form');
    const keys = selfForm.flatMap((step) => sectionFields(step).map((field) => field.k));
    expect(keys).not.toContain('first_relation');
    expect(keys).not.toContain('prepared_by');
    const expected = allFields(selfSections).map((field) => field.k);
    expect(keys.slice().sort()).toEqual(expected.slice().sort());

    const firstBasics = selfForm.find((step) => step.id === 'basics-1');
    expect(firstBasics.title).toBe('You');
    expect(firstBasics.lead).toContain('Fill your own details');
  });
});

describe('chapter menu', () => {
  it('builds one entry for each section, plus start and finish', () => {
    const chapters = buildChapters(steps, SECTIONS);
    expect(chapters).toHaveLength(SECTIONS.length + 2);
    expect(chapters[0].id).toBe('welcome');
    expect(chapters[chapters.length - 1].id).toBe('finish');
    expect(new Set(chapters.map((chapter) => chapter.id)).size).toBe(chapters.length);
    for (const chapter of chapters) {
      expect(steps[chapter.index], chapter.id).toBeTruthy();
    }
  });
});
