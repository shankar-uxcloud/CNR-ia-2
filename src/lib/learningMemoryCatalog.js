import { QUESTIONS } from '../data/questions.js';
import { TWO_MARK_ANSWERS, TWO_MARK_QUESTIONS } from '../data/twoMarkAnswers.js';
import { FIVE_MARK_BANK } from '../data/fiveMarkBank.js';
import { FIVE_MARK_PAPER_BANK } from '../data/fiveMarkPaperBank.js';
import { IA1_QUESTIONS } from '../data/internals/ia1.js';
import { IA2_QUESTIONS, IA2_ANSWER_BANKS } from '../data/internals/ia2/index.js';
import { ADDITIONAL_TEN_MARK_QUESTIONS } from '../data/additionalTenMarkQuestions.js';

const paragraphs = (value) => String(value || '').split(/\\n\\s*\\n/).map((text, index) => ({
  id: `paragraph-${index + 1}`,
  title: index === 0 ? 'Answer' : `Continuation ${index + 1}`,
  blocks: [{ type: 'p', text: text.trim() }],
})).filter((section) => section.blocks[0].text);

const record = (value) => ({
  ...value,
  sections: Array.isArray(value.sections) ? value.sections : [],
});

/**
 * One stable, namespaced catalogue for every authored answer format.
 * Source wording and answer blocks are passed through unchanged; only metadata
 * and plain-text IA answer variants are normalized for the shared study UI.
 */
const coreTen = QUESTIONS.filter((item) => item.answer?.sections?.length).map((item) => record({
  id: `core10:${item.id}`, sourceId: item.code || item.id, sourceLabel: 'Core 10-mark answer',
  question: item.question, title: item.title, module: item.module, marks: item.marks || 10,
  route: `/q/${item.id}`, kind: 'core-10', sections: item.answer.sections,
}));

const additionalTen = ADDITIONAL_TEN_MARK_QUESTIONS.filter((item) => item.answer?.sections?.length).map((item) => record({
  id: `additional10:${item.id}`, sourceId: item.code || item.id, sourceLabel: 'Additional 10-mark answer',
  question: item.question, title: item.title, module: item.module, marks: item.marks || 10,
  route: `/q/${item.id}`, kind: 'additional-10', sections: item.answer.sections,
}));

const fiveMarkPaper = FIVE_MARK_PAPER_BANK.filter((item) => Array.isArray(item.answer) && item.answer.length).map((item) => record({
  id: `five-paper:${item.id}`, sourceId: item.sourceQuestionId || item.id, sourceLabel: 'Five-mark paper answer',
  question: item.question || item.topicTags?.join(' · ') || item.id, title: item.topicTags?.join(' · ') || item.id,
  module: item.module, marks: item.originalMarks || 5, route: '/five-mark-answers',
  kind: 'five-mark-paper', sections: item.answer,
}));

const fiveMarkCore = FIVE_MARK_BANK.filter((item) => Array.isArray(item.answer) && item.answer.length).map((item) => record({
  id: `five-core:${item.id}`, sourceId: item.id.toUpperCase(), sourceLabel: 'Five-mark core companion answer',
  question: item.question, title: item.topicTags?.join(' · ') || item.id, module: item.module,
  marks: 5, route: '/five-mark-answers', kind: 'five-mark-core', sections: item.answer,
}));

const twoMark = Object.entries(TWO_MARK_ANSWERS).map(([questionId, sections]) => {
  const question = QUESTIONS.find((item) => item.id === questionId);
  if (!question || !Array.isArray(sections) || !sections.length) return null;
  return record({
    id: `two:${questionId}`, sourceId: question.code || questionId, sourceLabel: 'Two-mark quick answer',
    question: TWO_MARK_QUESTIONS[questionId] || question.question, title: question.title,
    module: question.module, marks: 2, route: `/q/${questionId}`, kind: 'two-mark', sections,
  });
}).filter(Boolean);

const iaOne = IA1_QUESTIONS.filter((item) => item.answers?.[5]).map((item) => record({
  id: `ia1:${item.id}`, sourceId: item.label || item.id, sourceLabel: 'Internal Assessment 1 · 5-mark answer',
  question: item.question, title: item.topic || item.label, module: item.module, marks: item.marks || 5,
  route: '/internals/ia-1', kind: 'ia1', sections: paragraphs(item.answers[5]),
}));

const iaTwo = IA2_QUESTIONS.flatMap((item) => {
  const answer2 = IA2_ANSWER_BANKS['2']?.[item.id];
  const answer5 = IA2_ANSWER_BANKS['5']?.[item.id];
  const answer10 = IA2_ANSWER_BANKS['10']?.[item.id];
  const variants = [];
  if (answer2?.text) variants.push(record({
    id: `ia2:${item.id}:2`, sourceId: `Q${item.questionNo}(${item.subquestion})`, sourceLabel: 'Internal Assessment 2 · 2-mark quick answer',
    question: item.text, title: item.topicTags?.join(' · ') || item.id, module: item.module, marks: 2,
    route: '/internals/ia-2', kind: 'ia2-2', sections: [{ id: 'quick-answer', title: 'Quick answer', blocks: [{ type: 'p', text: answer2.text }, ...(answer2.keyPoints?.length ? [{ type: 'list', ordered: false, items: answer2.keyPoints }] : [])] }],
  }));
  if (answer5?.sections?.length) variants.push(record({
    id: `ia2:${item.id}:5`, sourceId: `Q${item.questionNo}(${item.subquestion})`, sourceLabel: 'Internal Assessment 2 · 5-mark answer',
    question: item.text, title: item.topicTags?.join(' · ') || item.id, module: item.module, marks: item.originalMarks || 5,
    route: '/internals/ia-2', kind: 'ia2-5', sections: answer5.sections,
  }));
  if (answer10?.sections?.length) variants.push(record({
    id: `ia2:${item.id}:10`, sourceId: `Q${item.questionNo}(${item.subquestion})`, sourceLabel: 'Internal Assessment 2 · detailed 10-mark answer',
    question: item.text, title: item.topicTags?.join(' · ') || item.id, module: item.module, marks: 10,
    route: '/internals/ia-2', kind: 'ia2-10', sections: answer10.sections,
  }));
  return variants;
});

export const LEARNING_MEMORY_ANSWERS = [
  ...coreTen,
  ...additionalTen,
  ...fiveMarkPaper,
  ...fiveMarkCore,
  ...twoMark,
  ...iaOne,
  ...iaTwo,
];

export const LEARNING_MEMORY_ANSWER_COUNTS = Object.freeze({
  coreTen: coreTen.length,
  additionalTen: additionalTen.length,
  fiveMarkPaper: fiveMarkPaper.length,
  fiveMarkCore: fiveMarkCore.length,
  twoMark: twoMark.length,
  iaOne: iaOne.length,
  iaTwo: iaTwo.length,
  total: LEARNING_MEMORY_ANSWERS.length,
});

export const getLearningMemoryAnswer = (id) => LEARNING_MEMORY_ANSWERS.find((item) => item.id === id) || null;
