import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8');

test('sidebar search keeps the input visually borderless in every state', () => {
  const start = css.lastIndexOf(':root .sidebar-command-search input,');
  assert.notEqual(start, -1);
  const block = css.slice(start, css.indexOf('\n}', start) + 2);
  assert.match(block, /border:\s*0 !important/);
  assert.match(block, /outline:\s*none !important/);
  assert.match(block, /box-shadow:\s*none !important/);
  assert.match(block, /background:\s*transparent !important/);
  assert.match(css, /\.sidebar-command-search:focus-within\s*\{[^}]*outline:\s*2px solid var\(--focus-ring\)/s);
});
