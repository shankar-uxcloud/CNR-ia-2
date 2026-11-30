// Repository-source regression checks intentionally avoid importing Vite-resolved extensionless modules in Node.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('cinematic universe preserves the exact six-stage module timeline', () => {
  const source = read('src/data/startupShowcase.js');
  for (const stage of [
    /start: 1, end: 20, moduleNumbers: \[1\]/,
    /start: 21, end: 40, moduleNumbers: \[2\]/,
    /start: 41, end: 60, moduleNumbers: \[3\]/,
    /start: 61, end: 70, moduleNumbers: \[4\]/,
    /start: 71, end: 80, moduleNumbers: \[5\]/,
    /start: 81, end: 100, moduleNumbers: \[1, 2, 3, 4, 5\]/,
  ]) assert.match(source, stage);
});

test('module preview data derives syllabus, mark counts, resources and diagrams from project sources', () => {
  const source = read('src/data/startupShowcase.js');
  assert.match(source, /CNR_MODULES\.map/);
  assert.match(source, /module\.topics/);
  assert.match(source, /TWO_MARK_ANSWERS\[question\.id\]/);
  assert.match(source, /getFiveMarkPaperQuestionsByModule/);
  assert.match(source, /getModuleQuestions/);
  assert.match(source, /getModuleResources/);
  assert.match(source, /getModuleCatalogStats/);
  assert.match(source, /diagramIds/);
  assert.match(source, /collectDiagramPreviews/);
  assert.match(source, /questionCounts:[\s\S]*?twoMark:[\s\S]*?fiveMark:[\s\S]*?tenMark:/);
  assert.match(source, /resourcePreview/);
  assert.match(source, /representativeQuestion: makeQuestionPreview/);
});

test('startup feature preview rail lists implemented ExamPrep capabilities', () => {
  const source = read('src/data/startupShowcase.js');
  const component = read('src/components/StartupExperience.jsx');
  for (const label of ['Module navigation', 'Question bank', '2-mark answers', '5-mark answers', '10-mark answers', 'Academic diagrams', 'Study resources', 'Bookmarks', 'Study progress', 'Learning tools']) {
    assert.ok(source.includes(label), 'missing workspace preview: ' + label);
  }
  assert.match(component, /ci-module-constellation-hub/);
  assert.match(component, /ci-constellation-connections/);
  assert.match(component, /ci-universe-tool-rail/);
  assert.match(component, /featurePreviews: data\.STARTUP_FEATURE_PREVIEWS/);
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
  assert.match(css, /ci-earth-surface-rotation/);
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
