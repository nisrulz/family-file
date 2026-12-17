/** Content map: chapter progress and practical readiness milestones. */

import { computeSectionProgress, isFilled, listHasData } from './progress.js';

function hasCheckedReview(rows) {
  return (rows || []).some((row) => row.done === true);
}

function chapterStatus(progress) {
  if (!progress.total || progress.done === 0) return 'Not started';
  if (progress.done >= progress.total) return 'Complete';
  return 'In progress';
}

const MILESTONES = [
  {
    id: 'basics',
    title: 'Core details started',
    description: 'A name and a way to contact the people in this file.',
    isDone: (form) =>
      (isFilled(form.father_name) || isFilled(form.mother_name)) &&
      (isFilled(form.father_phone) || isFilled(form.mother_phone) || isFilled(form.prepared_by))
  },
  {
    id: 'contacts',
    title: 'Emergency contacts ready',
    description: 'A hospital, a doctor and at least one person to call.',
    isDone: (form, lists, defs) =>
      isFilled(form.hospital) &&
      isFilled(form.n_doctor) &&
      listHasData(lists.contacts, defs.contacts)
  },
  {
    id: 'medicines',
    title: 'Medicine list started',
    description: 'Regular medicines and ongoing conditions noted.',
    isDone: (form, lists, defs) =>
      listHasData(lists.meds, defs.meds) &&
      (isFilled(form.father_conditions) || isFilled(form.mother_conditions))
  },
  {
    id: 'money',
    title: 'Money accounts mapped',
    description: 'A bank account and a nomination answer recorded.',
    isDone: (form, lists, defs) =>
      listHasData(lists.banks, defs.banks) && isFilled(form.nomination)
  },
  {
    id: 'papers',
    title: 'Important papers located',
    description: 'Where the originals and this file are kept.',
    isDone: (form) => isFilled(form.docs_at) && isFilled(form.file_at)
  },
  {
    id: 'wishes',
    title: 'Wishes recorded',
    description: 'An advance directive or a last rites preference.',
    isDone: (form) => isFilled(form.advance) || isFilled(form.rites)
  },
  {
    id: 'shared',
    title: 'File shared with someone',
    description: 'Another person knows where the file is kept.',
    isDone: (form) => isFilled(form.file_copy) || isFilled(form.know1)
  },
  {
    id: 'review',
    title: 'Yearly review done',
    description: 'At least one yearly check is ticked.',
    isDone: (form, lists) => hasCheckedReview(lists.review)
  }
];

function buildAchievements(state, defs) {
  return MILESTONES.map((milestone) => ({
    id: milestone.id,
    title: milestone.title,
    description: milestone.description,
    done: milestone.isDone(state.form, state.lists, defs)
  }));
}

export function buildContentMap(chapters, sections, lists, state) {
  const sectionsById = new Map(sections.map((section) => [section.id, section]));
  const mappedChapters = chapters.map((chapter) => {
    const section = sectionsById.get(chapter.id);
    if (!section) return { ...chapter, progress: null, status: '' };
    const progress = computeSectionProgress(section, lists, state);
    return { ...chapter, progress, status: chapterStatus(progress) };
  });
  return {
    chapters: mappedChapters,
    achievements: buildAchievements(state, lists)
  };
}
