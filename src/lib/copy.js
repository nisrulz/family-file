/**
 * Copy for the two filling modes.
 *
 * A file can be filled by the person themselves ('self') or for someone else
 * ('other'). Base strings keep the other-person voice. Items may add a `self`
 * variant that overrides text properties in self mode. Keys never change.
 */

const SELF = 'self';
const OTHER = 'other';

/** Accept only the two chosen modes. An empty or unknown answer stays empty. */
export function normalizeMode(value) {
  return value === SELF || value === OTHER ? value : '';
}

/** True when the file has an answer for who the details are for. */
export function isChosenMode(value) {
  return value === SELF || value === OTHER;
}

/** Mode used for copy, progress and print. Unanswered files show the other voice. */
export function effectiveMode(value) {
  return value === SELF ? SELF : OTHER;
}

/** Short label for the chosen mode. */
export function modeAnswer(value) {
  return effectiveMode(value) === SELF ? 'Myself' : 'Someone else';
}

/** One schema item with its self variant applied. */
export function copyFor(item, mode) {
  if (!item || !item.self || effectiveMode(mode) !== SELF) return item;
  return { ...item, ...item.self };
}

function hidesInSelf(item, mode) {
  return effectiveMode(mode) === SELF && !!(item && item.self && item.self.hidden);
}

function localizeFields(fields, mode) {
  return (fields || [])
    .filter((field) => !hidesInSelf(field, mode))
    .map((field) => copyFor(field, mode));
}

function localizePane(pane, mode) {
  const resolved = copyFor(pane, mode);
  return { ...resolved, fields: localizeFields(pane.fields, mode) };
}

function localizeBlock(block, mode) {
  if (block.kind === 'grid') {
    return { ...block, fields: localizeFields(block.fields, mode) };
  }
  if (block.kind === 'panes') {
    return {
      ...block,
      panes: (block.panes || []).map((pane) => localizePane(pane, mode))
    };
  }
  if (block.kind === 'heading' || block.kind === 'note') {
    return copyFor(block, mode);
  }
  return block;
}

function localizeSection(section, mode) {
  const resolved = copyFor(section, mode);
  return {
    ...resolved,
    blocks: (section.blocks || []).map((block) => localizeBlock(block, mode))
  };
}

/** Sections with self copy applied and fields hidden in self mode removed. */
export function localizeSections(sections, mode) {
  if (effectiveMode(mode) !== SELF) return sections;
  return sections.map((section) => localizeSection(section, mode));
}

function localizeList(def, mode) {
  const resolved = copyFor(def, mode);
  return {
    ...resolved,
    columns: (def.columns || []).map((column) => copyFor(column, mode))
  };
}

/** List definitions with self copy applied. */
export function localizeLists(lists, mode) {
  if (effectiveMode(mode) !== SELF) return lists;
  const out = {};
  for (const [key, def] of Object.entries(lists)) out[key] = localizeList(def, mode);
  return out;
}
