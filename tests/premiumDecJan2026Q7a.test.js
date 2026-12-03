import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Q7(a) route and both navigation entry points are registered', async () => {
  const app = await read('../src/App.jsx');
  const premium = await read('../src/pages/PremiumDecJan2026.jsx');
  const paper = await read('../src/pages/DecJan2026.jsx');
  assert.match(app, /PremiumDecJan2026Q7a/);
  assert.match(app, /premium-dec-jan-2026-q7a/);
  assert.match(premium, /Q7\(a\) · Biodiversity: definition &amp; importance/);
  assert.match(paper, /Open Premium Q7\(a\) · Biodiversity: Definition &amp; Importance/);
});

test('original wording, Module 4 and 10-mark 2+8 scheme are preserved', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q7a.jsx');
  assert.match(page, /Define Biodiversity \. Explain the importance of biodiversity \./);
  assert.match(page, /Module 4 · Biodiversity/);
  assert.match(page, /02 <small>MARKS<\/small>/);
  assert.match(page, /08 <small>MARKS<\/small>/);
  assert.match(page, /definition \(2 marks\)/);
  assert.match(page, /importance together \(8 marks\)/);
});

test('Part A is organised under the three exact importance headings', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q7a.jsx');
  for (const term of ['Ecological importance','Economic importance','Ethical importance','food chains and food webs','nutrient cycling','pollination and seed dispersal','medicinal compounds','genetic resources','intrinsic value','future generations']) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'Missing scheme/content point: ' + term);
  }
  assert.match(page, /no sub-mark allocation is invented/i);
});

test('Part B is separate and includes levels, value cards, and a three-branch SVG-free concept map', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q7a.jsx');
  assert.match(page, /PART B · SEPARATE PREMIUM NEON STUDY ANSWER/);
  assert.match(page, /Genetic diversity/);
  assert.match(page, /Species diversity/);
  assert.match(page, /Ecosystem diversity/);
  assert.match(page, /One living planet\. Three dimensions of importance/);
  assert.match(page, /Original study schematic/);
  assert.match(page, /QUICK REVISION · E–E–E/);
  assert.match(page, /EXAM-WRITING TIPS/);
});

test('source notes disclose missing Module 4 PDF page evidence instead of inventing page numbers', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q7a.jsx');
  assert.match(page, /Module 4 biodiversity pages/);
  assert.match(page, /no Module 4 PDF page or figure number is claimed/);
  assert.match(page, /Existing CNR-IA-2 answer dataset/);
});

test('Q7(a) styling supports responsive, reduced-motion and print layouts', async () => {
  const css = await read('../src/pages/PremiumDecJan2026Q7a.css');
  assert.match(css, /@media\(max-width:800px\)/);
  assert.match(css, /@media\(max-width:700px\)/);
  assert.match(css, /prefers-reduced-motion:no-preference/);
  assert.match(css, /@media print/);
});
