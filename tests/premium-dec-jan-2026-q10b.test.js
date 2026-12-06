import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../src/pages/PremiumDecJan2026Q10b.jsx');
const styles = read('../src/pages/PremiumDecJan2026Q10b.css');
const app = read('../src/App.jsx');
const index = read('../src/pages/PremiumDecJan2026.jsx');

test('Q10(b) has a dedicated route and solved-answer navigation entry', () => {
  assert.match(app, /lazy\(\(\) => import\('\.\/pages\/PremiumDecJan2026Q10b'\)\)/);
  assert.match(app, /premium-dec-jan-2026-q10b/);
  assert.match(index, /premium-dec-jan-2026-q10b/);
  assert.match(page, /id="q10b-question"/);
});

test('Q10(b) preserves the exact question, numbering and 10-mark total', () => {
  assert.ok(page.includes('What are the global efforts in conservation of biodiversity? 10m'));
  assert.match(page, /Question 10\(b\)/);
  assert.match(page, /MODULE 05 · BIODIVERSITY/);
  assert.match(page, /Module 5 — Biodiversity/);
  assert.match(page, /10 MARKS/);
  assert.match(page, /listing these global efforts with years/);
});

test('all eight user-specified international instruments and years are included', () => {
  for (const text of [
    'Convention on Biological Diversity (CBD)','1993',
    'Convention on the Conservation of Migratory Species of Wild Animals (CMS)','1979',
    'Convention on International Trade in Endangered Species of Wild Fauna and Flora (CITES)','1975',
    'International Treaty on Plant Genetic Resources for Food and Agriculture (ITPGRFA)','2004',
    'Ramsar Convention on Wetlands','1971','World Heritage Convention','1972',
    'International Plant Protection Convention (IPPC)','1952',
    'International Whaling Commission (IWC)','1946'
  ]) assert.ok(page.includes(text), `Missing: ${text}`);
});

test('the answer distinguishes adoption/signing years from entry-into-force years', () => {
  assert.match(page, /CBD was adopted in 1992 and entered into force in 1993/);
  assert.match(page, /CITES was adopted in 1973 and entered into force in 1975/);
  assert.match(page, /IPPC/);
  assert.match(page, /entered into force in 1952/);
  assert.match(page, /Convention signed in 1946; entered into force in 1948/);
});

test('all instruments include concise conservation purposes and visual study sections', () => {
  assert.equal((page.match(/detail:/g) || []).length, 8);
  assert.match(page, /PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /ORIGINAL STUDY DIAGRAM/);
  assert.match(page, /Global biodiversity milestones/);
  assert.match(page, /What do these global efforts conserve/);
  assert.match(page, /QUICK REVISION \/ MEMORY CUES/);
  assert.match(page, /EXAM-WRITING TIPS/);
});

test('official source links and source limitations are disclosed', () => {
  for (const domain of ['cbd.int','cms.int','cites.org','fao.org/plant-treaty','ramsar.org','whc.unesco.org','ippc.int','iwc.int']) {
    assert.ok(page.includes(domain), `Missing source: ${domain}`);
  }
  assert.match(page, /Module 5 notes were not attached/);
});

test('styles include responsive grids and reduced-motion support', () => {
  assert.match(styles, /@media\(max-width:850px\)/);
  assert.match(styles, /@media\(max-width:620px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});
