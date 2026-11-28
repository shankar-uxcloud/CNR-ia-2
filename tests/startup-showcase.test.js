import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { QUESTIONS } from '../src/data/questions.js';
import { FIVE_MARK_PAPER_BANK } from '../src/data/fiveMarkPaperBank.js';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const countByModule = (records, number) => records.filter((record) => record.module === number).length;

test('startup showcase is sourced from all five official CNR syllabus modules', () => {
  const catalogue = read('src/data/cnrAcademic.js');
  const showcase = read('src/data/startupShowcase.js');
  for (const title of ['Land', 'Water', 'Air', 'Biodiversity', 'Global warming']) {
    assert.ok(catalogue.includes("title: '" + title + "'"), 'missing official module: ' + title);
  }
  assert.match(showcase, /CNR_MODULES\.map/);
  assert.match(showcase, /module\.topics/);
  assert.match(showcase, /module\.description/);
});

test('each module uses real question records and the correct 5-mark / 10-mark counts', () => {
  for (const number of [1, 2, 3, 4, 5]) {
    assert.ok(countByModule(FIVE_MARK_PAPER_BANK, number) > 0, 'missing 5-mark source records for module ' + number);
  }
  assert.deepEqual([1, 2, 3, 4, 5].map((number) => countByModule(QUESTIONS, number)), [0, 0, 2, 4, 4]);
  assert.ok(FIVE_MARK_PAPER_BANK.find((record) => record.module === 1)?.question);
  assert.ok(FIVE_MARK_PAPER_BANK.find((record) => record.module === 2)?.question);
  assert.ok(QUESTIONS.find((record) => record.module === 3)?.question);
  assert.ok(QUESTIONS.find((record) => record.module === 4)?.question);
  assert.ok(QUESTIONS.find((record) => record.module === 5)?.question);
});

test('representative answers and diagrams are extracted from actual answer blocks', () => {
  const showcase = read('src/data/startupShowcase.js');
  assert.match(showcase, /question\?\.answer\?\.sections \|\| question\?\.answer/);
  assert.match(showcase, /block\?\.type === 'p'/);
  assert.match(showcase, /block\?\.type === 'diagram'/);
  assert.match(showcase, /diagramPreview/);
  for (const number of [1, 2, 3, 4, 5]) {
    const fiveMark = FIVE_MARK_PAPER_BANK.filter((record) => record.module === number);
    const tenMark = QUESTIONS.filter((record) => record.module === number);
    const candidates = [...tenMark, ...fiveMark];
    assert.ok(candidates.some((record) => {
      const sections = record.answer?.sections || record.answer || [];
      return sections.some((section) => (section.blocks || []).some((block) => block.type === 'diagram' && block.id));
    }), 'module ' + number + ' needs an existing answer diagram');
  }
});

test('20-second showcase stages follow the requested module sequence and final assembly', () => {
  const showcase = read('src/data/startupShowcase.js');
  assert.match(showcase, /start: 1, end: 20, moduleNumbers: \[1\]/);
  assert.match(showcase, /start: 21, end: 40, moduleNumbers: \[2\]/);
  assert.match(showcase, /start: 41, end: 60, moduleNumbers: \[3\]/);
  assert.match(showcase, /start: 61, end: 70, moduleNumbers: \[4\]/);
  assert.match(showcase, /start: 71, end: 80, moduleNumbers: \[5\]/);
  assert.match(showcase, /start: 81, end: 100, moduleNumbers: \[1, 2, 3, 4, 5\]/);
});
