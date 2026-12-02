import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2a.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2a.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const originalPaper = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const q1a = readFileSync(new URL('../src/pages/PremiumDecJan2026.jsx', import.meta.url), 'utf8');
const q1b = readFileSync(new URL('../src/pages/PremiumDecJan2026Q1b.jsx', import.meta.url), 'utf8');

test('Q2(a) premium answer has a dedicated route and navigation from existing solved pages', () => {
  assert.match(app, /PremiumDecJan2026Q2a/);
  assert.match(app, /premium-dec-jan-2026-q2a/);
  assert.match(originalPaper, /premium-dec-jan-2026-q2a/);
  assert.match(q1a, /premium-dec-jan-2026-q2a/);
  assert.match(q1b, /premium-dec-jan-2026-q2a/);
  assert.match(page, /ORIGINAL VTU QUESTION · 2\(a\) · 10 MARKS/);
});

test('answer covers every indicator and improvement strategy listed in the scheme map', () => {
  for (const term of ['Soil organic matter','Soil pH','Nutrient levels','Soil structure','Biological activity']) assert.ok(page.includes(term), 'missing indicator: ' + term);
  for (const term of ['Conservation tillage','Cover cropping','Organic amendments','Agroforestry']) assert.ok(page.includes(term), 'missing strategy: ' + term);
  assert.match(page, /PART A · SCHEME-ALIGNED EXAMINATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.ok(page.indexOf('<ExamList title="1. Indicators') < page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER'));
  const partB = page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER');
  assert.ok(partB >= 0);
  assert.ok(page.indexOf('Indicators of soil health', partB) > partB);
});

test('diagrams, memory cues, exam tips and source limitations are included', () => {
  for (const term of ['SoilHealthDiagram','SoilImprovementMap','soil-map-groups','soil-strategy-flow','QUICK REVISION','VTU exam-writing tips','PDF page 10','PDF pages 11–13','not a reproduced or numbered PDF figure','not separately provide a subsection for all four scheme strategies']) assert.ok(page.includes(term), 'missing learning/source detail: ' + term);
  assert.match(styles, /@media\(max-width:680px\)/);
  assert.match(styles, /@media\(max-width:380px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});

test('the 10-mark answer does not invent an official 5+5 mark allocation', () => {
  assert.match(page, /STUDY STRUCTURE · 10 MARKS/);
  assert.doesNotMatch(page, /OFFICIAL SCHEME SPLIT/);
});
