import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('startup retains the original sequential 1–100 percent 20-second counter', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /STARTUP_TICK_MS = 16/);
  assert.match(source, /STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS \/ 98/);
  assert.match(source, /STARTUP_READY_STEP_INTERVAL_MS = 16/);
  assert.match(source, /if \(now < nextProgressAtRef\.current\) return/);
  assert.match(source, /const next = Math\.min\(100, progressRef\.current \+ 1\)/);
  assert.match(source, /progressRef\.current = next/);
  assert.match(source, /setProgress\(next\)/);
  assert.match(source, /String\(progress\)\.padStart\(2, '0'\)/);
  assert.match(source, /aria-valuenow=\{progress\}/);
  assert.match(source, /style=\{\{ width: progress \+ '%' \}\}/);
  assert.match(source, /if \(progressRef\.current >= 99 && !appReadyRef\.current\) return/);
  assert.match(source, /next === 100 && appReadyRef\.current/);
});

test('application readiness, completion hold, exit transition and skip behavior are preserved', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /StartupReadinessSignal/);
  assert.match(source, /ready=\{showcaseReady\}/);
  assert.match(source, /appReadyRef\.current = true/);
  assert.match(source, /COMPLETION_HOLD_MS = 400/);
  assert.match(source, /EXIT_TRANSITION_MS = 480/);
  assert.match(source, /window\.setTimeout\(\(\) => setLeaving\(true\), COMPLETION_HOLD_MS\)/);
  assert.match(source, /const \[skipRequested, setSkipRequested\] = useState\(false\)/);
  assert.match(source, /const skipIntro = useCallback\(\(\) =>/);
  assert.match(source, /if \(appReadyRef\.current\) setVisible\(false\)/);
  assert.match(source, /if \(skipRequestedRef\.current\) \{\s*setVisible\(false\);\s*return;/);
  assert.match(source, /disabled=\{skipRequested\}/);
});

test('single progress interval and media listener are cleaned up', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.equal((source.match(/window\.setInterval/g) || []).length, 1);
  assert.match(source, /return \(\) => window\.clearInterval\(timer\)/);
  assert.match(source, /\}, \[attempt, skipRequested\]\)/);
  assert.match(source, /media\.addEventListener\?\.\('change', update\)/);
  assert.match(source, /media\.removeEventListener\?\.\('change', update\)/);
  assert.match(source, /cancelled = true/);
});

test('intro stages explain the platform, modules, papers, answers and study workflow', () => {
  const source = read('src/components/StartupExperience.jsx');
  for (const phrase of [
    'A clearer way to prepare for CNR',
    'FIVE-MODULE LEARNING',
    'QUESTION PAPER COLLECTION',
    'STRUCTURED EXAM PREPARATION',
    'YOUR PERSONAL STUDY WORKSPACE',
    'December 2025 / January 2026',
    'June / July 2026',
    '2-mark entries',
    '5-mark answers',
    '10-mark answers',
    'A SIMPLE STUDY FLOW',
    'Study state stays in this browser',
  ]) assert.ok(source.includes(phrase), 'missing introduction content: ' + phrase);
  assert.match(source, /INTRO_STAGES/);
  assert.match(source, /getStageIndex\(progress\)/);
  assert.match(source, /<ActiveIntroduction key=\{getStageIndex\(progress\)\}/);
  assert.match(source, /STUDY_STEPS/);
  assert.match(source, /Bookmark/);
  assert.match(source, /Reading progress/);
  assert.match(source, /Personal appearance/);
  assert.match(source, /Resource reader/);
});

test('module cards and answer counts are derived from the real CNR showcase catalogue', () => {
  const source = read('src/components/StartupExperience.jsx');
  const showcase = read('src/data/startupShowcase.js');
  const academic = read('src/data/cnrAcademic.js');
  assert.match(source, /import\('\.\.\/data\/startupShowcase\.js'\)/);
  assert.match(source, /modules: data\.STARTUP_SHOWCASE_MODULES/);
  assert.match(source, /module\.topicCount/);
  assert.match(source, /module\.resourceCount/);
  assert.match(source, /module\.questionCounts/);
  assert.match(showcase, /CNR_MODULES\.map/);
  assert.match(showcase, /getModuleQuestions/);
  assert.match(showcase, /getFiveMarkPaperQuestionsByModule/);
  assert.match(showcase, /TWO_MARK_ANSWERS/);
  assert.match(academic, /export const CNR_MODULES = \[/);
  for (const title of ['Land', 'Water', 'Air', 'Biodiversity', 'Global warming']) {
    assert.ok(academic.includes(`title: '${title}'`), 'missing real module: ' + title);
  }
});

test('paper collection uses actual catalogue records and preserves model-paper distinction', () => {
  const source = read('src/components/StartupExperience.jsx');
  const catalogue = read('src/data/resourceCatalog.js');
  assert.match(source, /import\('\.\.\/data\/resourceCatalog\.js'\)/);
  assert.match(source, /DRIVE_RESOURCES\.filter\(\(item\) => \['pyqs', 'mqps'\]\.includes\(item\.category\)\)/);
  assert.match(source, /SCHEME-SPECIFIC UNIVERSITY PAPER/);
  assert.match(source, /MODEL QUESTION PAPER/);
  assert.match(source, /Source filename references 21CV654/);
  assert.match(catalogue, /BCV755B Question Paper — December 2025 \/ January 2026/);
  assert.match(catalogue, /BCV755B Question Paper — June \/ July 2026/);
  assert.match(catalogue, /BCV755B Scheme Question Paper — December 2025 \/ January 2026/);
  assert.match(catalogue, /Conservation of Natural Resources — Model Question Paper/);
});

test('existing app composition and initialization recovery remain intact', () => {
  const source = read('src/components/StartupExperience.jsx');
  const app = read('src/App.jsx');
  assert.match(app, /<StartupExperience><StudyProvider>/);
  assert.match(source, /\{children\}/);
  assert.match(source, /class ErrorBoundary extends Component/);
  assert.match(source, /componentDidCatch\(error\)/);
  assert.match(source, /role="alert"/);
  assert.match(source, /Retry initialization/);
  assert.match(source, /const restartProgress = skipRequestedRef\.current \? 99 : 1/);
  assert.match(source, /setAttempt\(\(current\) => current \+ 1\)/);
  assert.equal((source.match(/<section/g) || []).length, 4);
});

test('redesigned loader is theme-token based, responsive and reduced-motion aware', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/StartupExperience.css');
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.match(source, /aria-busy=\{!completed && !error\}/);
  assert.match(css, /var\(--cyber-accent/);
  assert.match(css, /var\(--cyber-secondary/);
  assert.match(css, /var\(--bg-primary/);
  assert.match(css, /var\(--surface-primary/);
  assert.match(css, /var\(--text-primary/);
  assert.match(css, /data-ui-mode='glass'/);
  assert.match(css, /max-width:1100px/);
  assert.match(css, /max-width:820px/);
  assert.match(css, /max-width:560px/);
  assert.match(css, /max-width:360px/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /safe-area-inset-top/);
  assert.match(css, /forced-colors:active/);
  assert.doesNotMatch(source, /CinematicIntro\.css|StructuralBoxes\.css|MODULE_CUBE_ROTATIONS|rotateY|ci-box-unit/);
});

test('new loader does not import or mount the previous decorative animation framework', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.doesNotMatch(source, /StructuralFramework|ModuleCubeFace|ModuleShowcase|NETWORK_CONNECTIONS|ci-structure-art/);
  assert.match(source, /ActiveIntroduction/);
  assert.match(source, /ModuleCards/);
  assert.match(source, /PaperCards/);
  assert.match(source, /AnswerCoverage/);
});


test('startup animation polish is CSS-only and preserves the existing loader implementation', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/StartupExperience.css');
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /COMPLETION_HOLD_MS = 400/);
  assert.match(source, /EXIT_TRANSITION_MS = 480/);
  assert.match(source, /const next = Math\.min\(100, progressRef\.current \+ 1\)/);
  assert.match(source, /style=\{\{ width: progress \+ '%' \}\}/);
  assert.match(css, /@keyframes si-surface-enter/);
  assert.match(css, /@keyframes si-content-enter/);
  assert.match(css, /@keyframes si-mark-enter/);
  assert.match(css, /@keyframes si-item-enter/);
  assert.match(css, /@keyframes si-progress-ready/);
  assert.match(css, /transition: width 160ms cubic-bezier/);
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /\.startup-intro\.is-complete \.si-progress-fill/);
  assert.match(css, /\.startup-intro:not\(\.is-skip-pending\)/);
});

test('animation polish uses transform and opacity without changing loader layout declarations', () => {
  const css = read('src/components/StartupExperience.css');
  assert.match(css, /from \{ opacity: 0; transform: translateY\(8px\); \}/);
  assert.match(css, /to \{ opacity: 1; transform: translateY\(0\); \}/);
  assert.doesNotMatch(css.slice(css.indexOf('/* Animation-only polish')), /#[0-9a-fA-F]{3,8}\b|width:\s*[^;]+;|height:\s*[^;]+;/);
});
