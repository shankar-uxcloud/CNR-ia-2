import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/PremiumDecJan2026Q3a.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/PremiumDecJan2026Q3a.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const paper = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const premiumIndex = readFileSync(new URL('../src/pages/PremiumDecJan2026.jsx', import.meta.url), 'utf8');
const q2a = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2a.jsx', import.meta.url), 'utf8');
const q1b = readFileSync(new URL('../src/pages/PremiumDecJan2026Q1b.jsx', import.meta.url), 'utf8');
const scheme = readFileSync(new URL('../src/data/decJanVisualScheme.js', import.meta.url), 'utf8');

test('Q3(a) has a dedicated route and is linked from the paper and premium navigation', () => {
  assert.match(app, /PremiumDecJan2026Q3a/);
  assert.match(app, /premium-dec-jan-2026-q3a/);
  assert.match(paper, /premium-dec-jan-2026-q3a/);
  assert.match(premiumIndex, /premium-dec-jan-2026-q3a/);
  assert.match(q2a, /premium-dec-jan-2026-q3a/);
  assert.match(q1b, /premium-dec-jan-2026-q3a/);
  assert.match(page, /ORIGINAL VTU QUESTION · 3\(a\) · 10 MARKS/);
  assert.match(page, /Discuss briefly on global water resource\./);
});

test('Part A preserves the official 3 + 3 + 4 marking allocation and all scheme headings', () => {
  assert.match(page, /DISTRIBUTION <b>3 MARKS<\/b>/);
  assert.match(page, /FRESHWATER TYPES <b>3 MARKS<\/b>/);
  assert.match(page, /GLOBAL ISSUES <b>4 MARKS<\/b>/);
  for (const term of ['Oceans (saline water)','Freshwater','Glaciers and ice caps','Groundwater','Lakes','Rivers','Freshwater scarcity','Water pollution','Climate change']) {
    assert.ok(page.includes(term), 'missing scheme heading: ' + term);
  }
  assert.match(scheme, /'q3-a'/);
  assert.match(scheme, /Oceans: approximately 97%/);
  assert.match(scheme, /Freshwater: approximately 3%/);
  assert.match(page, /PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.ok(page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER') > page.indexOf('Issues faced by global water resources'));
});

test('source precision, diagrams, memory cues, PDF pages and mobile layouts are covered', () => {
  for (const term of ['97.5%','2.5%','68.7%','30.1%','1.2%','WaterDistributionDiagram','WaterIssuesDiagram','QUICK REVISION','VTU exam-writing tips','PDF page 14','PDF page 15','PDF pages 17 and 20–22','PDF pages 47–51','not a numbered PDF figure']) {
    assert.ok(page.includes(term), 'missing source/learning detail: ' + term);
  }
  assert.match(page, /combined share, not a separate percentage/);
  assert.match(styles, /@media\(max-width:720px\)/);
  assert.match(styles, /@media\(max-width:480px\)/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /water-precision-note/);
});

test('scheme approximation is not silently replaced by the notes precision', () => {
  assert.match(page, /approximately 97%/);
  assert.match(page, /approximately 3%/);
  assert.match(page, /Full Notes precision: 97\.5% saline water · 2\.5% freshwater/);
  assert.match(page, /Part A preserves the scheme figures/);
});
