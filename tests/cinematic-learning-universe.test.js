import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('five progress-synchronized introduction stages cover the complete student journey', () => {
  const source = read('src/components/StartupExperience.jsx');
  for (const label of ['WELCOME TO YOUR STUDY SPACE','FIVE-MODULE LEARNING','QUESTION PAPER COLLECTION','STRUCTURED EXAM PREPARATION','YOUR PERSONAL STUDY WORKSPACE']) {
    assert.ok(source.includes(label), 'missing introduction stage: ' + label);
  }
  assert.match(source, /INTRO_STAGES/);
  assert.match(source, /getStageIndex\(progress\)/);
  assert.match(source, /<ActiveIntroduction key=\{getStageIndex\(progress\)\}/);
});

test('module preview data derives titles, topics, mark counts and resources from current catalogues', () => {
  const source = read('src/data/startupShowcase.js');
  const academic = read('src/data/cnrAcademic.js');
  for (const title of ['Land','Water','Air','Biodiversity','Global warming']) assert.ok(academic.includes(`title: '${title}'`));
  assert.match(source, /CNR_MODULES\.map/);
  assert.match(source, /getModuleQuestions/);
  assert.match(source, /getFiveMarkPaperQuestionsByModule/);
  assert.match(source, /getModuleResources/);
  assert.match(source, /questionCounts:[\s\S]*?twoMark:[\s\S]*?fiveMark:[\s\S]*?tenMark:/);
});

test('paper introduction is sourced from the live catalogue and keeps model papers distinct', () => {
  const component = read('src/components/StartupExperience.jsx');
  const catalogue = read('src/data/resourceCatalog.js');
  assert.match(component, /DRIVE_RESOURCES\.filter\(\(item\) => \['pyqs', 'mqps'\]\.includes\(item\.category\)\)/);
  assert.match(component, /UNIVERSITY QUESTION PAPER/);
  assert.match(component, /SCHEME-SPECIFIC UNIVERSITY PAPER/);
  assert.match(component, /MODEL QUESTION PAPER/);
  assert.match(component, /Source filename references 21CV654/);
  for (const title of ['BCV755B Question Paper — December 2025 / January 2026','BCV755B Question Paper — June / July 2026','BCV755B Scheme Question Paper — December 2025 / January 2026','Conservation of Natural Resources — Model Question Paper']) assert.ok(catalogue.includes(title));
});

test('study feature cards and walkthrough describe existing study tools', () => {
  const source = read('src/components/StartupExperience.jsx');
  for (const feature of ['Bookmarks','Reading progress','Personal appearance','Resource reader','STUDY_STEPS','A SIMPLE STUDY FLOW']) assert.ok(source.includes(feature));
  assert.match(source, /Study state stays in this browser/);
  assert.match(source, /progress analytics/i);
  assert.match(source, /searchable academic resource vault/i);
});

test('startup presentation uses theme tokens, responsive breakpoints and reduced-motion fallbacks', () => {
  const css = read('src/components/StartupExperience.css');
  assert.match(css, /var\(--cyber-accent/);
  assert.match(css, /var\(--cyber-secondary/);
  assert.match(css, /var\(--bg-primary/);
  assert.match(css, /var\(--surface-primary/);
  assert.match(css, /:root\[data-ui-mode='glass'\]/);
  assert.match(css, /max-width:1100px/);
  assert.match(css, /max-width:820px/);
  assert.match(css, /max-width:560px/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /safe-area-inset-top/);
});

test('the original sequential loading clock, readiness gate, skip, retry and exit remain intact', () => {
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
