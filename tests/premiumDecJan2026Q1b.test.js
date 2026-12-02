import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/PremiumDecJan2026Q1b.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/PremiumDecJan2026Q1b.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const originalPaper = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const previousPremium = readFileSync(new URL('../src/pages/PremiumDecJan2026.jsx', import.meta.url), 'utf8');

test('Q1(b) premium answer is independently routed and linked without replacing Q1(a)', () => {
  assert.match(app, /PremiumDecJan2026Q1b/);
  assert.match(app, /\/premium-dec-jan-2026-q1b/);
  assert.match(originalPaper, /premium-dec-jan-2026-q1b/);
  assert.match(previousPremium, /premium-dec-jan-2026-q1b/);
  assert.match(page, /premium-dec-jan-2026-solved/);
});

test('official answer follows the supplied 5-mark objectives and 5-mark strategies scheme', () => {
  for (const term of ['Preservation of biodiversity', 'Sustainable land use', 'Protection of ecosystem services', 'Mitigation of climate change', 'Cultural & historical preservation']) assert.ok(page.includes(term), 'missing objective: ' + term);
  for (const term of ['Sustainable land management', 'Habitat restoration', 'Community engagement', 'Policy & legal framework', 'Making protected area', 'International co-operation']) assert.ok(page.includes(term), 'missing strategy: ' + term);
  assert.match(page, /OBJECTIVES <b>5 MARKS<\/b>/);
  assert.match(page, /STRATEGIES <b>5 MARKS<\/b>/);
  assert.match(page, /PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /function ExamList/);
  assert.match(page, /function PointGrid/);
  assert.ok(page.indexOf('<ExamList title="1. Objectives') < page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER'));
  assert.ok(page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER') < page.indexOf('<PointGrid title="Objectives'));
  assert.match(page, /landform-exam-list/);
});

test('diagram, memory cues, exam tips and source limitations are included', () => {
  for (const term of ['LandformStrategyDiagram', 'landform-map-root', 'landform-map-columns', 'landform-map-outcome', 'QUICK REVISION', 'VTU exam-writing tips', 'PDF page 3', 'PDF page number was not available', 'not a reproduced or numbered figure']) assert.ok(page.includes(term), 'missing academic or learning feature: ' + term);
  assert.match(styles, /@media\(max-width:640px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(styles, /@media print/);
  assert.match(styles, /var\(--surface-primary\)/);
});

test('question wording and academic source-gap disclosure are preserved', () => {
  assert.match(page, /What are the objectives of conservation of land forms\? Explain the strategies to conserve land forms\./);
  assert.match(page, /does not separately explain all five objectives or all six strategy headings/);
  assert.match(page, /soil erosion control, river and coastal protection, and watershed management/);
});
