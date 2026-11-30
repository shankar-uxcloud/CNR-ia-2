import test from 'node:test';
import assert from 'node:assert/strict';
import { FIVE_MARK_MODULE_1_ANSWERS } from '../src/data/answers5/module1.js';
import { FIVE_MARK_MODULE_2_ANSWERS } from '../src/data/answers5/module2.js';
import { FIVE_MARK_MODULE_3_ANSWERS } from '../src/data/answers5/module3.js';
import { FIVE_MARK_MODULE_4_ANSWERS } from '../src/data/answers5/module4.js';
import { FIVE_MARK_MODULE_5_ANSWERS } from '../src/data/answers5/module5.js';
import { MODEL_21CV654 } from '../src/data/modelQuestionPaper21cv654.js';
import { additionalDecJanAnswers } from '../src/data/decJan2026Additional.js';
import { EXAM_ANSWERS } from '../src/data/juneJuly2026.js';

const byId = (items, id) => items.find((item) => item.id === id);
const collectStrings = (value) => typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(collectStrings) : value && typeof value === 'object' ? Object.values(value).flatMap(collectStrings) : [];
const wordCount = (value) => (collectStrings(value).join(' ').match(/[\p{L}\p{N}]+(?:[’'’-][\p{L}\p{N}]+)*/gu) || []).length;
const all = [
  ...FIVE_MARK_MODULE_1_ANSWERS,
  ...FIVE_MARK_MODULE_2_ANSWERS,
  ...FIVE_MARK_MODULE_3_ANSWERS,
  ...FIVE_MARK_MODULE_4_ANSWERS,
  ...FIVE_MARK_MODULE_5_ANSWERS,
];

test('the three paper collections retain 70 distinct module-mapped answer records', () => {
  assert.equal(all.length, 70);
  assert.equal(new Set(all.map((item) => item.id)).size, 70);
  for (const moduleAnswers of [FIVE_MARK_MODULE_1_ANSWERS, FIVE_MARK_MODULE_2_ANSWERS, FIVE_MARK_MODULE_3_ANSWERS, FIVE_MARK_MODULE_4_ANSWERS, FIVE_MARK_MODULE_5_ANSWERS]) {
    assert.equal(moduleAnswers.length, 14);
    assert.equal(moduleAnswers.filter((item) => item.id.startsWith('june-july-2026-')).length, 4);
    assert.equal(moduleAnswers.filter((item) => item.id.startsWith('dec-jan-2026-')).length, 4);
    assert.equal(moduleAnswers.filter((item) => item.id.startsWith('21cv654-')).length, 6);
  }
});

test('all 20 June/July and 14 additional Dec/Jan long-form answers retain exam-ready depth', () => {
  assert.equal(EXAM_ANSWERS.length, 20);
  assert.equal(additionalDecJanAnswers.length, 14);
  const shortAnswers = [
    ...EXAM_ANSWERS.map((answer) => ({ id: 'June ' + answer.id, words: wordCount([answer.intro, answer.sections, answer.conclusion]), marks: answer.marks })),
    ...additionalDecJanAnswers.map((answer) => ({ id: 'Dec/Jan ' + answer.id, words: wordCount([answer.intro, answer.sections, answer.diagram, answer.conclusion]), marks: 10 })),
  ].filter((answer) => answer.words < 150);
  assert.deepEqual(shortAnswers, [], 'Expand these long-form answers to 150+ words: ' + JSON.stringify(shortAnswers));
  assert.ok(EXAM_ANSWERS.every((answer) => answer.marks === 10));
});

test('source verification is recorded without promoting partial or gap answers to complete', () => {
  assert.equal(all.filter((item) => item.reviewStatus === 'source-verified').length, 54);
  assert.equal(all.filter((item) => item.reviewStatus !== 'source-verified').length, 16);

  const conjunctive = byId(FIVE_MARK_MODULE_2_ANSWERS, '21cv654-3-b-');
  assert.notEqual(conjunctive.reviewStatus, 'source-verified');
  assert.match(conjunctive.reviewReason, /only in the Module 2 contents/);
  assert.match(JSON.stringify(conjunctive.answer), /supplementary/i);

  for (const id of ['21cv654-6-b-', '21cv654-6-c-']) {
    const answer = byId(FIVE_MARK_MODULE_3_ANSWERS, id);
    assert.notEqual(answer.reviewStatus, 'source-verified');
    assert.match(answer.reviewReason, /supplied notes do not develop/i);
  }
});

test('corrected source coverage recognises ozone health effects and climate-driver sections', () => {
  assert.equal(byId(FIVE_MARK_MODULE_3_ANSWERS, '21cv654-6-a-').reviewStatus, 'source-verified');
  assert.equal(byId(FIVE_MARK_MODULE_4_ANSWERS, '21cv654-7-c-').reviewStatus, 'source-verified');
  assert.match(byId(FIVE_MARK_MODULE_3_ANSWERS, '21cv654-6-a-').reviewReason, /pp\. 30–31/);
  assert.match(byId(FIVE_MARK_MODULE_4_ANSWERS, '21cv654-7-c-').reviewReason, /pp\. 48–49/);
});

test('thermal-power EIA explanations are explicitly supplementary to the hydropower-focused notes', () => {
  for (const [moduleAnswers, id] of [
    [FIVE_MARK_MODULE_5_ANSWERS, 'june-july-2026-q10b'],
    [FIVE_MARK_MODULE_5_ANSWERS, 'dec-jan-2026-10a'],
  ]) {
    const answer = byId(moduleAnswers, id);
    assert.equal(answer.reviewStatus, 'needs-source-review');
    assert.match(JSON.stringify(answer.answer), /thermal-power-plant-specific assessment/i);
    assert.match(JSON.stringify(answer.answer), /supplementary applications/i);
  }
});

test('December/January thermal EIA answer labels its supplementary project-specific detail', () => {
  const answer = additionalDecJanAnswers.find((item) => item.id === '10a');
  assert.match(answer.intro, /hydropower case study/);
  assert.match(answer.intro, /clearly supplementary applications/);
});

test('21CV654 conjunctive-use source-page metadata no longer cites unrelated notes pages', () => {
  const part = MODEL_21CV654.flatMap((group) => group.parts).find((item) => item.code === '3(b)');
  assert.match(part.pages, /^Supplementary/);
  assert.match(part.pages, /PDF viewer p\. 14/);
  assert.match(part.answer, /Source coverage/i);
});
