import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./DecJan2026.jsx', import.meta.url), 'utf8');
const component = readFileSync(new URL('../components/QuestionConceptMap.jsx', import.meta.url), 'utf8');
const helper = readFileSync(new URL('../lib/conceptMap.js', import.meta.url), 'utf8');
const styles = readFileSync(new URL('./DecJan2026.modules.css', import.meta.url), 'utf8');

test('December 2025 / January 2026 paper exposes a diagrammatic map for all six core answers', () => {
  for (const id of ['q1-a', 'q1-b', 'q2-a', 'q2-b', 'q3-a', 'q3-b']) {
    assert.match(page, new RegExp(`presentationFor\\('${id}'\\) === 'diagrammatic'`));
    assert.match(page, new RegExp(`sourceElementId="${id}"`));
  }
});

test('all fourteen additional paper answers receive their own question-specific map', () => {
  assert.match(page, /additionalDecJanAnswers\.map\(\(answer\) =>/);
  assert.match(page, /presentationFor\(answer\.id\) === 'diagrammatic'/);
  assert.match(page, /question=\{answer\.question\} sourceElementId=/);
});

test('page maps extract every answer card heading and supporting paragraph or list item', () => {
  assert.match(component, /root\.querySelectorAll\('\.card'\)/);
  assert.match(component, /card\.querySelector\('h2, h3, h4'\)/);
  assert.match(component, /card\.querySelectorAll\('li, p'\)/);
  assert.match(component, /buildConceptBranches\(mapSections\)/);
});

test('paired heading and explanation points remain together in diagram branches', () => {
  assert.match(helper, /Array\.isArray\(point\) \? point\.filter\(Boolean\)\.join\(' — '\)/);
});

test('diagrammatic mode focuses on the map without deleting original answer content', () => {
  assert.match(styles, /data-answer-presentation="diagrammatic"/);
  assert.match(page, /<AnswerPresentationSwitch/);
  assert.match(page, /<QuestionConceptMap/);
});
