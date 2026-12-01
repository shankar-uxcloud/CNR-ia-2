import test from 'node:test';
import assert from 'node:assert/strict';
import { SOLVED_PAPER_ANSWERS, SOLVED_PAPER_MODULES } from '../data/juneJuly2026Solved.js';
import { buildConceptBranches } from '../lib/conceptMap.js';

test('standalone June/July atlas covers all 24 full-paper subquestions', () => {
  assert.equal(SOLVED_PAPER_ANSWERS.length, 24);
  assert.deepEqual(SOLVED_PAPER_MODULES.map((module) =>
    SOLVED_PAPER_ANSWERS.filter((answer) => answer.module === module.id).length
  ), [4, 4, 4, 6, 6]);
});

test('every standalone diagram has 3–4 branches and preserves every answer point', () => {
  for (const answer of SOLVED_PAPER_ANSWERS) {
    const sections = answer.sections.map((section, index) => ({
      id: `${answer.id}-${index}`,
      title: section.heading,
      points: section.points,
    }));
    const branches = buildConceptBranches(sections);
    assert.ok(branches.length >= 3 && branches.length <= 4, answer.id);
    const sourcePointCount = sections.reduce((sum, section) => sum + section.points.length, 0);
    const mappedPointCount = branches.reduce((sum, branch) => sum + branch.items.length, 0);
    assert.equal(mappedPointCount, sourcePointCount, answer.id);
  }
});
