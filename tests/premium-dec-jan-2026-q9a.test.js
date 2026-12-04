import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q9a.jsx');
const app = read('../src/App.jsx');
const index = read('../src/pages/PremiumDecJan2026.jsx');
const styles = read('../src/pages/PremiumDecJan2026Q9a.css');
test('Q9(a) has an independent lazy route and solved-series navigation entry', () => {
 assert.match(app,/lazy\(\(\) => import\('\.\/pages\/PremiumDecJan2026Q9a'\)\)/);
 assert.match(app,/premium-dec-jan-2026-q9a/);
 assert.match(index,/premium-dec-jan-2026-q9a/);
});
test('Q9(a) preserves the original question and all official scheme points', () => {
 assert.ok(page.includes('Define Global Warming. Explain the causes and effects of lobal warming.10m'));
 for(const x of ['Deforestation','Vehicle use','CFCs','Industrial development','Agriculture','Overpopulation','Volcanoes','Water vapour','Wildfires','Raise in temperature','Threats to ecosystem','Climate change','High mortality rates','Spread of diseases','loss of natural habitat']) assert.ok(page.includes(x),x);
 assert.match(page,/02[\s\S]*DEFINITION/); assert.match(page,/04[\s\S]*CAUSES/); assert.match(page,/04[\s\S]*EFFECTS/);
});
test('official answer and neon answer remain separate and diagrams are labelled', () => {
 assert.match(page,/PART 01 · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
 assert.match(page,/PART 02 · PREMIUM NEON VISUAL STUDY ANSWER/);
 assert.match(page,/ORIGINAL STUDY SCHEMATIC/);
 assert.match(page,/PDF page numbers and official figure numbers are not stated/);
 assert.match(styles,/@media\(max-width:680px\)/);
 assert.match(styles,/prefers-reduced-motion/);
});
