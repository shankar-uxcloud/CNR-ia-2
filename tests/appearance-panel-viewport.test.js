import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../src/styles/premium-dark-mode.css', import.meta.url), 'utf8');
const shell = fs.readFileSync(new URL('../src/components/Shell.jsx', import.meta.url), 'utf8');

test('appearance panel is viewport anchored and its footer is outside the scrolling content', () => {
  assert.match(css, /\.appearance-dropdown-panel\s*\{[^}]*position:\s*fixed/s);
  assert.match(css, /\.appearance-dropdown-panel\s*\{[^}]*overflow:\s*hidden/s);
  assert.match(css, /\.appearance-panel-content\s*\{[^}]*overflow-y:\s*auto/s);
  assert.match(css, /\.appearance-panel-footer\s*\{[^}]*flex:\s*0\s+0\s+auto/s);
  assert.match(shell, /<div className="appearance-panel-content">[\s\S]*?<\/div>\s*<div className="appearance-panel-footer">/);
});

test('appearance choices remain balanced and readable in the narrow panel', () => {
  assert.match(css, /\.appearance-mode-grid\s*\{[^}]*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.appearance-scheme-grid\s*\{[^}]*repeat\(3,\s*minmax\(0,\s*1fr\)\)/s);
  assert.match(css, /\.appearance-scheme-card\s*\{[^}]*flex-direction:\s*column/s);
});
