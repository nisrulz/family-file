import { describe, expect, it } from 'vitest';
import { SECTIONS } from '../../src/data/sections/index.js';
import { LISTS } from '../../src/data/lists.js';
import { SAMPLE_FORM, SAMPLE_LISTS } from '../../src/data/sample.js';
import { allFields, isSafeDataKey, sectionFields } from '../../src/lib/schema.js';

const BLOCK_KINDS = ['grid', 'panes', 'list', 'heading', 'note', 'custom'];
const FIELD_TYPES = ['text', 'tel', 'email', 'date', 'select', 'textarea'];

function seenTwice(values) {
  const seen = new Set();
  const twice = new Set();
  for (const value of values) {
    if (seen.has(value)) twice.add(value);
    seen.add(value);
  }
  return [...twice];
}

function validateSchema(sections, lists) {
  const problems = [];
  for (const id of seenTwice(sections.map((section) => section.id))) {
    problems.push(`Section id "${id}" is used twice.`);
  }

  const fields = allFields(sections);
  for (const key of seenTwice(fields.map((field) => field.k))) {
    problems.push(`Field key "${key}" is used twice.`);
  }

  for (const field of fields) {
    const where = field.k || '(field without a key)';
    if (!field.k) problems.push('A field has no key.');
    else if (!isSafeDataKey(field.k)) problems.push(`Field key "${field.k}" is not safe.`);
    if (!field.label) problems.push(`Field "${where}" has no label.`);
    if (!field.ph) problems.push(`Field "${where}" has no hint (ph).`);
    if (field.type && !FIELD_TYPES.includes(field.type)) {
      problems.push(`Field "${where}" has unknown type "${field.type}".`);
    }
    if (field.type === 'select' && (!Array.isArray(field.options) || !field.options.length)) {
      problems.push(`Field "${where}" is a select without options.`);
    }
  }

  for (const section of sections) {
    if (!isSafeDataKey(section.id)) problems.push(`Section id "${section.id}" is not safe.`);
    if (!section.title) problems.push(`Section "${section.id}" has no title.`);
    for (const block of section.blocks || []) {
      if (!BLOCK_KINDS.includes(block.kind)) {
        problems.push(`Section "${section.id}" has unknown block "${block.kind}".`);
        continue;
      }
      if (
        (block.kind === 'grid' || block.kind === 'panes') &&
        !sectionFields({ blocks: [block] }).length
      ) {
        problems.push(`Section "${section.id}" has an empty ${block.kind} block.`);
      }
      if (block.kind === 'list' && !lists[block.key]) {
        problems.push(`Section "${section.id}" uses missing list "${block.key}".`);
      }
    }
  }

  for (const [key, def] of Object.entries(lists)) {
    if (!isSafeDataKey(key)) problems.push(`List key "${key}" is not safe.`);
    if (!def.title) problems.push(`List "${key}" has no title.`);
    if (!def.columns || !def.columns.length) {
      problems.push(`List "${key}" has no columns.`);
      continue;
    }
    if (def.columns.length > 1 && !def.tpl) {
      problems.push(`List "${key}" needs a grid template (tpl).`);
    }
    for (const column of def.columns) {
      if (!column.k) problems.push(`List "${key}" has a column without a key.`);
      else if (!isSafeDataKey(column.k)) {
        problems.push(`List "${key}" column key "${column.k}" is not safe.`);
      }
      if (!column.label) problems.push(`List "${key}" has a column without a label.`);
      if (!column.ph && !column.fixed && column.type !== 'checkbox') {
        problems.push(`List "${key}" column "${column.k}" has no hint (ph).`);
      }
    }
    for (const columnKey of seenTwice(def.columns.map((column) => column.k))) {
      problems.push(`List "${key}" uses column "${columnKey}" twice.`);
    }
    if (!def.noAdd && !def.add) problems.push(`List "${key}" has no add button label.`);
  }

  return problems;
}

describe('field schema', () => {
  it('is valid', () => {
    expect(validateSchema(SECTIONS, LISTS)).toEqual([]);
  });

  it('has the expected number of sections', () => {
    expect(SECTIONS).toHaveLength(19);
  });

  it('gives every field a hint and a label', () => {
    for (const field of allFields(SECTIONS)) {
      expect(field.ph, field.k).toBeTruthy();
      expect(field.label, field.k).toBeTruthy();
    }
  });

  it('has unique field keys', () => {
    const keys = allFields(SECTIONS).map((field) => field.k);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('uses only lists that exist', () => {
    const used = SECTIONS.flatMap((section) =>
      section.blocks
        .filter((block) => block.kind === 'list')
        .map((block) => block.key)
    );
    expect(used.length).toBeGreaterThan(10);
    for (const key of used) expect(LISTS[key], key).toBeTruthy();
  });

  it('defines hints for every editable list column', () => {
    for (const [key, def] of Object.entries(LISTS)) {
      for (const column of def.columns) {
        if (column.fixed || column.type === 'checkbox') continue;
        expect(column.ph, `${key}.${column.k}`).toBeTruthy();
      }
    }
  });

  it('keeps the sample data in step with the schema', () => {
    const allowed = new Set(allFields(SECTIONS).map((field) => field.k));
    for (const key of Object.keys(SAMPLE_FORM)) {
      expect(allowed.has(key), key).toBe(true);
    }
    for (const [listKey, rows] of Object.entries(SAMPLE_LISTS)) {
      const def = LISTS[listKey];
      expect(def, listKey).toBeTruthy();
      for (const row of rows) {
        for (const key of Object.keys(row)) {
          expect(def.columns.some((column) => column.k === key), `${listKey}.${key}`).toBe(true);
        }
      }
    }
  });

  it('reads fields out of panes and grids', () => {
    const basics = SECTIONS.find((section) => section.id === 'basics');
    const fields = sectionFields(basics);
    expect(fields.some((field) => field.k === 'father_name')).toBe(true);
    expect(fields.some((field) => field.k === 'living')).toBe(true);
  });

  it('uses named line icons for notes, not unicode symbols', () => {
    const allowed = new Set(['info', 'wallet', 'scale', 'warning', 'plus']);
    for (const section of SECTIONS) {
      for (const block of section.blocks) {
        if (block.kind !== 'note') continue;
        expect(allowed.has(block.icon), section.id).toBe(true);
      }
    }
  });

  it('keeps self variants to known text properties', () => {
    const allowed = new Set(['label', 'ph', 'hint', 'info', 'hidden']);
    for (const field of allFields(SECTIONS)) {
      if (!field.self) continue;
      for (const key of Object.keys(field.self)) {
        expect(allowed.has(key), `${field.k}.self.${key}`).toBe(true);
      }
      if ('hidden' in field.self) expect(typeof field.self.hidden, field.k).toBe('boolean');
    }
    for (const [listKey, def] of Object.entries(LISTS)) {
      for (const column of def.columns) {
        if (!column.self) continue;
        for (const key of Object.keys(column.self)) {
          expect(allowed.has(key), `${listKey}.${column.k}.self.${key}`).toBe(true);
        }
      }
    }
  });

  it('keeps the variability hooks in place', () => {
    const keys = allFields(SECTIONS).map((field) => field.k);
    expect(keys).toContain('other_health');
    expect(keys).toContain('other_story');
    expect(LISTS.people).toBeTruthy();
    expect(LISTS.extra).toBeTruthy();
    for (const section of SECTIONS) {
      const hasCustom = section.blocks.some((block) => block.kind === 'custom');
      if (!['review', 'other'].includes(section.id)) {
        expect(hasCustom, section.id).toBe(true);
      }
    }
  });
});
