import { IA2_QUESTIONS, IA2_QUESTION_GROUPS, IA2_METADATA, IA2_OR_PAIRS } from './questions.js';
import { IA2_ANSWERS_2 } from './answers2.js';
import { IA2_ANSWERS_5 } from './answers5.js';
import { IA2_ANSWERS_10 } from './answers10.js';
import { IA2_SOURCE_CATALOG, IA2_FULL_NOTES_AVAILABILITY, IA2_SOURCE_AUDIT } from './sources.js';

export const IA2_FORMATS = [
  { id: '2', label: '2 MARKS', marksLabel: 'Quick revision' },
  { id: '5', label: '5 MARKS', marksLabel: 'Internal exam answer' },
  { id: '10', label: '10 MARKS', marksLabel: 'Detailed university answer' },
];

export const IA2_ANSWER_BANKS = { '2': IA2_ANSWERS_2, '5': IA2_ANSWERS_5, '10': IA2_ANSWERS_10 };

export const IA2_ANSWER_VARIANT_COUNT = IA2_QUESTIONS.length * IA2_FORMATS.length;

export { IA2_QUESTIONS, IA2_QUESTION_GROUPS, IA2_METADATA, IA2_OR_PAIRS, IA2_SOURCE_CATALOG, IA2_FULL_NOTES_AVAILABILITY, IA2_SOURCE_AUDIT };
