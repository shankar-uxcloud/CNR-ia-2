import test from 'node:test';
import assert from 'node:assert/strict';
import { SOLVED_PAPER_ANSWERS, SOLVED_PAPER_MODULES, SOLVED_PAPER_QUESTIONS, SOLVED_PAPER_AUDIT } from './juneJuly2026Solved.js';
test('June/July 2026 solved paper contains all ten full questions and 24 subquestions', () => {
 assert.equal(SOLVED_PAPER_QUESTIONS.length,10); assert.equal(SOLVED_PAPER_ANSWERS.length,24);
 assert.equal(new Set(SOLVED_PAPER_ANSWERS.map(x=>x.id)).size,24);
 assert.deepEqual(SOLVED_PAPER_MODULES.map(m=>SOLVED_PAPER_ANSWERS.filter(x=>x.module===m.id).length),[4,4,4,6,6]);
 assert.equal(SOLVED_PAPER_AUDIT.marksTotal,200);
});
test('every subquestion has complete answer sections and a diagram sequence',()=>{
 for(const x of SOLVED_PAPER_ANSWERS){assert.ok(x.wording.length>20,x.id);assert.ok(x.intro.length>80,x.id);assert.ok([6,8,10].includes(x.marks),x.id);assert.ok(x.sections.length>=2,x.id);assert.ok(x.sections.every(s=>s.heading&&s.points.length>=2),x.id);assert.ok(x.flow.length>=4,x.id);assert.ok(x.source.length>20,x.id);}
});
test('question paper retains all Q1-Q10 subpart counts and OR pairs',()=>{
 assert.deepEqual(SOLVED_PAPER_QUESTIONS.map(q=>q.number),[1,2,3,4,5,6,7,8,9,10]);
 assert.deepEqual(SOLVED_PAPER_QUESTIONS.map(q=>q.parts.length),[2,2,2,2,2,2,3,3,3,3]);
 assert.deepEqual(SOLVED_PAPER_QUESTIONS.map(q=>q.alternative),['A','B','A','B','A','B','A','B','A','B']);
});
