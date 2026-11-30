import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EXAM_ANSWERS, EXAM_MODULES } from '../src/data/juneJuly2026.js';
import { additionalDecJanAnswers } from '../src/data/decJan2026Additional.js';
import { MODEL_21CV654 } from '../src/data/modelQuestionPaper21cv654.js';

const decPage = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const modelPage = readFileSync(new URL('../src/pages/ModelQuestionPaper21CV654.jsx', import.meta.url), 'utf8');
const junePage = readFileSync(new URL('../src/pages/JuneJuly2026.jsx', import.meta.url), 'utf8');
const studyTools = readFileSync(new URL('../src/components/AnswerStudyTools.jsx', import.meta.url), 'utf8');

test('December/January collection retains all six core and fourteen additional subquestions', () => {
  const coreIds = ['q1-a', 'q1-b', 'q2-a', 'q2-b', 'q3-a', 'q3-b'];
  for (const id of coreIds) {
    assert.match(decPage, new RegExp('id="' + id + '"'));
    assert.match(decPage, new RegExp('answerId="dec-jan-2026-' + id + '"'));
  }
  assert.equal(additionalDecJanAnswers.length, 14);
  assert.equal(new Set(additionalDecJanAnswers.map(item => item.id)).size, 14);
  for (const item of additionalDecJanAnswers) {
    assert.ok(item.question && item.intro && item.conclusion && item.diagram, item.id + ' must retain complete answer fields');
    assert.ok(Array.isArray(item.sections) && item.sections.length > 0, item.id + ' must have structured sections');
    assert.ok(item.sections.every(section => section.title && section.points.length > 0), item.id + ' has an empty section');
  }
});

test('June/July collection contains all twenty unique answers across the five mapped modules', () => {
  assert.equal(EXAM_ANSWERS.length, 20);
  assert.equal(new Set(EXAM_ANSWERS.map(item => item.id)).size, 20);
  assert.deepEqual(EXAM_MODULES.map(item => item.id), [1, 2, 3, 4, 5]);
  for (const item of EXAM_ANSWERS) {
    assert.ok(item.question && item.title && item.intro && item.conclusion && item.source, item.id + ' is missing answer metadata');
    assert.ok(item.sections.length > 0 && item.sections.every(section => section.heading && section.points.length > 0), item.id + ' has empty structured sections');
    assert.equal(item.marks, 10, item.id + ' must preserve the supplied paper allocation');
    assert.ok(junePage.includes('AnswerStudyTools'), 'June/July page must use the shared revision component');
  }
});

test('21CV654 retains all thirty original subquestions, modules, marks and answer text', () => {
  const parts = MODEL_21CV654.flatMap(group => group.parts.map(part => ({ ...part, module: group.module })));
  assert.equal(parts.length, 30);
  assert.equal(new Set(parts.map(part => part.code)).size, 30);
  assert.ok(parts.every(part => [6, 7, 8].includes(part.marks)));
  assert.ok(parts.every(part => part.question && part.pages && part.answer.trim().length > 0));
  assert.ok(parts.every(part => part.answer.trim().split(/\s+/).length >= 150), 'Every expanded study answer must retain substantive explanatory content');
  assert.ok(modelPage.includes('AnswerStudyTools'));
});

test('all three answer collections expose reading-time, copy and focused-print integration', () => {
  assert.match(decPage, /readingText=/);
  assert.match(decPage, /copyText=/);
  assert.match(decPage, /printElementId=/);
  assert.match(junePage, /readingText=/);
  assert.match(junePage, /copyText=/);
  assert.match(junePage, /printElementId=/);
  assert.match(modelPage, /readingText=/);
  assert.match(modelPage, /copyText=/);
  assert.match(modelPage, /printElementId=/);
});

test('shared study tools calculate reading time, persist checklists, copy answer text and print one selected answer', () => {
  assert.match(studyTools, /readingMinutes/);
  assert.match(studyTools, /domReadingText/);
  assert.match(studyTools, /navigator\.clipboard/);
  assert.match(studyTools, /window\.print\(\)/);
  assert.match(studyTools, /data-print-target/);
  assert.match(studyTools, /localStorage\.setItem/);
});
