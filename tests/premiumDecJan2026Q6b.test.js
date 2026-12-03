import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('Q6(b) route and navigation are registered without replacing existing Q6(a)', async () => {
  const app = await read('../src/App.jsx');
  const premium = await read('../src/pages/PremiumDecJan2026.jsx');
  const paper = await read('../src/pages/DecJan2026.jsx');
  assert.match(app, /PremiumDecJan2026Q6b/);
  assert.match(app, /premium-dec-jan-2026-q6b/);
  assert.match(app, /premium-dec-jan-2026-q6a/);
  assert.match(premium, /Q6\(b\) · National Ambient Air Quality Standards/);
  assert.match(paper, /Open Premium Q6\(b\) · National Ambient Air Quality Standards/);
});

test('Q6(b) preserves the exact question, module, marks and supplied 6+4 scheme', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /Explain brief about National Ambient Air quality Standards\./);
  assert.match(page, /Module 3 · Air/);
  assert.match(page, /06 <small>MARKS<\/small>/);
  assert.match(page, /04 <small>MARKS<\/small>/);
  assert.match(page, /06 MARKS[\s\S]*?setting NAAQS, its role and revision[\s\S]*?04 MARKS[\s\S]*?acceptable concentration limits/);
  assert.match(page, /does not claim an unpublished VTU marking breakdown/);
});

test('official answer explains CPCB role, standard setting, purpose and revision history', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  for (const term of ['Setting of NAAQS, role and revision', 'Section 16(2)(h)', 'Air (Prevention and Control of Pollution) Act, 1981', 'IIT Kanpur', '18 November 2009', '11 April 1994', '14 October 1998', 'ambient-air monitoring', 'pollution-control measures']) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'Missing required content: ' + term);
  }
});

test('full 12-pollutant table includes notified values, units and averaging periods', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  for (const term of ['SO₂', 'NO₂', 'PM₁₀', 'PM₂.₅', 'O₃', 'Pb', 'CO', 'NH₃', 'C₆H₆', 'BaP', 'As', 'Ni', '50 / 80', '20 / 80', '40 / 80', '30 / 80', '60 / 100', '40 / 60', '100 / 180', '0.50 / 1.0', '2 / 4', '100 / 400', 'µg/m³', 'mg/m³', 'ng/m³']) {
    assert.ok(page.includes(term), 'Missing standards-table content: ' + term);
  }
  assert.match(page, /Annual \/ 24 hours/);
  assert.match(page, /8 hours \/ 1 hour/);
  assert.match(page, /104 measurements/);
  assert.match(page, /98% of the time/);
  assert.match(page, /not on two consecutive days of monitoring/);
});

test('Part B remains separate and includes visual learning tools and revision cues', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /PART B · SEPARATE PREMIUM NEON VISUAL STUDY ANSWER/);
  assert.match(page, /How the framework is developed and used/);
  assert.match(page, /From standard-setting to cleaner ambient air/);
  assert.match(page, /QUICK REVISION · MEMORY CUES/);
  assert.match(page, /VTU EXAM-WRITING TIPS/);
  assert.match(page, /Original study schematic prepared for revision/);
});

test('source notes distinguish supplied VTU scheme, unavailable Module 3 notes and official references', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /supplied VTU Scheme of Evaluation/);
  assert.match(page, /does not include the Module 3 NAAQS pages/);
  assert.match(page, /cpcb\.nic\.in/);
  assert.match(page, /pib\.gov\.in/);
  assert.doesNotMatch(page, /PDF viewer page 25/);
  assert.doesNotMatch(page, /Annexure 2/);
});

test('page CSS supports responsive mobile layouts and reduced-motion preferences', async () => {
  const styles = await read('../src/pages/PremiumDecJan2026Q6b.css');
  assert.match(styles, /@media\(max-width:700px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:no-preference\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
});
