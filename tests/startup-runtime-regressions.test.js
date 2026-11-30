import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('real CNR module and paper catalogue data are passed into the introduction stage', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /function ActiveIntroduction\(\{ progress, showcaseData \}\)/);
  assert.match(source, /<ActiveIntroduction key=\{getStageIndex\(progress\)\} progress=\{progress\} showcaseData=\{showcaseData\} \/>/);
  assert.match(source, /modules: data\.STARTUP_SHOWCASE_MODULES/);
  assert.match(source, /papers: resources\.DRIVE_RESOURCES\.filter/);
  assert.match(source, /ModuleCards/);
  assert.match(source, /PaperCards/);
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
