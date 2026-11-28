import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('curriculum showcase data is passed from startup state into the structural stage', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /function StructuralFramework\(\{ progress, reducedMotion, showcaseData \}\)/);
  assert.match(source, /<StructuralFramework progress=\{progress\} reducedMotion=\{reducedMotion\} showcaseData=\{showcaseData\} \/>/);
  assert.match(source, /\{showcaseData \? <ModuleShowcase/);
});

test('PWA precache skips missing deployment assets instead of rejecting worker installation', () => {
  const worker = read('src/pwa/sw.js');
  assert.match(worker, /Promise\.allSettled\(urls\.map\(async \(url\)/);
  assert.match(worker, /if \(!response\.ok[\s\S]*?return/);
  assert.match(worker, /await self\.skipWaiting\(\)/);
  assert.doesNotMatch(worker, /cache\.addAll\(/);
});

test('the document does not preload a hero image that is not used during initial startup', () => {
  const html = read('index.html');
  assert.doesNotMatch(html, /rel="preload"\s+as="image"/);
});
