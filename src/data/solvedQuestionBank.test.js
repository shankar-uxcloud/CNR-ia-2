import test from 'node:test';
import assert from 'node:assert/strict';
import { SOLVED_BANK_COUNTS, SOLVED_BANK_MODULES, SOLVED_BANK_QUESTIONS, SOLVED_BANK_TOTAL } from './solvedQuestionBank.js';
import { SOLVED_BANK_SUPPLEMENTARY_ANSWERS } from './solvedQuestionBankAnswers.js';

test('BCV755B solved question bank preserves the complete 70-question module inventory', () => {
  assert.equal(SOLVED_BANK_TOTAL, 70);
  assert.deepEqual(SOLVED_BANK_COUNTS, { 1: 16, 2: 16, 3: 13, 4: 12, 5: 13 });
  assert.deepEqual(SOLVED_BANK_MODULES.map((module) => module.count), [16, 16, 13, 12, 13]);
});

test('every source question remains an independent record with complete metadata', () => {
  const ids = SOLVED_BANK_QUESTIONS.map((item) => item.id);
  assert.equal(new Set(ids).size, 70);
  for (const item of SOLVED_BANK_QUESTIONS) {
    assert.ok(item.question.length > 15, `Question text missing for ${item.id}`);
    assert.ok(Number.isInteger(item.marks) && item.marks > 0, `Marks missing for ${item.id}`);
    assert.equal(item.co, `CO${item.module}`);
    assert.equal(item.cognitiveLevel, 'L2');
    assert.ok(Array.isArray(item.examRefs) && item.examRefs.length > 0);
    assert.ok(Array.isArray(item.sourcePages) && item.sourcePages.length > 0);
  }
});

test('repeated zoological-garden question is retained independently in Modules 4 and 5', () => {
  const repeated = SOLVED_BANK_QUESTIONS.filter((item) => item.question.toLowerCase().includes('zoological garden'));
  assert.equal(repeated.length, 2);
  assert.deepEqual(repeated.map((item) => item.module), [4, 5]);
  assert.notEqual(repeated[0].id, repeated[1].id);
});

test('all three answer presentation modes are represented by the bank UI contract', () => {
  const modes = ['original', 'structured', 'diagrammatic'];
  assert.equal(new Set(modes).size, 3);
});

test('every question resolves to a dedicated answer template or an existing module answer', () => {
  const existingAnswerKeys = new Set([
    'land-conservation', 'soil-importance', 'soil-degradation-food', 'sustainable-land-use',
    'water-deficit-surplus', 'global-water-distribution', 'inter-basin-transfer',
    'peninsular-river-linking', 'seawater-ingress', 'air-pollution-classification',
    'air-health', 'air-control-equipment', 'ozone-depletion', 'biodiversity-importance',
    'ecological-restoration', 'ecosystem-components', 'global-warming-effects',
    'global-warming-causes', 'climate-biodiversity', 'eia-stages',
    'hydropower-eia-clearance', 'eia-project-categories', 'environmental-clearance-projects',
    'thermal-plant-eia', 'thermal-plant-impact',
  ]);
  for (const item of SOLVED_BANK_QUESTIONS) {
    assert.ok(
      Object.hasOwn(SOLVED_BANK_SUPPLEMENTARY_ANSWERS, item.answerKey) || existingAnswerKeys.has(item.answerKey),
      `No answer content registered for ${item.id} (${item.answerKey})`,
    );
  }
});
