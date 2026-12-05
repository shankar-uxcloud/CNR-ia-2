import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const responsive = read('src/styles/responsive-v3.css');
const main = read('src/main.jsx');
const html = read('index.html');
const shell = read('src/components/Shell.jsx');
const sw = read('src/pwa/sw.js');
const app = read('src/App.jsx');

test('the responsive finishing layer is loaded after the existing responsive foundations', () => {
  assert.match(main, /responsive\.css/);
  assert.match(main, /responsive-v2\.css/);
  assert.match(main, /responsive-v3\.css/);
  assert.ok(main.indexOf('responsive-v3.css') > main.indexOf('responsive-v2.css'));
});

test('320px minimum viewport, intrinsic sizing and long-content wrapping are protected', () => {
  assert.match(responsive, /min-inline-size:\s*320px/);
  assert.match(responsive, /min-inline-size:\s*0/);
  assert.match(responsive, /overflow-wrap:\s*anywhere/);
  assert.match(responsive, /max-inline-size:\s*100%/);
  assert.doesNotMatch(responsive, /html\s*\{[^}]*overflow-x:\s*hidden/s);
  assert.doesNotMatch(responsive, /body\s*\{[^}]*overflow-x:\s*hidden/s);
});

test('phone, tablet, landscape and safe-area layouts have explicit responsive rules', () => {
  assert.match(responsive, /max-width:\s*767px/);
  assert.match(responsive, /max-width:\s*374px/);
  assert.match(responsive, /min-width:\s*768px\)\s*and\s*\(max-width:\s*1023px/);
  assert.match(responsive, /orientation:\s*landscape/);
  assert.match(responsive, /env\(safe-area-inset-top/);
  assert.match(responsive, /env\(safe-area-inset-bottom/);
  assert.match(html, /viewport-fit=cover/);
});

test('tables, diagrams, code and horizontal navigators scroll within their own containers', () => {
  assert.match(responsive, /\.reading table/);
  assert.match(responsive, /\.diagram-frame/);
  assert.match(responsive, /\.table-scroll/);
  assert.match(responsive, /\.horizontal-question-track/);
  assert.match(responsive, /overscroll-behavior-inline:\s*contain/);
});

test('touch targets, accessible overlays and keyboard-visible focus remain supported', () => {
  assert.match(responsive, /min-block-size:\s*44px/);
  assert.match(responsive, /\[role="dialog"\]/);
  assert.match(responsive, /forced-colors:\s*active/);
  assert.match(responsive, /prefers-reduced-motion:\s*reduce/);
  assert.match(shell, /aria-modal="true"/);
  assert.match(shell, /event\.key !== 'Tab'/);
  assert.match(shell, /aria-label="Close navigation menu"/);
});

test('IA, June/July papers, welcome hub and reading navigation have mobile-specific layouts', () => {
  assert.match(responsive, /\.ia2-filter-panel/);
  assert.match(responsive, /\.ia2-question-pair/);
  assert.match(responsive, /\.jj-paper-choices/);
  assert.match(responsive, /\.study-hub-card-grid/);
  assert.match(responsive, /\.uar-toc/);
});

test('existing routes and offline service-worker behavior are retained', () => {
  for (const route of ['/internals/ia-2', '/internals/ia-1', '/dec-jan-2026', '/question-papers/june-july-2026', '/model-paper-21cv654', '/knowledge-universe']) {
    assert.ok(app.includes(route), 'missing route ' + route);
  }
  assert.match(sw, /self\.addEventListener\('install'/);
  assert.match(sw, /self\.addEventListener\('fetch'/);
  assert.match(sw, /cache\.match\(request\)/);
});

test('appearance picker uses a viewport-safe mobile panel and balanced choice grids', () => {
  assert.match(responsive, /\.appearance-dropdown-panel\s*\{[^}]*inline-size:\s*min\(25rem,\s*calc\(100vw\s*-\s*1rem\)\)/s);
  assert.match(responsive, /\.appearance-mode-grid,[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(responsive, /\.appearance-palette-grid/);
  assert.match(responsive, /position:\s*fixed/);
  assert.match(responsive, /inset-inline-end:\s*max\(\.5rem,\s*var\(--cnr-safe-right\)\)/);
  assert.match(responsive, /max-block-size:\s*calc\(100dvh\s*-\s*var\(--mobile-header-height/);
});


test('appearance dialog is portalled outside transformed header ancestors', () => {
  assert.match(shell, /import \{ createPortal \} from 'react-dom'/);
  assert.match(shell, /panelRef = useRef\(null\)/);
  assert.match(shell, /panelRef\.current\?\.contains\(event\.target\)/);
  assert.match(shell, /document\.body/);
  assert.match(responsive, /\.appearance-dropdown-panel\s*\{[^}]*position:\s*fixed/s);
  assert.match(responsive, /inset-inline-end:\s*max\(1rem,\s*var\(--cnr-safe-right\)\)/);
});
