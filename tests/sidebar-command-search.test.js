import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const css = fs.readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8');

test('sidebar destination search uses one wrapper focus ring and a shrinkable input', () => {
  assert.match(css, /\.sidebar-command-search input\s*\{[^}]*flex:\s*1 1 0%/s);
  assert.match(css, /:root \.sidebar-command-search input:focus-visible\s*\{[^}]*outline:\s*none;\s*box-shadow:\s*none/s);
  assert.match(css, /\.sidebar-command-search:focus-within\s*\{[^}]*outline:\s*2px solid var\(--focus-ring\)/s);
});
