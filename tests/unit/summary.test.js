import { describe, expect, it } from 'vitest';
import { buildSummary } from '../../src/lib/summary.js';
import { SAMPLE_FORM, SAMPLE_LISTS } from '../../src/data/sample.js';

const TODAY = new Date('2026-12-09T12:00:00Z');

function textOf(parts) {
  return parts.map((part) => part.t ?? part.s ?? part.v ?? '').join('');
}

describe('summary page', () => {
  it('uses both names in the title', () => {
    const summary = buildSummary(SAMPLE_FORM, SAMPLE_LISTS, { today: TODAY });
    expect(summary.title).toBe('Ramesh Kumar & Sushila Devi');
  });

  it('uses one name when only one parent is entered', () => {
    const summary = buildSummary({ father_name: 'Ramesh' }, { contacts: [] }, { today: TODAY });
    expect(summary.title).toBe('Ramesh');
  });

  it('falls back to a neutral title on a blank form', () => {
    const summary = buildSummary({}, { contacts: [] }, { today: TODAY });
    expect(summary.title).toBe('Emergency information');
  });

  it('shows the date and the person who prepared it', () => {
    const summary = buildSummary(SAMPLE_FORM, SAMPLE_LISTS, { today: TODAY });
    expect(textOf(summary.meta)).toContain('Anil Kumar, son, London');
    expect(textOf(summary.meta)).toContain('9 December 2026');
  });

  it('puts 108 first in the actions', () => {
    const summary = buildSummary(SAMPLE_FORM, SAMPLE_LISTS, { today: TODAY });
    expect(summary.actions).toHaveLength(5);
    expect(summary.actions[0].some((part) => part.s === '108')).toBe(true);
  });

  it('uses the first emergency contact and the first pension', () => {
    const summary = buildSummary(SAMPLE_FORM, SAMPLE_LISTS, { today: TODAY });
    const all = summary.blocks.flatMap((block) => block.lines).map(textOf).join(' ');
    expect(all).toContain('Vikram Kumar, Son, +91 00000 00004');
    expect(all).toContain('PPO 10023456');
  });

  it('keeps an empty value as an empty part, so the print shows a line', () => {
    const summary = buildSummary({}, { contacts: [] }, { today: TODAY });
    const parts = summary.blocks[0].lines[0];
    const emptyValues = parts.filter((part) => 'v' in part);
    expect(emptyValues.length).toBeGreaterThan(0);
    expect(emptyValues.every((part) => part.v === '')).toBe(true);
  });

  it('says what not to store in the file', () => {
    const summary = buildSummary({}, { contacts: [] }, { today: TODAY });
    expect(summary.fineprint).toMatch(/passwords/i);
  });

  it('uses the person own name in self mode', () => {
    const form = { ...SAMPLE_FORM, father_name: 'Asha Rao', prepared_by: 'Different Person' };
    const summary = buildSummary(form, SAMPLE_LISTS, { today: TODAY, mode: 'self' });
    const meta = textOf(summary.meta);
    expect(meta).toContain('Asha Rao');
    expect(meta).not.toContain('Different Person');
  });

  it('falls back to You for the first person in self mode', () => {
    const summary = buildSummary({}, { contacts: [] }, { today: TODAY, mode: 'self' });
    const titles = summary.blocks.map((block) => block.title);
    expect(titles).toContain('You');
    expect(titles).toContain('Person 2');
  });
});
