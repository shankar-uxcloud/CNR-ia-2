import { q11 } from './answers/module3Additional.js';

export const ADDITIONAL_TEN_MARK_QUESTIONS = [
  { id: 'q11', no: 11, module: 3, code: 'Q11', marks: 10, icon: 'Wind', title: 'Sources and Classification of Air Pollution', question: 'Explain the sources and classification of air pollution.', answer: q11 },
];

export const getAdditionalTenMarkQuestion = (id) => ADDITIONAL_TEN_MARK_QUESTIONS.find((question) => question.id === id);
