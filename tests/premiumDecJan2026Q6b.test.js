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
  assert.match(page, /6 marks and does not specify a further sub-mark split/);
});

test('official answer explains standard setting, role, revision and 1994 to 2009 update', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  for (const term of ['SETtING THE STANDARDS', 'ROLE OF NAAQS', 'REVISION OF STANDARDS', '18 November 2009', '1994', 'health protection', 'monitoring programmes']) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), 'Missing required content: ' + term);
  }
});

test('full 12-pollutant table includes limits, units and averaging periods', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  for (const term of ['SO₂', 'NO₂', 'PM₁₀', 'PM₂.₅', 'O₃', 'Pb', 'CO', 'NH₃', 'C₆H₆', 'BaP', 'As', 'Ni', 'Annual 50', '24 h 80', '8 h 100', '1 h 180', 'Annual 20', 'Annual 30', 'µg/m³', 'mg/m³', 'ng/m³']) {
    assert.ok(page.includes(term), 'Missing standards-table content: ' + term);
  }
  assert.match(page, /104 measurements/);
  assert.match(page, /98% of the time/);
  assert.match(page, /not on two consecutive monitoring days/);
});

test('Part B remains separate and includes meaningful study diagrams and revision cues', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /PART B · SEPARATE PREMIUM NEON STUDY ANSWER/);
  assert.match(page, /How ambient-air standards are established and used/);
  assert.match(page, /How monitoring results are assessed/);
  assert.match(page, /MEMORY CUE · 12 POLLUTANTS/);
  assert.match(page, /EXAM-WRITING TIPS/i);
  assert.match(page, /original study schematic/i);
});

test('source notes identify BCV755B page 25 and official CPCB / MoEFCC references', async () => {
  const page = await read('../src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /PDF viewer page 25/);
  assert.match(page, /cpcb\.nic\.in/);
  assert.match(page, /moef\.gov\.in/);
  assert.match(page, /Annexure 2/);
});

test('page CSS supports mobile layouts, reduced motion and print', async () => {
  const styles = await read('../src/pages/PremiumDecJan2026Q6b.css');
  assert.match(styles, /@media\(max-width:760px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:no-preference\)/);
  assert.match(styles, /@media print/);
});
