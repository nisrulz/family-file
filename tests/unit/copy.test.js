import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { allFields, sectionFields } from '../../src/lib/schema.js';
import { createEmptyState } from '../../src/lib/storage.js';
import { computeProgress } from '../../src/lib/progress.js';
import { buildSteps } from '../../src/lib/wizard.js';
import {
  copyFor,
  effectiveMode,
  isChosenMode,
  localizeLists,
  localizeSections,
  modeAnswer,
  normalizeMode
} from '../../src/lib/copy.js';

function findSection(sections, id) {
  return sections.find((section) => section.id === id);
}

function findField(sections, key) {
  return allFields(sections).find((field) => field.k === key);
}

function paneTitles(section) {
  return section.blocks
    .filter((block) => block.kind === 'panes')
    .flatMap((block) => block.panes.map((pane) => pane.title));
}

describe('modes', () => {
  it('accepts only self or other and defaults to the other voice', () => {
    expect(normalizeMode('self')).toBe('self');
    expect(normalizeMode('other')).toBe('other');
    expect(normalizeMode('')).toBe('');
    expect(normalizeMode('parent')).toBe('');
    expect(normalizeMode(undefined)).toBe('');

    expect(isChosenMode('self')).toBe(true);
    expect(isChosenMode('other')).toBe(true);
    expect(isChosenMode('')).toBe(false);

    expect(effectiveMode('self')).toBe('self');
    expect(effectiveMode('')).toBe('other');
    expect(modeAnswer('self')).toBe('Myself');
    expect(modeAnswer('other')).toBe('Someone else');
    expect(modeAnswer('')).toBe('Someone else');
  });

  it('leaves the other sections and lists untouched', () => {
    expect(localizeSections(SECTIONS, 'other')).toBe(SECTIONS);
    expect(localizeLists(LISTS, 'other')).toBe(LISTS);
    expect(copyFor({ label: 'A', self: { label: 'B' } }, 'other').label).toBe('A');
  });
});

describe('self copy', () => {
  const selfSections = localizeSections(SECTIONS, 'self');
  const selfLists = localizeLists(LISTS, 'self');
  const basics = findSection(selfSections, 'basics');

  it('drops the fields that do not apply to yourself', () => {
    const keys = allFields(selfSections).map((field) => field.k);
    expect(keys).not.toContain('first_relation');
    expect(keys).not.toContain('prepared_by');
    expect(keys).toContain('second_relation');

    const rawKeys = allFields(SECTIONS).map((field) => field.k);
    expect(rawKeys).toContain('first_relation');
    expect(rawKeys).toContain('prepared_by');
  });

  it('keeps every other field once and leaves the raw schema alone', () => {
    const expected = allFields(SECTIONS)
      .map((field) => field.k)
      .filter((key) => key !== 'first_relation' && key !== 'prepared_by');
    const actual = allFields(selfSections).map((field) => field.k);
    expect(actual.slice().sort()).toEqual(expected.slice().sort());

    expect(findField(SECTIONS, 'languages').label).toBe('Languages they speak');
    expect(findField(SECTIONS, 'first_relation').self.hidden).toBe(true);
  });

  it('reworks the pane titles and the relationship placeholders', () => {
    expect(paneTitles(basics)).toEqual(['You', 'Person 2 (optional)']);
    expect(findField(selfSections, 'second_relation').ph).toBe('Spouse, partner');

    const medical = findSection(selfSections, 'medical');
    expect(paneTitles(medical)).toEqual(['You', 'Person 2 (optional)']);
  });

  it('uses your and you in the questions', () => {
    expect(basics.lead).toContain('Fill your own details');
    expect(findField(selfSections, 'languages').label).toBe('Languages you speak');
    expect(findField(selfSections, 'english').label).toBe('Can you read English?');
    expect(findField(selfSections, 'med_decider').label).toBe(
      'Who can take medical decisions if you cannot?'
    );
    expect(findSection(selfSections, 'contacts').lead).toContain('your city');
    expect(findField(selfSections, 'nearby').label).toBe('Who can reach you within 30 minutes?');
    expect(findField(selfSections, 'daily_check').label).toBe('Who checks on you daily?');
    expect(findField(selfSections, 'father_sim').label).toBe('Your mobile and operator');
    expect(findField(selfSections, 'comfort').label).toBe('What comforts you');
    expect(findField(selfSections, 'upsets').label).toBe('What upsets you');
    expect(findField(selfSections, 'messages').ph).toBe('In your own words');
    expect(findField(selfSections, 'do_not').ph).toBe('Anything you clearly do not want');
    expect(findField(selfSections, 'child_relation').label).toBe('Relationship to you');
    expect(findField(selfSections, 'know1').label).toBe('Someone who knows this file');
    expect(findField(selfSections, 'know2').label).toBe('Another person who knows this file');
  });

  it('updates the list columns and list leads', () => {
    expect(selfLists.people.lead).toBe('A child, a parent, or anyone else in this file.');
    const medsWho = selfLists.meds.columns.find((column) => column.k === 'who');
    expect(medsWho.ph).toBe('You');
    expect(medsWho.info).toContain('your name');
    expect(selfLists.pensions.columns.find((column) => column.k === 'person').ph).toBe('You');
    expect(selfLists.identity.columns.find((column) => column.k === 'f').label).toBe('You');

    const rawMedsWho = LISTS.meds.columns.find((column) => column.k === 'who');
    expect(rawMedsWho.ph).toBe('Person 1');
    expect(rawMedsWho.info).toContain('Person 1');
  });

  it('keeps page ids stable and covers the visible fields in self steps', () => {
    const otherSteps = buildSteps(SECTIONS, LISTS);
    const selfSteps = buildSteps(selfSections, selfLists);
    expect(selfSteps.map((step) => step.id)).toEqual(otherSteps.map((step) => step.id));

    const selfForm = selfSteps.filter((step) => step.kind === 'form');
    const shown = selfForm.flatMap((step) => sectionFields(step).map((field) => field.k));
    const expected = allFields(selfSections).map((field) => field.k);
    expect(shown.slice().sort()).toEqual(expected.slice().sort());

    const firstBasics = selfForm.find((step) => step.id === 'basics-1');
    expect(firstBasics.title).toBe('You');
    const firstContact = selfForm.find((step) => step.sectionId === 'contacts');
    expect(firstContact.lead).toBe(findSection(selfSections, 'contacts').lead);
  });

  it('counts only the fields shown in self mode for progress', () => {
    const state = createEmptyState(SECTIONS, LISTS);
    const otherTotal = computeProgress(SECTIONS, LISTS, state).total;
    const selfTotal = computeProgress(selfSections, selfLists, state).total;
    expect(otherTotal - selfTotal).toBe(2);
  });
});
