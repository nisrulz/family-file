/** Read fields from sections and check data keys. No browser needed, so tests can use it. */

const UNSAFE_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/** True when a schema key is safe to use as a plain object key. */
export function isSafeDataKey(key) {
  if (typeof key !== 'string' || key.length === 0) return false;
  if (UNSAFE_OBJECT_KEYS.has(key)) return false;
  return !(key in Object.prototype);
}

/** All fields in a section, in page order. */
export function sectionFields(section) {
  const out = [];
  for (const block of section.blocks || []) {
    if (block.kind === 'grid') {
      for (const field of block.fields || []) out.push(field);
    }
    if (block.kind === 'panes') {
      for (const pane of block.panes || []) {
        for (const field of pane.fields || []) out.push(field);
      }
    }
  }
  return out;
}

/** All fields in all sections. */
export function allFields(sections) {
  return sections.flatMap(sectionFields);
}
