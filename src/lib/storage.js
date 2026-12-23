/**
 * Save and load the form.
 *
 * The state shape:
 *   {
 *     version: 2,
 *     mode:    '' | 'other' | 'self',
 *     form:    { fieldKey: "text", ... },
 *     lists:   { listKey: [ { columnKey: "text" }, ... ] },
 *     custom:  { sectionId: [ { label, value }, ... ] },
 *     printAll: false
 *   }
 */

import { allFields, isSafeDataKey } from './schema.js';
import { normalizeMode } from './copy.js';

export const STORAGE_KEY = 'family-file-v2';
export const LEGACY_KEY = 'parent-emergency-log-v1';
const STATE_VERSION = 2;

/* Limits keep a broken or hostile backup from freezing the page. */
export const MAX_BACKUP_CHARS = 2_000_000;
export const MAX_BACKUP_BYTES = 4_000_000;
export const MAX_TEXT_LENGTH = 20_000;
export const MAX_LIST_ROWS = 500;
export const MAX_CUSTOM_ROWS = 200;
const MAX_EXTRA_KEYS = 500;
const BACKUP_ERROR = 'Not a Family File backup';

/** Browser localStorage, or null when the browser blocks it. */
export function getBrowserStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    return null;
  }
}

function isRecord(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(record, key) {
  return Object.prototype.hasOwnProperty.call(record, key);
}

function text(value) {
  return typeof value === 'string' ? value : '';
}

function clipText(value) {
  return text(value).slice(0, MAX_TEXT_LENGTH);
}

function readFormInput(input) {
  if (isRecord(input.form)) return input.form;
  if (isRecord(input.fields)) return input.fields;
  return {};
}

function readRecordInput(value) {
  return isRecord(value) ? value : {};
}

function addUnknownStrings(target, source) {
  let added = 0;
  for (const [key, value] of Object.entries(source)) {
    if (added >= MAX_EXTRA_KEYS) break;
    if (hasOwn(target, key) || !isSafeDataKey(key) || typeof value !== 'string') continue;
    target[key] = clipText(value);
    added += 1;
  }
  return target;
}

function normalizeRow(def, row) {
  const out = {};
  const source = isRecord(row) ? row : {};
  for (const column of def.columns) {
    out[column.k] = column.type === 'checkbox' ? !!source[column.k] : clipText(source[column.k]);
  }
  // Keep unknown keys so data from a newer or older schema is not lost.
  return addUnknownStrings(out, source);
}

function normalizeCustomRows(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((row) => isRecord(row))
    .slice(0, MAX_CUSTOM_ROWS)
    .map((row) => ({ label: clipText(row.label), value: clipText(row.value) }));
}

function normalizeForm(input, baseForm) {
  const incoming = readFormInput(input);
  for (const key of Object.keys(baseForm)) {
    baseForm[key] = clipText(incoming[key]);
  }
  // Keep keys that are not in the current schema, so a schema change or a
  // newer backup never loses an answer.
  return addUnknownStrings(baseForm, incoming);
}

function applyOptionAliases(fields, form) {
  for (const field of fields) {
    if (!field.optionAliases) continue;
    const current = form[field.k];
    if (hasOwn(field.optionAliases, current)) form[field.k] = field.optionAliases[current];
  }
}

function normalizeLists(input, lists, baseLists) {
  const incomingLists = readRecordInput(input.lists);
  for (const [key, def] of Object.entries(lists)) {
    const rows = incomingLists[key];
    if (!Array.isArray(rows)) continue;
    baseLists[key] = rows.slice(0, MAX_LIST_ROWS).map((row) => normalizeRow(def, row));
  }
  return baseLists;
}

function normalizeCustom(input, sections, baseCustom) {
  const incomingCustom = readRecordInput(input.custom);
  for (const section of sections) {
    baseCustom[section.id] = normalizeCustomRows(incomingCustom[section.id]);
  }
  return baseCustom;
}

/** A blank row for a list. */
export function blankRow(def) {
  const row = {};
  for (const column of def.columns) {
    row[column.k] = column.type === 'checkbox' ? false : '';
  }
  return row;
}

/** A row from the seed text of a list. */
function seedRow(def, item) {
  const row = blankRow(def);
  const labelColumn = def.columns.find((c) => c.fixed) || def.columns[0];
  if (labelColumn) row[labelColumn.k] = item;
  return row;
}

/** A fresh, empty state with seeded checklists. */
export function createEmptyState(sections, lists) {
  const form = {};
  for (const field of allFields(sections)) form[field.k] = '';

  const listState = {};
  for (const [key, def] of Object.entries(lists)) {
    listState[key] = (def.seed || []).map((item) => seedRow(def, item));
  }

  const custom = {};
  for (const section of sections) custom[section.id] = [];

  return {
    version: STATE_VERSION,
    mode: '',
    form,
    lists: listState,
    custom,
    printAll: false
  };
}

/**
 * Merge saved data into the current schema.
 * Missing fields get an empty string. Missing lists get their seeds.
 */
export function normalizeState(input, sections, lists) {
  const base = createEmptyState(sections, lists);
  if (!isRecord(input)) return base;
  if (
    input.version !== undefined &&
    (typeof input.version !== 'number' ||
      !Number.isInteger(input.version) ||
      input.version < 1 ||
      input.version > STATE_VERSION)
  ) {
    return base;
  }

  normalizeForm(input, base.form);
  applyOptionAliases(allFields(sections), base.form);
  normalizeLists(input, lists, base.lists);
  normalizeCustom(input, sections, base.custom);
  // Old files and backups have no mode. Their copy is the other-person voice.
  base.mode = hasOwn(input, 'mode') ? normalizeMode(input.mode) : 'other';
  base.printAll = !!input.printAll;
  return base;
}

/** Read the state from a Storage object (usually window.localStorage). */
export function loadState(storage, sections, lists) {
  if (!storage) return createEmptyState(sections, lists);
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) return normalizeState(JSON.parse(raw), sections, lists);

    const legacy = storage.getItem(LEGACY_KEY);
    if (legacy) return normalizeState(JSON.parse(legacy), sections, lists);
  } catch (error) {
    // A broken value should not stop the page. Start fresh below.
  }
  return createEmptyState(sections, lists);
}

function stateFields(state) {
  return {
    version: STATE_VERSION,
    mode: normalizeMode(state.mode),
    form: state.form,
    lists: state.lists,
    custom: state.custom,
    printAll: !!state.printAll
  };
}

/** Save the state. Returns true when the write worked. */
export function saveState(storage, state) {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(stateFields(state)));
    return true;
  } catch (error) {
    return false;
  }
}

export function clearState(storage) {
  if (!storage) return false;
  try {
    storage.removeItem(STORAGE_KEY);
    storage.removeItem(LEGACY_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

/** Text for a backup file. */
export function serializeBackup(state, savedAt = new Date()) {
  return JSON.stringify(
    {
      ...stateFields(state),
      savedAt: savedAt.toISOString()
    },
    null,
    2
  );
}

/** Parse a backup file. Throws when the file is not ours. */
export function parseBackup(textValue) {
  if (typeof textValue !== 'string' || textValue.length > MAX_BACKUP_CHARS) {
    throw new Error(BACKUP_ERROR);
  }
  let data;
  try {
    data = JSON.parse(textValue);
  } catch (error) {
    throw new Error(BACKUP_ERROR);
  }
  if (
    !isRecord(data) ||
    (!isRecord(data.form) && !isRecord(data.fields) && !isRecord(data.lists))
  ) {
    throw new Error(BACKUP_ERROR);
  }
  return data;
}
