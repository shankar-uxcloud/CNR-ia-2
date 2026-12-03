import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Q6(a) ozone depletion route and lazy page are registered', async () => {
  const app = await read('../src/App.jsx');
  assert.match(app, /PremiumDecJan2026Q6a/);
  assert.match(app, /premium-dec-jan-2026-q6a/);
});

test('Q6(a) preserves the supplied original wording, module and 10-mark split', async () => {
  const pageContent = await read('../src/pages/PremiumDecJan2026Q6a.jsx');
  assert.match(pageContent, /What is Ozone Depletion'\\? Write its impact on human and nature\\./);
  assert.match(pageContent, /Module 3 · Air/);
  assert.match(pageContent, /04 <small>MARKS<\/small>/);
  assert.match(pageContent, /06 <small>MARKS<\/small>/);
  assert.match(pageContent, /No further sub-mark split is stated/);
});

test('Part A covers the definition, ozone-depleting pollutants and four scheme impact groups', async () => {
  const pageContent = await read('../src/pages/PremiumDecJan2026Q6a.jsx');
  for (const term of ['CFCs', 'halons', 'chlorine', 'bromine', 'Human health', 'animals', 'environment', 'marine life', 'phytoplankton', 'cataracts']) {
    assert.ok(pageContent.toLowerCase().includes(term.toLowerCase()), 'Missing required content: ' + term);
  }
  assert.match(pageContent, /Cl• \+ O₃ → ClO• \+ O₂/);
  assert.match(pageContent, /ClO• \+ O → Cl• \+ O₂/);
});

test('Part B remains separate and contains meaningful process and impact diagrams', async () => {
  const pageContent = await read('../src/pages/PremiumDecJan2026Q6a.jsx');
  assert.match(pageContent, /PART B · SEPARATE PREMIUM NEON STUDY ANSWER/);
  assert.match(pageContent, /How ozone depletion happens/);
  assert.match(pageContent, /One atmospheric change\. Four impact pathways/);
  assert.match(pageContent, /original study schematic/i);
});

test('revision, exam guidance and verified source references are present', async () => {
  const pageContent = await read('../src/pages/PremiumDecJan2026Q6a.jsx');
  assert.match(pageContent, /C – H – U – O/);
  assert.match(pageContent, /H – A – E – M/);
  assert.match(pageContent, /Exam-writing tips/);
  assert.match(pageContent, /PDF viewer pages 30–31/);
  assert.match(pageContent, /PDF viewer page 1/);
});

test('page CSS includes mobile, reduced-motion and print support', async () => {
  const styles = await read('../src/pages/PremiumDecJan2026Q6a.css');
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:no-preference\)/);
  assert.match(styles, /@media print/);
});
