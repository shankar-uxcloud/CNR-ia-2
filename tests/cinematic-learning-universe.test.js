import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { STARTUP_SHOWCASE_MODULES, STARTUP_SHOWCASE_TIMELINE, STARTUP_FEATURE_PREVIEWS } from '../src/data/startupShowcase.js';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('cinematic universe preserves the exact six-stage module timeline', () => {
  assert.deepEqual(STARTUP_SHOWCASE_TIMELINE.map(({ start, end, moduleNumbers }) => [start, end, moduleNumbers]), [
    [1, 20, [1]], [21, 40, [2]], [41, 60, [3]], [61, 70, [4]], [71, 80, [5]], [81, 100, [1, 2, 3, 4, 5]],
  ]);
});

test('all five module panels use academic syllabus, question-bank, resource and diagram data', () => {
  assert.equal(STARTUP_SHOWCASE_MODULES.length, 5);
  for (const module of STARTUP_SHOWCASE_MODULES) {
    assert.ok(module.title && module.syllabus);
    assert.equal(module.topicCount, module.topics.length);
    assert.ok(Array.isArray(module.highlights) && module.highlights.length > 0);
    for (const key of ['twoMark', 'fiveMark', 'tenMark']) assert.ok(Number.isInteger(module.questionCounts[key]));
    assert.ok(Number.isInteger(module.resourceCount));
    assert.ok(Number.isInteger(module.diagramCount));
    assert.ok(Array.isArray(module.resourcePreview));
    assert.ok(module.representativeQuestion);
    assert.ok([5, 10].includes(module.representativeQuestion.marks));
  }
});

test('startup feature preview rail lists implemented ExamPrep capabilities', () => {
  assert.deepEqual(STARTUP_FEATURE_PREVIEWS.map((item) => item.id), [
    'modules', 'question-bank', 'two-mark', 'five-mark', 'ten-mark', 'diagrams', 'resources', 'bookmarks', 'progress', 'tools',
  ]);
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /ci-module-constellation-hub/);
  assert.match(source, /ci-constellation-connections/);
  assert.match(source, /ci-universe-tool-rail/);
  assert.match(source, /featurePreviews: data\.STARTUP_FEATURE_PREVIEWS/);
});

test('the five scene names and all-five-module final constellation are rendered', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/CinematicIntro.css');
  for (const scene of ['land', 'water', 'air', 'biodiversity', 'climate']) {
    assert.ok(source.includes("'" + scene + "'"));
    assert.ok(css.includes('data-scene="' + scene + '"'));
  }
  assert.match(source, /modules\.map\(\(module\) => \(\s*<article className="ci-module-constellation-card"/);
  assert.match(source, /module\.highlights\.slice\(0, 2\)/);
  assert.match(source, /module\.questionCounts\.twoMark/);
  assert.match(source, /module\.questionCounts\.fiveMark/);
  assert.match(source, /module\.questionCounts\.tenMark/);
});

test('scene transitions are theme-token based, responsive and reduced-motion aware', () => {
  const css = read('src/components/CinematicIntro.css');
  assert.match(css, /ci-water-spatial-arrive/);
  assert.match(css, /ci-biodiversity-organic-arrive/);
  assert.match(css, /ci-climate-depth-arrive/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /@media \(max-width: 390px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /@media \(prefers-reduced-transparency: reduce\)/);
  const layer = css.slice(css.lastIndexOf('CINEMATIC LEARNING UNIVERSE 2.0'));
  assert.match(layer, /var\(--cyber-accent\)/);
  assert.match(layer, /var\(--surface-primary\)/);
  assert.doesNotMatch(layer, /#[0-9a-f]{3,8}\b/i);
});

test('the existing loading clock, readiness gate, skip, retry and exit remain in place', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /STARTUP_TICK_MS = 16/);
  assert.match(source, /STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS \/ 98/);
  assert.match(source, /if \(progressRef\.current >= 99 && !appReadyRef\.current\) return/);
  assert.match(source, /next === 100 && appReadyRef\.current/);
  assert.match(source, /const skipIntro = useCallback\(\(\) =>/);
  assert.match(source, /Retry initialization/);
  assert.match(source, /COMPLETION_HOLD_MS = 400/);
  assert.match(source, /EXIT_TRANSITION_MS = 480/);
  assert.match(source, /StartupReadinessSignal/);
});
