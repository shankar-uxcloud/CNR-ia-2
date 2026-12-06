import { DRIVE_RESOURCES } from './resourceCatalog.js';

const QUESTION_BANK_PDF = 'resources/[studocu.com] - CNR BCV755B Question Bank.pdf';

const FULL_NOTES_PATH = 'resources/notes/BCV755B Full Notes.pdf';
const FULL_NOTES_MODULE_PAGES = {
  1: { start: 1, end: 13 },
  2: { start: 14, end: 22 },
  3: { start: 23, end: 31 },
  4: { start: 32, end: 46 },
  5: { start: 47, end: 57 },
};

function fullNotesModuleReference(module, source = {}) {
  const section = FULL_NOTES_MODULE_PAGES[module];
  if (!section) return null;
  const originalDocument = source.doc || source.document;
  return {
    id: 'full-notes-module-' + module,
    title: 'BCV755B Full Notes — Module ' + module,
    repositoryPath: FULL_NOTES_PATH,
    module,
    page: section.start,
    questionReference: (source.refs || source.references || []).join('; '),
    description: 'Verified Module ' + module + ' section range: pages ' + section.start + '–' + section.end + ' of the combined 57-page PDF. The viewer opens at the module section start; this is not an answer-specific page mapping.' +
      (originalDocument ? ' Original answer metadata: ' + originalDocument + '.' : ''),
  };
}

function moduleNumbersFromSource(source = {}, fallbackModule) {
  const text = [
    source.doc,
    source.document,
    ...(source.refs || source.references || []),
    ...(source.extra || source.additionalReferences || []),
  ].filter(Boolean).join(' ');
  const found = [...text.matchAll(/module\s*([1-5])/gi)].map((match) => Number(match[1]));
  return [...new Set([...(fallbackModule ? [Number(fallbackModule)] : []), ...found])]
    .filter((module) => Number.isInteger(module) && module >= 1 && module <= 5);
}

function moduleNotesReference(module, source = {}) {
  const resource = DRIVE_RESOURCES.find((item) =>
    item.category === 'notes' &&
    Number(item.module) === Number(module) &&
    item.id === 'cnr-m' + module + '-notes-main',
  );
  if (!resource) return null;
  const originalDocument = source.doc || source.document;
  return {
    id: 'module-' + module + '-notes',
    title: resource.title,
    repositoryPath: resource.repositoryPath,
    module,
    page: null,
    questionReference: (source.refs || source.references || []).join('; '),
    description: originalDocument
      ? 'Related module-level PDF for the answer. The answer record names "' + originalDocument + '"; the matching passage and exact PDF page have not been independently verified.'
      : 'Module-level study reference. No exact passage or page has been independently verified.',
  };
}

/**
 * Assemble source links for an answer without transferring page numbers between
 * different PDFs. sourcePages is only used with the Studocu question-bank PDF
 * for which those page numbers are explicitly recorded in solvedQuestionBank.js.
 */
export function getAnswerSourceReferences({
  module,
  source = {},
  sourceQuestionId = '',
  sourcePages = [],
  examRefs = [],
} = {}) {
  const modules = moduleNumbersFromSource(source, module);
  const notes = modules.flatMap((number) => [moduleNotesReference(number, source), fullNotesModuleReference(number, source)]).filter(Boolean);

  const questionBankPages = [...new Set((sourcePages || [])
    .map(Number)
    .filter((page) => Number.isInteger(page) && page > 0))];
  const questionBank = questionBankPages.map((page) => ({
    id: 'studocu-question-bank-page-' + page,
    title: 'CNR BCV755B Question Bank — page ' + page,
    repositoryPath: QUESTION_BANK_PDF,
    module: module || null,
    page,
    questionReference: [sourceQuestionId, ...(examRefs || [])].filter(Boolean).join(' · '),
    description: 'Recorded module/source page from the existing sourcePages metadata. The exact question location within that page has not been independently audited.',
  }));

  const paperPath = source.repositoryPath || source.file;
  const paper = typeof paperPath === 'string' && paperPath.startsWith('resources/question-papers/') && paperPath.toLowerCase().endsWith('.pdf')
    ? [{
        id: 'original-paper-' + (sourceQuestionId || 'source'),
        title: source.title || 'Original question paper',
        repositoryPath: paperPath,
        module: module || null,
        page: Number.isInteger(Number(source.questionPaperPage)) && Number(source.questionPaperPage) > 0
          ? Number(source.questionPaperPage)
          : null,
        questionReference: sourceQuestionId || (source.refs || []).join('; '),
        description: 'Original question-paper PDF. No page number is assigned unless the source record explicitly provides one.',
      }]
    : [];

  return [...notes, ...questionBank, ...paper];
}

export function getCoreAnswerSourceReferences(question) {
  return getAnswerSourceReferences({
    module: question?.module,
    source: question?.answer?.source || {},
  });
}
