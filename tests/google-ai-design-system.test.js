import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const design = readFileSync(new URL('../src/styles/google-ai-design-system.css', import.meta.url), 'utf8');
const main = readFileSync(new URL('../src/main.jsx', import.meta.url), 'utf8');
const docs = readFileSync(new URL('../DESIGN.md', import.meta.url), 'utf8');

test('unified design system is loaded after existing route styles', () => {
  assert.match(main, /import '\.\/styles\/google-ai-design-system\.css';/);
  assert.ok(main.indexOf("import './styles/google-ai-design-system.css'") > main.indexOf("import './pages/KnowledgeUniverse.css'"));
});

test('semantic tokens cover light, dark and Eye Comfort themes', () => {
  for (const token of ['--ds-color-canvas', '--ds-color-text', '--ds-color-accent', '--ds-color-border', '--ds-font-interface', '--ds-font-reading', '--ds-font-code', '--ds-space-8', '--ds-radius-card', '--ds-shadow-raised']) {
    assert.ok(design.includes(token), `Missing design token: ${token}`);
  }
  assert.match(design, /:root\[data-theme='dark'\]/);
  assert.match(design, /:root\[data-ui-mode='comfort'\]/);
});

test('design system includes accessibility and responsive safeguards', () => {
  assert.match(design, /:focus-visible/);
  assert.match(design, /prefers-reduced-motion/);
  assert.match(design, /forced-colors/);
  assert.match(design, /env\(safe-area-inset-left/);
  assert.match(design, /max-width: 639px/);
});

test('DESIGN.md documents the requested nine sections in order', () => {
  const headings = [...docs.matchAll(/^## \d+\. (.+)$/gm)].map(match => match[1]);
  assert.deepEqual(headings, ['Overview', 'Tokens and foundations', 'Anatomy and variants', 'States and interactions', 'Accessibility', 'Content guidelines', 'Anti-patterns', 'Responsive behavior', 'QA checklist']);
});
