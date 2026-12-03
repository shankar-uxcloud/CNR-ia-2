import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Premium Dec/Jan 2026 Q6(b) route and navigation are registered', () => {
  const app = read('src/App.jsx');
  const hub = read('src/pages/PremiumDecJan2026.jsx');
  const paper = read('src/pages/DecJan2026.jsx');
  assert.match(app, /PremiumDecJan2026Q6b/);
  assert.match(app, /premium-dec-jan-2026-q6b/);
  assert.match(hub, /premium-dec-jan-2026-q6b/);
  assert.match(paper, /premium-dec-jan-2026-q6b/);
});

test('Q6(b) preserves the exact question and separates the 6-mark and 4-mark scheme', () => {
  const page = read('src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /Explain brief about National Ambient Air quality Standards\./);
  assert.match(page, /06 MARKS/);
  assert.match(page, /04 MARKS/);
  assert.match(page, /PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER/);
  assert.match(page, /PART B · SEPARATE PREMIUM NEON VISUAL STUDY ANSWER/);
});

test('Q6(b) includes all twelve notified pollutant limits and averaging periods', () => {
  const page = read('src/pages/PremiumDecJan2026Q6b.jsx');
  for (const pollutant of ['SO₂','NO₂','PM₁₀','PM₂.₅','O₃','Pb','CO','NH₃','C₆H₆','BaP','As','Ni']) {
    assert.ok(page.includes(pollutant), 'Missing pollutant: ' + pollutant);
  }
  for (const value of ['50 / 80','20 / 80','40 / 80','30 / 80','60 / 100','40 / 60','100 / 180','0.50 / 1.0','2 / 4','100 / 400']) {
    assert.ok(page.includes(value), 'Missing notified limit pair: ' + value);
  }
  assert.match(page, /Annual \/ 24 hours/);
  assert.match(page, /8 hours \/ 1 hour/);
  assert.match(page, /98%/);
  assert.match(page, /104 measurements/);
});

test('Q6(b) discloses source limitations and labels the concept map as an original study schematic', () => {
  const page = read('src/pages/PremiumDecJan2026Q6b.jsx');
  assert.match(page, /pasted source excerpt available with this task ends in Module 1/);
  assert.match(page, /Original study schematic prepared for revision/);
  assert.match(page, /not an official CPCB diagram/);
  assert.match(page, /not official CPCB or VTU figures/);
});
