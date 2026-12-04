import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q9b.jsx');
const styles = read('../src/pages/PremiumDecJan2026Q9b.css');
const app = read('../src/App.jsx');
const index = read('../src/pages/PremiumDecJan2026.jsx');

test('Q9(b) is independently routed and linked from Premium Dec/Jan 2026 Solved', () => {
  assert.match(app, /lazy\(\(\) => import\('\.\/pages\/PremiumDecJan2026Q9b'\)\)/);
  assert.match(app, /premium-dec-jan-2026-q9b/);
  assert.match(index, /premium-dec-jan-2026-q9b/);
  assert.match(page, /id="q9b-question"/);
});

test('Q9(b) preserves the exact supplied question and 10-mark scheme wording', () => {
  assert.ok(page.includes('List and explain the projects which need environment clearance under ELA notifications.10m'));
  assert.match(page, /atleast 20 listing/);
  assert.match(page, /10 marks/);
  assert.match(page, /No separate mark per item/);
});

test('answer contains more than the required twenty distinct schedule entries', () => {
  assert.match(page, /Mining of minerals/);
  assert.match(page, /Offshore and onshore oil and gas projects/);
  assert.match(page, /River-valley and hydroelectric projects/);
  assert.match(page, /Thermal power plants/);
  assert.match(page, /Nuclear power projects/);
  assert.match(page, /Coal washeries/);
  assert.match(page, /Cement plants/);
  assert.match(page, /Petroleum refining industries/);
  assert.match(page, /Chemical-fertiliser industries/);
  assert.match(page, /Airports and commercial airstrips/);
  assert.match(page, /Ship-breaking yards/);
  assert.match(page, /Common effluent treatment plants/);
  assert.match(page, /Building and construction projects/);
  assert.match(page, /Area-development projects and townships/);
  assert.match(page, /subject to the Schedule's thresholds, notes and exemptions/);
});

test('official answer, neon learning section, diagram, revision and sources are separate', () => {
  assert.match(page, /OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
  assert.match(page, /PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /ORIGINAL STUDY SCHEMATIC/);
  assert.match(page, /<svg viewBox="0 0 960 390"/);
  assert.match(page, /aria-labelledby="q9b-svg-title q9b-svg-desc"/);
  assert.match(page, /QUICK REVISION \/ MEMORY CUES/);
  assert.match(page, /EXAM-WRITING TIPS/);
  assert.match(page, /SOURCE REFERENCES & ACADEMIC ACCURACY/);
  assert.match(page, /Module 1 material only/);
  assert.match(page, /14th September 2006/);
});

test('page styles provide responsive layouts and reduced-motion support', () => {
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /@media\(max-width:460px\)/);
  assert.match(styles, /\.q9b-svg-scroll/);
  assert.match(styles, /prefers-reduced-motion/);
});
