import { CNR_MODULES, getModuleQuestions } from './cnrAcademic.js';
import { getFiveMarkPaperQuestionsByModule } from './fiveMarkPaperBank.js';

function cleanPreview(value = '') {
  return String(value)
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 190);
}

function getAnswerSections(question) {
  return question?.answer?.sections || question?.answer || [];
}

function findAnswerPreview(sections = []) {
  for (const section of sections) {
    for (const block of section?.blocks || []) {
      if (block?.type === 'p' && block.text) return cleanPreview(block.text);
      if (block?.type === 'key' && block.text) return cleanPreview(block.text);
      if (block?.type === 'list' && block.items?.length) return cleanPreview(block.items[0]);
      const nested = findAnswerPreview(block?.subsections || []);
      if (nested) return nested;
    }
    const nested = findAnswerPreview(section?.subsections || []);
    if (nested) return nested;
  }
  return '';
}

function findDiagramPreview(sections = []) {
  for (const section of sections) {
    for (const block of section?.blocks || []) {
      if (block?.type === 'diagram' && block.id) {
        return { id: block.id, caption: cleanPreview(block.caption || block.id) };
      }
      const nested = findDiagramPreview(block?.subsections || []);
      if (nested) return nested;
    }
    const nested = findDiagramPreview(section?.subsections || []);
    if (nested) return nested;
  }
  return null;
}

// Highlight selections are exact entries from the verified BCV755B module topic lists.
const MODULE_HIGHLIGHT_INDEXES = {
  1: [5, 3, 8, 9],
  2: [4, 6, 11, 12],
  3: [3, 4, 7, 9],
  4: [1, 4, 7, 17],
  5: [2, 3, 4, 8],
};

function makeQuestionPreview(question) {
  if (!question) return null;
  const isTenMark = Boolean(question.code);
  return {
    code: question.code || question.sourceQuestionId || question.id,
    title: question.title || question.sourceQuestionId || 'Question preview',
    text: cleanPreview(question.question || ''),
    marks: question.marks || (isTenMark ? 10 : 5),
    answerPreview: findAnswerPreview(getAnswerSections(question)),
    reviewStatus: question.reviewStatus || question.answerStatus || '',
  };
}

export const STARTUP_SHOWCASE_MODULES = CNR_MODULES.map((module) => {
  const tenMarkQuestions = getModuleQuestions(module.number);
  const fiveMarkQuestions = getFiveMarkPaperQuestionsByModule(module.number);
  const combinedQuestions = [...tenMarkQuestions, ...fiveMarkQuestions];
  const representative = tenMarkQuestions[0] || fiveMarkQuestions[0] || null;
  const diagramSource = combinedQuestions.find((question) => findDiagramPreview(getAnswerSections(question)));
  const diagramPreview = diagramSource
    ? findDiagramPreview(getAnswerSections(diagramSource))
    : null;

  return {
    number: module.number,
    title: module.title,
    secondaryHeading: module.secondaryHeading || '',
    eyebrow: module.eyebrow,
    description: module.description,
    topics: module.topics,
    highlights: MODULE_HIGHLIGHT_INDEXES[module.number].map((index) => module.topics[index]),
    topicCount: module.topics.length,
    questionCounts: {
      fiveMark: fiveMarkQuestions.length,
      tenMark: tenMarkQuestions.length,
      total: fiveMarkQuestions.length + tenMarkQuestions.length,
    },
    representativeQuestion: makeQuestionPreview(representative),
    diagramPreview,
    contentStatus: tenMarkQuestions.length
      ? '10-MARK ANSWERS + 5-MARK SOURCES'
      : fiveMarkQuestions.length
        ? '5-MARK SOURCE BANK'
        : 'SYLLABUS TOPICS',
  };
});

export const STARTUP_SHOWCASE_TIMELINE = [
  { start: 1, end: 20, moduleNumbers: [1], phase: 'BLUEPRINT / LAND' },
  { start: 21, end: 40, moduleNumbers: [2], phase: 'WATER / ROLL FORWARD' },
  { start: 41, end: 60, moduleNumbers: [3], phase: 'AIR / DEPTH ASSEMBLY' },
  { start: 61, end: 70, moduleNumbers: [4], phase: 'BIODIVERSITY / FLIP' },
  { start: 71, end: 80, moduleNumbers: [5], phase: 'CLIMATE / EIA' },
  { start: 81, end: 100, moduleNumbers: [1, 2, 3, 4, 5], phase: 'FIVE-MODULE CONSTELLATION' },
];
