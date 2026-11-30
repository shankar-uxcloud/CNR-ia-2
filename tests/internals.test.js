import test from 'node:test';
import assert from 'node:assert/strict';
import { IA1_GROUPS, IA1_META, IA1_QUESTIONS, IA1_SOURCE_GAPS } from '../src/data/internals/ia1.js';

test('IA-1 metadata preserves the supplied course and assessment details', () => {
  assert.equal(IA1_META.code, 'BCV755B');
  assert.equal(IA1_META.scheme, 'VTU 2022 Scheme');
  assert.equal(IA1_META.assessment, 'IA-1');
  assert.equal(IA1_META.duration, '1 hour');
  assert.equal(IA1_META.maximumMarks, 25);
});

test('IA-1 contains five full-question groups and ten subquestions', () => {
  assert.equal(IA1_GROUPS.length, 5);
  assert.equal(IA1_QUESTIONS.length, 10);
  assert.deepEqual(IA1_GROUPS.map((group) => group.number), [1, 2, 3, 4, 5]);
  assert.ok(IA1_QUESTIONS.every((question) => question.marks === 5));
});

test('every subquestion contains 2-, 5- and 10-mark answer formats', () => {
  for (const question of IA1_QUESTIONS) {
    assert.ok(question.answers['2']?.trim(), `${question.id} is missing its 2-mark answer`);
    assert.ok(question.answers['5']?.trim(), `${question.id} is missing its 5-mark answer`);
    assert.ok(question.answers['10']?.trim(), `${question.id} is missing its 10-mark answer`);
    assert.ok(question.source?.trim(), `${question.id} is missing source metadata`);
    const wordCount = (value) => value.trim().split(/\\s+/).length;
    assert.ok(wordCount(question.answers['2']) >= 30 && wordCount(question.answers['2']) <= 60, `${question.id} 2-mark answer should be 30–60 words`);
    assert.ok(wordCount(question.answers['5']) >= 150 && wordCount(question.answers['5']) <= 250, `${question.id} 5-mark answer should be 150–250 words`);
    assert.ok(wordCount(question.answers['10']) >= 300 && wordCount(question.answers['10']) <= 500, `${question.id} 10-mark answer should be 300–500 words`);
  }
  assert.equal(IA1_QUESTIONS.length * 3, 30);
});

test('OR relationships and module mapping are explicit', () => {
  assert.equal(IA1_GROUPS[0].relation, 'OR with Q2');
  assert.equal(IA1_GROUPS[1].relation, 'OR with Q1');
  assert.equal(IA1_GROUPS[2].relation, 'OR with Q4');
  assert.equal(IA1_GROUPS[3].relation, 'OR with Q3');
  assert.equal(IA1_GROUPS[4].parts.length, 2);
  assert.equal(IA1_GROUPS[0].module, 1);
  assert.equal(IA1_GROUPS[1].module, 1);
  assert.equal(IA1_GROUPS[2].module, 2);
  assert.equal(IA1_GROUPS[3].module, 2);
  assert.equal(IA1_GROUPS[4].module, 3);
});

test('known source gaps are disclosed instead of silently filled', () => {
  assert.ok(IA1_SOURCE_GAPS.length >= 3);
  for (const gap of IA1_SOURCE_GAPS) {
    const question = IA1_QUESTIONS.find((item) => item.id === gap.id);
    assert.ok(question?.gap);
    assert.match(question.sourceStatus, /Partial coverage/);
  }
});
