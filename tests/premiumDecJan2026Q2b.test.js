import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2b.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2b.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const originalPaper = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const premiumIndex = readFileSync(new URL('../src/pages/PremiumDecJan2026.jsx', import.meta.url), 'utf8');
const q2a = readFileSync(new URL('../src/pages/PremiumDecJan2026Q2a.jsx', import.meta.url), 'utf8');
const scheme = readFileSync(new URL('../src/data/decJanVisualScheme.js', import.meta.url), 'utf8');

test('Q2(b) has a dedicated route and links from the original paper and premium navigation', () => {
  assert.match(app, /PremiumDecJan2026Q2b/);
  assert.match(app, /premium-dec-jan-2026-q2b/);
  assert.match(originalPaper, /premium-dec-jan-2026-q2b/);
  assert.match(premiumIndex, /premium-dec-jan-2026-q2b/);
  assert.match(q2a, /premium-dec-jan-2026-q2b/);
  assert.match(page, /ORIGINAL VTU QUESTION · 2\(b\) · 10 MARKS/);
  assert.match(page, /Brief the causes and impact of deforestation on land resource\./);
});

test('answer covers every cause and impact heading in the repository scheme transcription', () => {
  for (const term of ['Agricultural expansion','Commercial logging','Infrastructure development','Mining and extractive industries','Animal collection']) assert.ok(page.includes(term), 'missing scheme cause: ' + term);
  for (const term of ['Loss of biodiversity','Climate change','Soil erosion and degradation','Disruption of the water cycle','Loss of livelihoods','Erosion of cultural heritage']) assert.ok(page.includes(term), 'missing scheme impact: ' + term);
  assert.match(scheme, /'q2-b'/);
  assert.match(page, /PART A · SCHEME-ALIGNED EXAMINATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
  const partB = page.indexOf('PART B · PREMIUM NEON VISUAL STUDY ANSWER');
  assert.ok(partB > page.indexOf('AnswerList title="2. Impacts'));
  assert.ok(page.indexOf('Drivers of deforestation', partB) > partB);
});

test('question-specific diagrams, revision cues, exam tips and source page references are included', () => {
  for (const term of ['DeforestationFlow','LandImpactMap','deforest-flow','deforest-land-map','QUICK REVISION','VTU exam-writing tips','PDF page 3–4','PDF page 5','PDF page 6','PDF page 7','animal collection']) assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'missing diagram or source detail: ' + term);
  assert.match(styles, /@media\(max-width:720px\)/);
  assert.match(styles, /@media\(max-width:560px\)/);
  assert.match(styles, /@media\(max-width:380px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});

test('ambiguous scheme transcription and unverified mark split are disclosed', () => {
  assert.match(page, /wording is ambiguous/);
  assert.match(page, /does not invent one/);
  assert.doesNotMatch(page, /OFFICIAL SCHEME SPLIT/);
});
