import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (path) => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q4b.jsx');
const app = read('../src/App.jsx');
const paper = read('../src/pages/DecJan2026.jsx');
const index = read('../src/pages/PremiumDecJan2026.jsx');
const scheme = read('../src/data/decJanVisualScheme.js');
test('Q4(b) route is registered and linked from paper and premium index', () => {
 assert.match(app, /premium-dec-jan-2026-q4b/);
 assert.match(paper, /Open Premium Q4\(b\) · Seawater Ingress/);
 assert.match(index, /Q4\(b\) · Seawater ingress/);
});
test('Q4(b) preserves exact question and 4+6 mark allocation', () => {
 assert.match(page, /Write a note on sea water Ingress and list the methods used to reduce sea water ingress\./);
 assert.match(page, /04 MARKS/);
 assert.match(page, /06 MARKS/);
 assert.match(page, /Seawater ingress — 4 marks/);
 assert.match(page, /METHODS TO REDUCE SEAWATER INGRESS · 6 MARKS/);
});
test('definition and cause follow supplied scheme', () => {
 assert.match(page, /movement of saline seawater into freshwater aquifers/);
 assert.match(page, /excessive groundwater utilisation/);
 assert.match(page, /freshwater level and pressure/);
});
test('all supplied methods are represented', () => {
 for (const phrase of ['Sea walls and coastal barriers','Floodgates and sluice gates','Elevating land','Dikes and levees','Water injection into bore wells','Aquifer recharge','Reduce groundwater pumping','Natural and eco-based solutions','Zoning regulation','Regular inspection and repair','Early warning systems']) assert.ok(page.includes(phrase), phrase);
});
test('Part A and Part B plus original study diagram are present', () => {
 assert.match(page, /PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER/);
 assert.match(page, /PART B · PREMIUM NEON VISUAL STUDY ANSWER/);
 assert.match(page, /STUDY FIGURE 1 · CONCEPTUAL CROSS-SECTION/);
});
test('scheme data records the Q4(b) content', () => {
 assert.match(scheme, /'q4-b'/);
 assert.match(scheme, /Early warning systems/);
});
test('responsive and reduced-motion styles are included', () => {
 const css = read('../src/pages/PremiumDecJan2026Q4b.css');
 assert.match(css, /@media\(max-width:680px\)/);
 assert.match(css, /@media\(prefers-reduced-motion/);
});
