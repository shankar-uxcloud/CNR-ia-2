import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { EXAM_ANSWERS, EXAM_MODULES } from '../src/data/juneJuly2026.js';
import { additionalDecJanAnswers } from '../src/data/decJan2026Additional.js';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('shared module tabs expose five accessible horizontal SVG-inspired tabs', async () => {
  const component = await read('../src/components/ModuleTabs.jsx');
  const styles = await read('../src/components/ModuleTabs.css');
  assert.match(component, /DEFAULT_MODULES = \[1, 2, 3, 4, 5\]/);
  assert.match(component, /role="tablist"/);
  assert.match(component, /role="tab"/);
  assert.match(component, /aria-selected=\{selected\}/);
  assert.match(component, /ArrowRight/);
  assert.match(component, /ArrowLeft/);
  assert.match(component, /event\.key === 'Home'/);
  assert.match(component, /event\.key === 'End'/);
  assert.match(component, /<svg/);
  assert.match(styles, /grid-template-columns: repeat\(5/);
  assert.match(styles, /overflow-x: auto/);
  assert.match(styles, /@media \(max-width: 560px\)/);
  assert.match(styles, /scroll-snap-type: x mandatory/);
  assert.match(styles, /var\(--brand/);
  assert.match(styles, /var\(--panel/);
  assert.doesNotMatch(styles, /#[0-9a-f]{3,8}\b|rgba?\(/i);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /prefers-reduced-motion/);
});

test('December/January page retains all original question anchors and syncs module tabs from navigation', async () => {
  const page = await read('../src/pages/DecJan2026.jsx');
  const visibility = await read('../src/pages/DecJan2026.modules.css');
  assert.match(page, /import ModuleTabs from '\.\.\/components\/ModuleTabs'/);
  assert.match(page, /const \[activeModule, setActiveModule\] = useState\(1\)/);
  assert.match(page, /questionNavigatorGroups = useMemo/);
  assert.match(page, /questionNavItems\.filter/);
  assert.match(page, /onActiveChange=\{handleNavigatorActiveChange\}/);
  assert.match(page, /data-active-module=\{activeModule\}/);
  assert.match(page, /data-module=\{answer\.module\}/);
  for (const module of [1, 2, 3, 4, 5]) {
    assert.match(visibility, new RegExp('data-active-module="' + module + '"'));
  }
  for (const id of ['q1-a', 'q1-b', 'q2-a', 'q2-b']) assert.match(page, new RegExp('id="' + id + '" data-question-anchor data-module="1"'));
  for (const id of ['q3-a', 'q3-b']) assert.match(page, new RegExp('id="' + id + '" data-question-anchor data-module="2"'));
  assert.match(page, /handleModuleChange/);
});

test('June/July page uses the same tabs and filters the existing 20-answer dataset', async () => {
  const page = await read('../src/pages/JuneJuly2026.jsx');
  assert.match(page, /import ModuleTabs from '\.\.\/components\/ModuleTabs'/);
  assert.match(page, /const \[moduleFilter, setModuleFilter\] = useState\('1'\)/);
  assert.match(page, /item\.module === Number\(moduleFilter\)/);
  assert.match(page, /role="tabpanel"/);
  assert.equal(EXAM_MODULES.length, 5);
  assert.equal(EXAM_ANSWERS.length, 20);
  for (const module of EXAM_MODULES) {
    assert.ok(EXAM_ANSWERS.some((answer) => answer.module === module.id), 'Module ' + module.id + ' must retain answers');
  }
  assert.equal(new Set(EXAM_ANSWERS.map((answer) => answer.id)).size, 20);
});

test('December/January dataset keeps all 20 answers and its existing module mapping', () => {
  const core = [
    { id: '1a', module: 1 }, { id: '1b', module: 1 },
    { id: '2a', module: 1 }, { id: '2b', module: 1 },
    { id: '3a', module: 2 }, { id: '3b', module: 2 },
  ];
  const all = [...core, ...additionalDecJanAnswers];
  assert.equal(all.length, 20);
  assert.equal(new Set(all.map((answer) => answer.id)).size, 20);
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((module) => all.filter((answer) => answer.module === module).length),
    [4, 4, 4, 4, 4],
  );
});
