import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const shell = read('src/components/Shell.jsx');
const css = read('src/styles/components.css');

test('appearance panel is portaled outside the sticky header and outside clicks still close it', () => {
  assert.match(shell, /createPortal\(/);
  assert.match(shell, /document\.body/);
  assert.match(shell, /panelRef\.current\?\.contains\(event\.target\)/);
  assert.match(shell, /ref=\{panelRef\}/);
});

test('appearance choices use balanced two-column mode and three-column palette grids', () => {
  assert.match(css, /\.appearance-mode-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.appearance-palette-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s);
});

test('appearance panel has a dedicated padded scroll region and persistent footer', () => {
  assert.match(shell, /className="appearance-panel-content"/);
  assert.match(css, /\.appearance-panel-content\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(css, /\.appearance-panel-content\s*\{[^}]*padding:\s*0\s+12px\s+12px\s+0/s);
  assert.match(css, /\.appearance-panel-footer\s*\{[^}]*flex:\s*0\s+0\s+auto/s);
  assert.match(css, /\.appearance-panel-footer\s*\{[^}]*backdrop-filter:\s*blur/s);
});

test('active appearance choices and keyboard focus have visible accessible states', () => {
  assert.match(css, /\.appearance-mode-card\[aria-pressed='true'\]/);
  assert.match(css, /\.appearance-palette-option\[aria-pressed='true'\]/);
  assert.match(css, /\.appearance-mode-card:focus-visible/);
  assert.match(css, /\.appearance-palette-option:focus-visible/);
  assert.match(shell, /aria-pressed=\{settings\.uiMode === value\}/);
  assert.match(shell, /aria-pressed=\{cyberTheme === item\.value\}/);
});


test('appearance panel reserves viewport height so the theme switch stays visible', () => {
  assert.match(css, /\.appearance-dropdown-panel\s*\{[^}]*height:\s*min\(690px,\s*calc\(100dvh/s);
  assert.match(css, /@media\s*\(max-width:\s*767px\)\s*\{[^}]*\.appearance-dropdown-panel\s*\{[^}]*height:\s*calc\(100dvh/s);
  assert.match(css, /\.appearance-panel-footer\s+\.appearance-scheme-toggle\s*\{[^}]*min-width:\s*max-content/s);
  assert.match(css, /\.appearance-panel-footer\s+\.appearance-scheme-toggle\s*\{[^}]*white-space:\s*nowrap/s);
  assert.match(shell, /<ThemeBtn\s*\/>/);
});


test('Eye Comfort is available as a fifth selectable interface mode', () => {
  assert.match(shell, /value: 'comfort', label: 'Eye Comfort'/);
  assert.match(shell, /description: 'Soft contrast for relaxed reading'/);
  assert.match(shell, /import \{[^}]*Eye[^}]*\} from 'lucide-react'/);
  assert.match(css, /:root\[data-theme='dark'\]\[data-ui-mode='comfort'\]/);
  assert.match(css, /:root\[data-theme='light'\]\[data-ui-mode='comfort'\]/);
  assert.match(css, /:root\[data-ui-mode='comfort'\] \.reading/);
  assert.match(css, /:root\[data-ui-mode='comfort'\] \.card:hover\s*\{[^}]*transform:\s*none/s);
  assert.match(css, /\.appearance-mode-card:last-child:nth-child\(odd\)/);
});
