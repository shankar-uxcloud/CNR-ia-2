import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFiveMarkBranches, countFiveMarkMapPoints, flattenFiveMarkBlocks } from './fiveMarkConceptMap.js';
import { QUESTIONS } from '../data/questions.js';
import { FIVE_MARK_ANSWERS } from '../data/fiveMarkAnswers.js';
import { FIVE_MARK_PAPER_BANK } from '../data/fiveMarkPaperBank.js';

test('all supported answer block types are represented without dropping their content', () => {
  const blocks = [
    { type: 'p', text: 'Definition of the concept.' },
    { type: 'list', items: ['First type', 'Second type'] },
    { type: 'table', head: ['Type', 'Feature'], rows: [['A', 'One'], ['B', 'Two']] },
    { type: 'eq', title: 'Reaction', lines: ['A + B → C'] },
    { type: 'diagram', id: 'soilFoodSecurity', caption: 'Soil conservation cycle' },
    { type: 'note', title: 'Note', text: 'Important limitation.' },
    { type: 'key', title: 'Remember', text: 'Core exam point.' },
  ];
  const mapped = flattenFiveMarkBlocks(blocks);
  assert.equal(mapped.length, 9);
  for (const expected of ['Definition of the concept.', 'First type', 'Second type', 'Type · Feature — A — One', 'Type · Feature — B — Two', 'Reaction · A + B → C', 'Soil conservation cycle', 'Note: Important limitation.', 'Remember: Core exam point.']) {
    assert.ok(mapped.some((item) => item.text === expected), 'Missing mapped content: ' + expected);
  }
  assert.equal(mapped.find((item) => item.diagramId)?.diagramId, 'soilFoodSecurity');
});

test('subsections remain connected under their original major answer heading', () => {
  const branches = buildFiveMarkBranches([{ id: 'main', title: 'Main heading', blocks: [{ type: 'p', text: 'Main point' }], subsections: [{ title: 'Sub heading', blocks: [{ type: 'list', items: ['Sub point'] }] }] }]);
  assert.equal(branches.length, 1);
  assert.equal(branches[0].title, 'Main heading');
  assert.deepEqual(branches[0].items.map((item) => item.text), ['Main point', 'Sub heading', 'Sub point']);
  assert.equal(countFiveMarkMapPoints(branches), 2);
});

test('every answered five-mark record across all five modules produces a non-empty map', () => {
  const records = [
    ...QUESTIONS.map((question) => ({ id: question.id, module: question.module, answer: FIVE_MARK_ANSWERS[question.id] || [] })),
    ...FIVE_MARK_PAPER_BANK,
  ];
  const answered = records.filter((item) => item.answer?.length);
  assert.ok(answered.length > 0);
  const failures = answered.filter((item) => buildFiveMarkBranches(item.answer).length === 0);
  assert.deepEqual(failures.map((item) => item.id), []);
  const modules = new Set(answered.map((item) => item.module));
  assert.deepEqual([...modules].sort(), [1, 2, 3, 4, 5]);
});

test('mapped point totals equal every non-empty content block and list entry in each answered record', () => {
  const records = [
    ...QUESTIONS.map((question) => ({ id: question.id, answer: FIVE_MARK_ANSWERS[question.id] || [] })),
    ...FIVE_MARK_PAPER_BANK,
  ].filter((item) => item.answer?.length);
  for (const record of records) {
    const expected = record.answer.reduce((sum, section) => {
      const count = flattenFiveMarkBlocks(section.blocks || []).length;
      const nested = (section.subsections || []).reduce((subSum, subsection) => subSum + flattenFiveMarkBlocks(subsection.blocks || []).length, 0);
      return sum + count + nested;
    }, 0);
    assert.equal(countFiveMarkMapPoints(buildFiveMarkBranches(record.answer)), expected, record.id);
  }
});
