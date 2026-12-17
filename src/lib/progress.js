/** "How much is filled" for the top bar. */

import { sectionFields } from './schema.js';

export function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '';
}

/** True when a row has at least one editable value. Fixed labels do not count. */
export function rowHasData(row, columns) {
  return columns.some((column) => {
    if (column.fixed) return false;
    if (column.type === 'checkbox') return !!row[column.k];
    return isFilled(row[column.k]);
  });
}

/** True when a list has at least one row with data. */
export function listHasData(rows, def) {
  return !!def && (rows || []).some((row) => rowHasData(row, def.columns));
}

function countValue(tally, value) {
  tally.total += 1;
  if (isFilled(value)) tally.done += 1;
}

function countListBlock(tally, block, lists, state) {
  const def = lists[block.key];
  if (!def) return;
  for (const row of state.lists[block.key] || []) {
    if (!rowHasData(row, def.columns)) continue;
    for (const column of def.columns) {
      if (column.fixed) continue;
      tally.total += 1;
      const value = row[column.k];
      if (column.type === 'checkbox' ? value : isFilled(value)) tally.done += 1;
    }
  }
}

function customRowHasData(row) {
  return isFilled(row.label) || isFilled(row.value);
}

function countCustomRows(tally, section, state) {
  for (const row of state.custom[section.id] || []) {
    if (!customRowHasData(row)) continue;
    tally.total += 2;
    if (isFilled(row.label)) tally.done += 1;
    if (isFilled(row.value)) tally.done += 1;
  }
}

function countSection(tally, section, lists, state) {
  for (const field of sectionFields(section)) countValue(tally, state.form[field.k]);
  for (const block of section.blocks || []) {
    if (block.kind === 'list') countListBlock(tally, block, lists, state);
  }
  countCustomRows(tally, section, state);
}

function percentOf(tally) {
  return tally.total ? Math.round((tally.done / tally.total) * 100) : 0;
}

export function computeSectionProgress(section, lists, state) {
  const tally = { total: 0, done: 0 };
  countSection(tally, section, lists, state);
  return { total: tally.total, done: tally.done, percent: percentOf(tally) };
}

export function computeProgress(sections, lists, state) {
  const tally = { total: 0, done: 0 };

  for (const section of sections) countSection(tally, section, lists, state);

  return { total: tally.total, done: tally.done, percent: percentOf(tally) };
}

/** True when a section has data to print, or must print even when empty. */
export function sectionHasData(section, state, lists) {
  if (section.keepEmpty) return true;

  const fields = sectionFields(section);
  if (fields.some((field) => isFilled(state.form[field.k]))) return true;

  for (const block of section.blocks || []) {
    if (block.kind !== 'list') continue;
    if (listHasData(state.lists[block.key], lists[block.key])) return true;
  }

  const custom = state.custom[section.id] || [];
  return custom.some(customRowHasData);
}
