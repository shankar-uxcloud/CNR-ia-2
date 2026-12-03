import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q5b.jsx');
const css = read('../src/pages/PremiumDecJan2026Q5b.css');
const app = read('../src/App.jsx');
const paper = read('../src/pages/DecJan2026.jsx');
const index = read('../src/pages/PremiumDecJan2026.jsx');
const additional = read('../src/data/decJan2026Additional.js');
const scheme = read('../src/data/decJan2026Evaluation.js');

test('Q5(b) has a dedicated route and is discoverable from both existing entry points', () => {
  assert.match(app, /premium-dec-jan-2026-q5b/);
  assert.match(paper, /Open Premium Q5\(b\) · Human Health Effects/);
  assert.match(index, /Q5\(b\) · Human-health effects/);
});

test('original question, module and 10-mark allocation are preserved', () => {
  assert.match(additional, /id:'5b',module:3,question:'Explain the effects of air pollution on human health\.'/);
  assert.match(page, /Explain the effects of air pollution on human health\./);
  assert.match(page, /10 marks/);
  assert.match(scheme, /'5b': \{ marks: '10'/);
});

test('Part A follows every Q5(b) scheme category without inventing a sub-mark split', () => {
  for (const phrase of ['respiratory system', 'Asthma:', 'Bronchitis:', 'Lung infections:', 'Reduced lung functioning:', 'Cardiovascular effects', 'Neurological effects', 'Other health effects', 'Eye irritation:', 'Nose and throat irritation:', 'Skin allergies:', 'Long-term consequences', 'Cancer:', 'Reduced life expectancy:', 'Increased hospital admissions:']) {
    assert.ok(page.toLowerCase().includes(phrase.toLowerCase()), phrase);
  }
  assert.match(page, /does not state a verified sub-mark split/);
});

test('Part A and Part B are distinct and the visual study answer contains a complete labelled concept map', () => {
  assert.match(page, /PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
  assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /VISUAL STUDY FIGURE 1 · ORIGINAL CONCEPT MAP/);
  assert.match(page, /RESPIRATORY/);
  assert.match(page, /CARDIOVASCULAR/);
  assert.match(page, /NEUROLOGICAL/);
  assert.match(page, /OTHER EFFECTS/);
  assert.match(page, /LONG-TERM CONSEQUENCES/);
  assert.match(page, /not an official VTU figure/);
});

test('revision cue, exam-writing guidance and source limitations are present', () => {
  assert.match(page, /R – C – N – O – L/);
  assert.match(page, /VTU EXAM-WRITING TIPS/);
  assert.match(page, /PDF viewer pages 25–26/);
  assert.match(page, /no printed page or figure number is inferred/);
});

test('responsive, accessible and reduced-motion styling is included', () => {
  assert.match(page, /aria-label="Premium question navigation"/);
  assert.match(page, /aria-labelledby="p5b-svg-title p5b-svg-desc"/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(css, /@media print/);
});
