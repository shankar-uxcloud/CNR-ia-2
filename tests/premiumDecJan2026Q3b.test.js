import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/PremiumDecJan2026Q3b.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/PremiumDecJan2026Q3b.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const paper = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const premiumIndex = readFileSync(new URL('../src/pages/PremiumDecJan2026.jsx', import.meta.url), 'utf8');
const q3a = readFileSync(new URL('../src/pages/PremiumDecJan2026Q3a.jsx', import.meta.url), 'utf8');
const scheme = readFileSync(new URL('../src/data/decJanVisualScheme.js', import.meta.url), 'utf8');

test('Q3(b) has its own route and links from the paper and premium solved navigation', () => {
  assert.match(app, /PremiumDecJan2026Q3b/);
  assert.match(app, /premium-dec-jan-2026-q3b/);
  assert.match(paper, /premium-dec-jan-2026-q3b/);
  assert.match(premiumIndex, /premium-dec-jan-2026-q3b/);
  assert.match(q3a, /premium-dec-jan-2026-q3b/);
});

test('official answer preserves the exact question and the supplied 2+4+4 mark allocation', () => {
  assert.match(page, /Explain briefly inter-basin water transfer and its importance in India\./);
  assert.match(page, /02 MARKS/);
  assert.match(page, /04 MARKS/);
  assert.match(page, /2 marks/);
  assert.match(page, /4 marks/);
  assert.match(page, /Concept of inter-basin water transfer/);
  assert.match(page, /Objectives of inter-basin water transfer/);
  assert.match(page, /Importance of IBWT in India/);
  for (const term of ['Irrigation','Drinking water','Hydropower','Drought mitigation','surplus','deficit']) assert.match(page,new RegExp(term,'i'));
  assert.match(scheme, /'q3-b'/);
  assert.match(scheme, /Transfer water from surplus basins to deficit basins/);
});

test('Part A and Part B are separate and include original study diagrams', () => {
  const partA=page.indexOf('PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER');
  const partB=page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER');
  assert.ok(partA>=0 && partB>partA);
  assert.ok(page.indexOf('BasinTransferDiagram',partB)>partB);
  assert.ok(page.indexOf('ObjectiveDiagram',partB)>partB);
  assert.match(page,/STUDY FIGURE 1/);
  assert.match(page,/STUDY FIGURE 2/);
  assert.match(page,/original study schematics/);
});

test('India examples, revision, exam tips and verified source page references are included', () => {
  for (const term of ['Mahanadi','Godavari','Krishna','Pennar','Cauvery','Vaigai','Inchampalli','Pulichintala','C–O–I','VTU EXAM-WRITING TIPS','PDF pages 17–18/57','PDF page 19/57','PDF page 20/57']) {
    assert.ok(page.includes(term), 'missing required detail: '+term);
  }
  assert.match(page,/not a geographic map/);
  assert.match(page,/not a numbered PDF figure/);
});

test('responsive layouts and reduced-motion preferences are included', () => {
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /@media\(max-width:520px\)/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /ibwt-flow-map/);
});
