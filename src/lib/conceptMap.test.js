import test from 'node:test';
import assert from 'node:assert/strict';
import { buildConceptBranches, flattenAnswerBlocks } from './conceptMap.js';
import { SOLVED_BANK_QUESTIONS } from '../data/solvedQuestionBank.js';
import { SOLVED_BANK_SUPPLEMENTARY_ANSWERS } from '../data/solvedQuestionBankAnswers.js';
import { EXISTING_ANSWER_BY_KEY } from '../data/solvedQuestionBankAnswerMap.js';
import { FIVE_MARK_PAPER_ANSWERS } from '../data/answers5/index.js';

test('concept maps retain every answer section and every supporting content point', () => {
  const sections = [
    { id: 'definition', title: 'Definition', blocks: [{ type: 'p', text: 'A complete definition.' }] },
    { id: 'types', title: 'Types', blocks: [{ type: 'list', items: ['Type A', 'Type B', 'Type C'] }] },
    { id: 'comparison', title: 'Comparison', blocks: [{ type: 'table', head: ['Method', 'Use'], rows: [['A', 'First use'], ['B', 'Second use']] }] },
  ];
  const branches = buildConceptBranches(sections);
  assert.equal(branches.length, 3);
  assert.deepEqual(branches.map((branch) => branch.title), ['Definition', 'Types', 'Comparison']);
  assert.equal(branches.reduce((sum, branch) => sum + branch.items.length, 0), 6);
  assert.match(branches[2].items[0].text, /Method · Use — A — First use/);
});

test('concept maps preserve existing diagram references, equations and academic notes', () => {
  const items = flattenAnswerBlocks([
    { type: 'diagram', id: 'water', caption: 'Hydrological cycle' },
    { type: 'eq', title: 'Reaction', lines: ['A + B → C'] },
    { type: 'note', kind: 'gap', text: 'Verify this source limitation.' },
  ]);
  assert.deepEqual(items.map((item) => item.diagramId || null), ['water', null, null]);
  assert.match(items[0].text, /Hydrological cycle/);
  assert.match(items[1].text, /A \+ B/);
  assert.match(items[2].text, /Verify this source limitation/);
});

test('supplementary answer sections become question-specific branches without dropping points', async () => {
  for (const [key, answer] of Object.entries(SOLVED_BANK_SUPPLEMENTARY_ANSWERS)) {
    const branches = buildConceptBranches(answer.sections);
    assert.ok(branches.length > 0, `No diagram branches generated for ${key}`);
    const sourcePoints = answer.sections.reduce((sum, section) => sum + (section.points || []).length, 0);
    const mappedPoints = branches.reduce((sum, branch) => sum + branch.items.length, 0);
    assert.equal(mappedPoints, sourcePoints, `Diagram content mismatch for ${key}`);
  }
});

test('all 70 Premium Solved Question Bank questions resolve to complete diagram branches', () => {
  const existingAnswers = new Map(FIVE_MARK_PAPER_ANSWERS.map((answer) => [answer.id, answer]));
  assert.equal(SOLVED_BANK_QUESTIONS.length, 70);
  for (const question of SOLVED_BANK_QUESTIONS) {
    let sections;
    const supplementary = SOLVED_BANK_SUPPLEMENTARY_ANSWERS[question.answerKey];
    if (supplementary) {
      sections = supplementary.sections;
    } else {
      const answerId = EXISTING_ANSWER_BY_KEY[question.answerKey];
      assert.ok(answerId, `No answer source mapping for ${question.id}`);
      const record = existingAnswers.get(answerId);
      assert.ok(record?.answer?.length, `Mapped answer record missing for ${question.id}: ${answerId}`);
      sections = record.answer;
    }
    const branches = buildConceptBranches(sections);
    assert.ok(branches.length > 0, `No concept-map branches generated for ${question.id}`);
    assert.ok(branches.every((branch) => branch.items.length > 0), `Empty concept-map branch for ${question.id}`);
  }
});
