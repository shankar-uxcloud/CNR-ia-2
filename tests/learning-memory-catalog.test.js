import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEARNING_MEMORY_ANSWERS,
  LEARNING_MEMORY_ANSWER_COUNTS,
  getLearningMemoryAnswer,
} from '../src/lib/learningMemoryCatalog.js';

test('memory catalogue includes every authored answer family', () => {
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.coreTen >= 10);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.additionalTen >= 1);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.fiveMarkPaper > 0);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.fiveMarkCore > 0);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.twoMark >= 10);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.iaOne > 0);
  assert.ok(LEARNING_MEMORY_ANSWER_COUNTS.iaTwo >= 10);
  assert.equal(LEARNING_MEMORY_ANSWER_COUNTS.total, LEARNING_MEMORY_ANSWERS.length);
});

test('catalogue IDs are unique and every entry has usable source metadata and answer sections', () => {
  const ids = LEARNING_MEMORY_ANSWERS.map((answer) => answer.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const answer of LEARNING_MEMORY_ANSWERS) {
    assert.ok(answer.id);
    assert.ok(answer.sourceId);
    assert.ok(answer.sourceLabel);
    assert.ok(answer.question);
    assert.ok(Number.isInteger(answer.module) && answer.module >= 1 && answer.module <= 5);
    assert.ok(Number.isInteger(answer.marks) && answer.marks > 0);
    assert.ok(answer.sections.length > 0, answer.id);
    for (const section of answer.sections) {
      assert.ok(section.title, answer.id);
      assert.ok(Array.isArray(section.blocks), answer.id);
      assert.ok(section.blocks.length > 0 || section.subsections?.length > 0, answer.id);
    }
  }
});

test('original core-answer deep links resolve to their namespaced memory record', () => {
  const firstCore = LEARNING_MEMORY_ANSWERS.find((answer) => answer.kind === 'core-10');
  assert.ok(firstCore);
  assert.equal(getLearningMemoryAnswer(firstCore.id), firstCore);
  assert.equal(getLearningMemoryAnswer('missing-record'), null);
});
