/**
 * Turn the section schema into small wizard pages.
 *
 * One page should fit on a laptop screen without scrolling. A page holds at
 * most 5 rows of fields. Long grids are split, panes become one page per
 * person, and long checklists are paged.
 *
 * The function is pure, so the unit tests can check the shape.
 */

import { sectionFields } from './schema.js';

const MAX_ROWS = 5;
const MAX_FIELDS = 16;
const LIST_PAGE_SIZE = 5;

function fieldRows(count, cols) {
  return Math.ceil(count / (cols || 2));
}

function chunkFields(fields, size) {
  const chunks = [];
  for (let index = 0; index < fields.length; index += size) {
    chunks.push(fields.slice(index, index + size));
  }
  return chunks;
}

/** Split a long grid into balanced chunks, so no page is too tall. */
function splitGrid(fields, cols) {
  const capacity = (cols || 2) * MAX_ROWS;
  if (fields.length <= capacity) return [fields];
  const chunkCount = Math.ceil(fields.length / capacity);
  const size = Math.ceil(fields.length / chunkCount);
  return chunkFields(fields, size);
}

function createStepPage(state, pages, section, sectionIndex, title, id) {
  const page = {
    kind: 'form',
    id: id || `${section.id}-${pages.length + 1}`,
    sectionId: section.id,
    chapter: sectionIndex + 1,
    chapterTitle: section.title,
    title: title || section.title,
    lead: '',
    blocks: [],
    rows: 0,
    pageNumber: pages.length + 1,
    pageCount: 1,
    slice: null
  };
  pages.push(page);
  state.current = page;
  return page;
}

function addNoteBlock(state, pages, section, sectionIndex, block) {
  const page = state.current || createStepPage(state, pages, section, sectionIndex, section.title);
  page.blocks.push(block);
}

function addPanePages(state, pages, section, sectionIndex, pane, paneIndex) {
  const match = /^Person (\d+)/.exec(pane.title);
  const person = match ? Number(match[1]) : paneIndex + 1;
  const chunks = chunkFields(pane.fields, 5);
  chunks.forEach((fields, index) => {
    const title = index === 0 ? pane.title : `${pane.title}, continued`;
    const page = createStepPage(state, pages, section, sectionIndex, title);
    page.blocks.push({ kind: 'panes', panes: [{ ...pane, fields }] });
    page.rows = fieldRows(fields.length, 2);
    page.person = person;
    page.part = index + 1;
  });
}

function addListPages(state, pages, section, sectionIndex, block, lists) {
  const def = lists[block.key];
  const seedCount = def && def.seed ? def.seed.length : 0;
  const paged = !!(def && def.noAdd && seedCount > LIST_PAGE_SIZE);

  if (!paged) {
    const page = createStepPage(
      state,
      pages,
      section,
      sectionIndex,
      def ? def.title : section.title,
      `list-${block.key}`
    );
    page.blocks.push(block);
    page.rows = 2;
    return page;
  }

  const pageCount = Math.ceil(seedCount / LIST_PAGE_SIZE);
  for (let index = 0; index < pageCount; index += 1) {
    const page = createStepPage(
      state,
      pages,
      section,
      sectionIndex,
      `${def.title} (${index + 1} of ${pageCount})`,
      `list-${block.key}-${index + 1}`
    );
    page.blocks.push(block);
    page.rows = 2;
    page.slice = {
      listKey: block.key,
      start: index * LIST_PAGE_SIZE,
      end: index === pageCount - 1 ? Number.MAX_SAFE_INTEGER : (index + 1) * LIST_PAGE_SIZE,
      page: index + 1,
      pages: pageCount
    };
  }
  return null;
}

function addCustomBlock(state, pages, section, sectionIndex, block) {
  const current = state.current;
  if (current && !current.slice && current.rows + 1.2 <= MAX_ROWS) {
    current.blocks.push(block);
    current.rows += 1.2;
    current.anchor = current.anchor || `custom-${section.id}`;
    return;
  }
  const page = createStepPage(state, pages, section, sectionIndex, 'Anything else', `custom-${section.id}`);
  page.blocks.push(block);
  page.rows = 1.2;
}

function canMergeGrid(current, pendingHeading, rows, chunkLength) {
  if (!current || current.slice || pendingHeading) return false;
  if (current.blocks.some((item) => item.kind === 'list' || item.kind === 'panes')) return false;
  if (current.rows + rows > MAX_ROWS) return false;
  return sectionFields(current).length + chunkLength <= MAX_FIELDS;
}

function addGridBlock(state, pages, section, sectionIndex, block) {
  const cols = block.cols || 2;
  for (const chunk of splitGrid(block.fields, cols)) {
    const chunkBlock = { kind: 'grid', cols, fields: chunk };
    const rows = fieldRows(chunk.length, cols);
    const title = state.pendingHeading || section.title;
    if (canMergeGrid(state.current, state.pendingHeading, rows, chunk.length)) {
      state.current.blocks.push(chunkBlock);
      state.current.rows += rows;
    } else {
      const page = createStepPage(state, pages, section, sectionIndex, title);
      page.blocks.push(chunkBlock);
      page.rows = rows;
    }
    state.pendingHeading = null;
  }
}

function addSectionBlocks(pages, section, sectionIndex, lists) {
  const state = { current: null, pendingHeading: null };

  for (const block of section.blocks) {
    if (block.kind === 'heading') {
      state.pendingHeading = block.text;
      continue;
    }
    if (block.kind === 'note') {
      addNoteBlock(state, pages, section, sectionIndex, block);
      continue;
    }
    if (block.kind === 'panes') {
      block.panes.forEach((pane, paneIndex) => {
        addPanePages(state, pages, section, sectionIndex, pane, paneIndex);
      });
      state.current = null;
      continue;
    }
    if (block.kind === 'list') {
      const page = addListPages(state, pages, section, sectionIndex, block, lists);
      state.current = page;
      continue;
    }
    if (block.kind === 'custom') {
      addCustomBlock(state, pages, section, sectionIndex, block);
      continue;
    }
    if (block.kind === 'grid') {
      addGridBlock(state, pages, section, sectionIndex, block);
    }
  }

  pages.forEach((page, index) => {
    if (section.lead && index === 0) page.lead = section.lead;
    page.pageCount = pages.length;
  });
}

export function buildSteps(sections, lists) {
  const steps = [
    {
      kind: 'welcome',
      id: 'welcome',
      title: 'Family File',
      chapter: 0,
      chapterTitle: 'Start'
    },
    {
      kind: 'who',
      id: 'who',
      title: 'Who are these details for?',
      chapter: 0,
      chapterTitle: 'Start'
    }
  ];

  sections.forEach((section, sectionIndex) => {
    const pages = [];
    addSectionBlocks(pages, section, sectionIndex, lists);
    steps.push(...pages);
  });

  steps.push({
    kind: 'review',
    id: 'review',
    title: 'You are ready to print',
    chapter: sections.length + 1,
    chapterTitle: 'Finish'
  });

  return steps;
}

/** Chapter menu items built from the wizard steps. */
export function buildChapters(steps, sections) {
  const startPages = steps.filter(
    (step) => step.kind === 'welcome' || step.kind === 'who'
  ).length;
  const chapters = [
    { id: 'welcome', num: '', icon: 'file-text', label: 'Start', index: 0, steps: startPages }
  ];

  sections.forEach((section, index) => {
    const sectionSteps = steps.filter((step) => step.sectionId === section.id);
    if (!sectionSteps.length) return;
    chapters.push({
      id: section.id,
      num: String(index + 1).padStart(2, '0'),
      label: section.title,
      index: steps.indexOf(sectionSteps[0]),
      steps: sectionSteps.length
    });
  });

  chapters.push({
    id: 'finish',
    num: '',
    icon: 'printer',
    label: 'Finish and print',
    index: steps.length - 1,
    steps: 1
  });

  return chapters;
}
