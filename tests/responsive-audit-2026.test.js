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
  for (const css of [globalCss, responsiveCss, resourceVaultCss]) {
    assert.equal(css.includes('overflow-x: clip') || css.includes('overflow-x: hidden'), false);
  }
  assert.ok(responsiveCss.includes('.page-enter'));
  assert.ok(responsiveCss.includes('min-width: 0'));
  assert.ok(responsiveV2.includes('.page-enter'));
  assert.ok(responsiveV2.includes('min-width: 0'));
});

test('route shell preserves responsive desktop offsets and mobile drawer semantics', () => {
  for (const marker of [
    'lg:ml-[17rem]', 'lg:ml-[4.75rem]', 'mobile-navigation-dialog',
    'aria-modal="true"', "event.key !== 'Tab'", "document.body.style.overflow = 'hidden'",
  ]) assert.ok(shell.includes(marker), 'missing shell behavior: ' + marker);
});

test('academic diagram viewer keeps accessible labels and an independently scrollable zoom surface', () => {
  for (const marker of [
    '<title id={titleId}>', '<desc id={descriptionId}>', 'role="dialog"',
    'overflow-auto p-3 sm:p-6',
  ]) assert.ok(diagram.includes(marker), 'missing diagram behavior: ' + marker);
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
