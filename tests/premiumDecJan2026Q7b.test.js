import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Q7(b) route and both navigation entry points are registered', async () => {
 const app = await read('../src/App.jsx');
 const premium = await read('../src/pages/PremiumDecJan2026.jsx');
 const paper = await read('../src/pages/DecJan2026.jsx');
 const q7a = await read('../src/pages/PremiumDecJan2026Q7a.jsx');
 assert.match(app, /PremiumDecJan2026Q7b/);
 assert.match(app, /premium-dec-jan-2026-q7b/);
 assert.match(premium, /Q7\(b\) · Habitat loss &amp; biodiversity conservation/);
 assert.match(paper, /Open Premium Q7\(b\) · Habitat Loss &amp; Biodiversity Conservation/);
});

test('original question, Module 4 and 2+8 mark split are preserved', async () => {
 const page = await read('../src/pages/PremiumDecJan2026Q7b.jsx');
 assert.match(page, /What is habitat loss\? Discuss the methods of conservation of biodiversity/);
 assert.match(page, /Question 7\(b\)/);
 assert.match(page, /Module 4 · Biodiversity/);
 assert.match(page, /02 <small>MARKS<\/small>/);
 assert.match(page, /08 <small>MARKS<\/small>/);
 assert.match(page, /02 MARKS/);
 assert.match(page, /08 MARKS/);
});

test('Part A covers all evaluation-scheme method groups without invented sub-marks', async () => {
 const page = await read('../src/pages/PremiumDecJan2026Q7b.jsx');
 for (const term of ['protected areas','habitat restoration','sustainable land and water management','Zoological parks','Botanical gardens','Seed banks','Gene banks','cryopreservation','Legislation and policy','Community involvement','Research and monitoring']) {
  assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'Missing scheme item: '+term);
 }
 assert.match(page, /does not assign individual marks to each method/);
});

test('Part B remains separate and explains in-situ and ex-situ conservation', async () => {
 const page = await read('../src/pages/PremiumDecJan2026Q7b.jsx');
 assert.match(page, /PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
 assert.match(page, /PART B · SEPARATE PREMIUM NEON VISUAL STUDY ANSWER/);
 assert.match(page, /PATH A · IN-SITU/);
 assert.match(page, /PATH B · EX-SITU/);
 assert.match(page, /H–I–E–S/);
});

test('original concept diagram covers causes, consequences and conservation responses', async () => {
 const page = await read('../src/pages/PremiumDecJan2026Q7b.jsx');
 for (const term of ['Habitat loss','Habitat conversion','Habitat degradation','Fragmentation','Population decline','IN-SITU','EX-SITU','Enabling support for both paths']) {
  assert.ok(page.includes(term), 'Missing diagram concept: '+term);
 }
 assert.match(page, /Original study schematic/);
});

test('source notes disclose that the supplied PDF extract lacks Module 4 pages', async () => {
 const page = await read('../src/pages/PremiumDecJan2026Q7b.jsx');
 assert.match(page, /Module 1 \(Land\) material, not the Module 4 biodiversity/);
 assert.match(page, /no Module 4 PDF page or figure number/);
 assert.match(page, /src\/data\/decJan2026Additional\.js/);
});

test('Q7(b) CSS supports mobile, reduced-motion and print layouts', async () => {
 const css = await read('../src/pages/PremiumDecJan2026Q7b.css');
 assert.match(css, /@media\(max-width:800px\)/);
 assert.match(css, /@media\(max-width:700px\)/);
 assert.match(css, /prefers-reduced-motion:no-preference/);
 assert.match(css, /@media print/);
});
