import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const page = read('src/pages/PremiumDecJan2026Q3a.jsx');
const styles = read('src/pages/PremiumDecJan2026Q3a.css');
const app = read('src/App.jsx');
const paper = read('src/pages/DecJan2026.jsx');
const index = read('src/pages/PremiumDecJan2026.jsx');
const q1b = read('src/pages/PremiumDecJan2026Q1b.jsx');
const q2a = read('src/pages/PremiumDecJan2026Q2a.jsx');
const q2b = read('src/pages/PremiumDecJan2026Q2b.jsx');
const scheme = read('src/data/decJanVisualScheme.js');

test('Q3(a) premium page is routed and linked from the original paper and premium navigation', () => {
  assert.match(app, /PremiumDecJan2026Q3a/);
  assert.match(app, /premium-dec-jan-2026-q3a/);
  assert.match(paper, /Open Premium Q3\(a\) · Global Water Resources/);
  for (const file of [index, q1b, q2a, q2b]) assert.match(file, /premium-dec-jan-2026-q3a/);
  assert.match(page, /ORIGINAL VTU QUESTION · 3\(a\) · 10 MARKS/);
  assert.match(page, /Discuss briefly on global water resource\./);
});

test('answer follows the exact 3+3+4 evaluation structure and all supplied scheme headings', () => {
  assert.match(page, /3 marks[\s\S]*?Water distribution/);
  assert.match(page, /3 marks[\s\S]*?Freshwater types/);
  assert.match(page, /4 marks[\s\S]*?Global issues/);
  for (const term of ['Oceans – approximately 97%','Freshwater – approximately 3%','Glaciers and ice caps','Groundwater','Lakes','Rivers','Water scarcity','Water pollution','Climate change']) assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'missing scheme point: '+term);
  assert.match(scheme, /'q3-a'/);
  assert.match(page, /PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
});

test('visual diagrams, memory cues, exam tips and source accuracy caveats are present', () => {
  for (const term of ['WaterDistributionDiagram','WaterIssuesDiagram','97%','3%','68.7%','30.1%','1.2%','QUICK REVISION','VTU exam-writing tips','PDF pages 14–15','PDF page 35','PDF page 48','97.5% / 2.5%']) assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'missing diagram or source detail: '+term);
  assert.match(styles, /@media\(max-width:720px\)/);
  assert.match(styles, /@media\(max-width:560px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});

test('scheme distribution is distinguished from the more precise note distribution', () => {
  assert.match(page, /scheme’s 97% \/ 3% is retained in Part A/);
  assert.match(page, /notes use the more precise approximate split 97\.5% \/ 2\.5%/);
  assert.match(page, /Percentages of freshwater/);
});
