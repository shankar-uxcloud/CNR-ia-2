import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('loading structural boxes are integrated into the existing SVG framework', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/StructuralBoxes.css');
  assert.match(source, /import '\.\/StructuralBoxes\.css'/);
  assert.match(source, /className="ci-box-system"/);
  assert.match(source, /className="ci-box-connectors"/);
  assert.match(source, /className="ci-box-junctions"/);
  assert.equal((source.match(/className="ci-box-unit ci-box-unit--/g) || []).length, 6);
  assert.match(css, /var\(--cyber-accent\)/);
  assert.match(css, /var\(--cyber-secondary\)/);
  assert.match(css, /ci-box-assemble/);
  assert.match(css, /ci-box-connect/);
  assert.match(css, /ci-box-edge-draw/);
  assert.match(css, /ci-box-release/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /data-reduced-motion="true"/);
});
