import test from 'node:test';
import assert from 'node:assert/strict';
import { ANSWER_LINE_FILLERS, ANSWER_LINE_MODULES, getAnswerLineExpansion } from './answerLineFillers.js';

test('answer-line records cover all five modules without cross-module reassignment', () => {
  assert.deepEqual(ANSWER_LINE_MODULES.map((module) => module.number), [1, 2, 3, 4, 5]);
  for (const module of ANSWER_LINE_MODULES) assert.ok(module.count > 0, 'missing Module ' + module.number);
  for (const item of ANSWER_LINE_FILLERS) assert.ok(item.module >= 1 && item.module <= 5);
});

test('every record retains its original question identity and source metadata', () => {
  assert.equal(ANSWER_LINE_FILLERS.length, 70);
  for (const item of ANSWER_LINE_FILLERS) {
    assert.ok(item.id && item.question && item.questionRef && item.sourceTitle);
    assert.ok([6, 7, 8, 10].includes(item.originalMarks) || item.originalMarks === null);
  }
});

test('marks selector returns progressively broader source-derived content without padding', () => {
  const item = ANSWER_LINE_FILLERS.find((record) => record.lines.length >= 8);
  assert.ok(item);
  const two = getAnswerLineExpansion(item, 2);
  const five = getAnswerLineExpansion(item, 5);
  const ten = getAnswerLineExpansion(item, 10);
  assert.equal(two.lines.length, 2);
  assert.equal(five.lines.length, 8);
  assert.equal(ten.lines.length, Math.min(20, item.lines.length));
  assert.ok(five.lines.every((line) => item.lines.some((sourceLine) => sourceLine.id === line.id)));
});

test('unsupported or invalid mark values never fabricate content', () => {
  const item = ANSWER_LINE_FILLERS[0];
  assert.equal(getAnswerLineExpansion(item, 3).status, 'unavailable');
  assert.deepEqual(getAnswerLineExpansion(item, 3).lines, []);
});

test('supplementary and incomplete-source records remain explicitly identifiable', () => {
  assert.ok(ANSWER_LINE_FILLERS.some((item) => item.isSupplementary));
  assert.ok(ANSWER_LINE_FILLERS.some((item) => item.sourceSupportStatus === 'gap'));
});
