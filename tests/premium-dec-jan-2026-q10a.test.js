import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q10a.jsx');
const styles = read('../src/pages/PremiumDecJan2026Q10a.css');
const app = read('../src/App.jsx');
// Keep the official 4 + 6 split explicit; the source scheme gives no finer point allocation.
const index = read('../src/pages/PremiumDecJan2026.jsx');

test('Q10(a) has an independent route and appears in the premium solved navigation', () => {
  assert.match(app, /lazy\(\(\) => import\('\.\/pages\/PremiumDecJan2026Q10a'\)\)/);
  assert.match(app, /premium-dec-jan-2026-q10a/);
  assert.match(index, /premium-dec-jan-2026-q10a/);
  assert.match(page, /id="q10a-question"/);
});

test('Q10(a) preserves the supplied wording and exact 4 + 6 + 10 mark split', () => {
  assert.ok(page.includes('Explain the importance of ElA in implementing projects like thermal power plant. 10m'));
  assert.match(page, /EXPLAIN ENVIRONMENTAL IMPACT ASSESSMENT/);
  assert.match(page, /4 MARKS/);
  assert.match(page, /IMPORTANCE AND NEED OF EIA/);
  assert.match(page, /6 MARKS/);
  assert.match(page, /10m/);
  assert.match(page, /No further sub-mark distribution/);
});

test('EIA explanation distinguishes assessment from clearance and explains its stages', () => {
  assert.match(page, /EIA and EC are related, but they are not the same/);
  assert.match(page, /Screening/);
  assert.match(page, /Scoping/);
  assert.match(page, /Public consultation/);
  assert.match(page, /Appraisal/);
  assert.match(page, /Category B projects/);
});

test('thermal power importance covers the principal impact pathways', () => {
  assert.match(page, /air quality and public health/);
  assert.match(page, /water use and water pollution/);
  assert.match(page, /fly-ash and solid-waste management/);
  assert.match(page, /land, soil and biodiversity/);
  assert.match(page, /local communities/);
  assert.match(page, /Environmental Management Plan/);
  assert.match(page, /monitoring/);
});

test('visual study sections, original SVGs, revision and verified source links are present', () => {
  assert.match(page, /PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /<svg viewBox="0 0 1040 250"/);
  assert.match(page, /ORIGINAL STUDY DIAGRAM/);
  assert.match(page, /QUICK REVISION \/ MEMORY CUES/);
  assert.match(page, /EXAM-WRITING TIPS/);
  assert.match(page, /environmentclearance\.nic\.in/);
  assert.match(page, /moef\.gov\.in/);
  assert.match(page, /Module 5 notes were not attached/);
});

test('styles support responsive layouts, horizontal diagrams and reduced motion', () => {
  assert.match(styles, /@media\(max-width:850px\)/);
  assert.match(styles, /@media\(max-width:620px\)/);
  assert.match(styles, /\.q10a-process-scroll/);
  assert.match(styles, /prefers-reduced-motion/);
});
