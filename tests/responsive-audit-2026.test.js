import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const globalCss = read('src/styles/global.css');
const responsiveCss = read('src/styles/responsive.css');
const responsiveV2 = read('src/styles/responsive-v2.css');
const resourceVaultCss = read('src/pages/ResourceVault.css');
const app = read('src/App.jsx');
const shell = read('src/components/Shell.jsx');
const diagram = read('src/components/DiagramFrame.jsx');

test('shared page styles do not hide horizontal overflow at the document or route level', () => {
  assert.doesNotMatch(globalCss, /overflow-x:\\s*(?:hidden|clip)/);
  assert.doesNotMatch(responsiveCss, /overflow-x:\\s*(?:hidden|clip)/);
  assert.doesNotMatch(resourceVaultCss, /overflow-x:\\s*(?:hidden|clip)/);
  assert.match(responsiveCss, /\\.page-enter[\\s\\S]*?min-width:\\s*0/);
  assert.match(responsiveV2, /\\.page-enter[\\s\\S]*?min-width:\\s*0/);
});

test('route shell preserves responsive desktop offsets and mobile drawer semantics', () => {
  assert.match(shell, /lg:ml-\\[17rem\\]/);
  assert.match(shell, /lg:ml-\\[4\\.75rem\\]/);
  assert.match(shell, /mobile-navigation-dialog/);
  assert.match(shell, /aria-modal="true"/);
  assert.match(shell, /event\\.key !== 'Tab'/);
  assert.match(shell, /document\\.body\\.style\\.overflow = 'hidden'/);
});

test('academic diagram viewer keeps accessible labels and an independently scrollable zoom surface', () => {
  assert.match(diagram, /<title id=\{titleId\}>/);
  assert.match(diagram, /<desc id=\{descriptionId\}>/);
  assert.match(diagram, /role="dialog"/);
  assert.match(diagram, /overflow-auto p-3 sm:p-6/);
});

test('key academic and learning routes remain registered after layout-only changes', () => {
  for (const route of [
    '/dashboard', '/module/', '/five-mark-answers', '/dec-jan-2026',
    '/question-papers/june-july-2026', '/model-paper-21cv654',
    '/premium-dec-jan-2026-q8a', '/premium-dec-jan-2026-q8b',
    '/knowledge-universe', '/resources', '/internals/ia-1', '/internals/ia-2',
  ]) assert.ok(app.includes(route), 'route marker missing: ' + route);
});

test('shared responsive breakpoints cover narrow phones through wide desktop layouts', () => {
  for (const marker of [
    'max-width: 374px', 'min-width: 375px', 'max-width: 430px',
    'min-width: 431px', 'max-width: 767px', 'min-width: 768px',
    'min-width: 1024px', 'min-width: 1440px', 'min-width: 320px',
  ]) assert.ok(responsiveV2.includes(marker), 'breakpoint missing: ' + marker);
});
