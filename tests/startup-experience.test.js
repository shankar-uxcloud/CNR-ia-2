import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('loader follows the 20-second target and advances one integer at a time', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /STARTUP_TICK_MS = 16/);
  assert.match(source, /STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS \/ 98/);
  assert.match(source, /STARTUP_READY_STEP_INTERVAL_MS = 16/);
  assert.match(source, /if \(now < nextProgressAtRef\.current\) return/);
  assert.match(source, /const next = Math\.min\(100, progressRef\.current \+ 1\)/);
  assert.match(source, /nextProgressAtRef\.current = sequenceStartedAtRef\.current \+ STARTUP_SEQUENCE_STEP_INTERVAL_MS/);
  assert.match(source, /if \(progressRef\.current >= 99 && !appReadyRef\.current\) return/);
  assert.match(source, /next === 99 && appReadyRef\.current \? STARTUP_READY_STEP_INTERVAL_MS : STARTUP_SEQUENCE_STEP_INTERVAL_MS/);
  assert.doesNotMatch(source, /^\\s*appReadyRef\\.current \\? STARTUP_READY_STEP_INTERVAL_MS/m);
  assert.match(source, /String\(progress\)\.padStart\(2, '0'\)/);
  assert.match(source, /aria-valuenow=\{progress\}/);
  assert.match(source, /style=\{\{ width: progress \+ '%' \}\}/);
  assert.match(source, /progressRef\.current = next/);
  assert.match(source, /nextProgressAtRef\.current = Date\.now\(\) \+ STARTUP_READY_STEP_INTERVAL_MS/);
});

test('100 percent is gated by actual app readiness and uses a sequential completion window', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /next === 100 && appReadyRef\.current/);
  assert.match(source, /nextProgressAtRef\.current = Date\.now\(\) \+ STARTUP_READY_STEP_INTERVAL_MS/);
  assert.match(source, /const next = Math\.min\(100, progressRef\.current \+ 1\)/);
  assert.match(source, /appReadyRef\.current = true/);
  assert.match(source, /progressRef\.current = next/);
  assert.match(source, /StartupReadinessSignal/);
  assert.match(source, /<StartupReadinessSignal onReady=\{markAppReady\} ready=\{showcaseReady\} \/>/);
  assert.match(source, /<StartupErrorBoundary key=\{attempt\}/);
  assert.doesNotMatch(source, /setProgress\(100\);\s*\}\s*,\s*\[\]\s*\)/);
});

test('five construction phases map to four-second windows across the 20-second target', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /Math\.min\(4, Math\.floor\(Math\.max\(0, progress - 1\) \/ 20\)\)/);
  for (const phase of ['BLUEPRINT INITIALIZATION', 'FOUNDATION CONSTRUCTION', 'STRUCTURAL FRAME ASSEMBLY', 'NETWORK INTEGRATION', 'STRUCTURE FINALIZATION']) {
    assert.ok(source.includes(phase), 'missing construction phase: ' + phase);
  }
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /data-phase=\{phase\}/);
  assert.match(source, /data-progress=\{progress\}/);
});

test('all progress stages show the exact requested live status copy', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /Initializing ExamPrep Environment/);
  assert.match(source, /Loading Academic Resources/);
  assert.match(source, /Preparing VTU Question Papers/);
  assert.match(source, /Synchronizing Answer Database/);
  assert.match(source, /Preparing Structural Diagrams/);
  assert.match(source, /Initializing Study Tools/);
  assert.match(source, /Finalizing Learning Environment/);
  assert.match(source, /System Ready – Welcome to CNR-IA-2/);
  assert.match(source, /progress >= 89/);
  assert.match(source, /progress >= 76/);
  assert.match(source, /progress >= 61/);
  assert.match(source, /progress >= 46/);
  assert.match(source, /progress >= 31/);
  assert.match(source, /progress >= 16/);
});

test('one elapsed-time interval is cleaned up and completion is held for 400ms', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.equal((source.match(/window\.setInterval/g) || []).length, 1);
  assert.match(source, /return \(\) => window\.clearInterval\(timer\)/);
  assert.match(source, /\}, \[attempt, skipRequested\]\)/);
  assert.match(source, /COMPLETION_HOLD_MS = 400/);
  assert.match(source, /window\.setTimeout\(\(\) => setLeaving\(true\), COMPLETION_HOLD_MS\)/);
  assert.match(source, /EXIT_TRANSITION_MS = 480/);
});

test('initialization errors show a recovery action and retry restarts the counter', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /class StartupErrorBoundary extends Component/);
  assert.match(source, /componentDidCatch\(error\)/);
  assert.match(source, /role="alert"/);
  assert.match(source, /Retry initialization/);
  assert.match(source, /retryInitialization/);
  assert.match(source, /const restartProgress = skipRequestedRef\.current \? 99 : 1/);
  assert.match(source, /progressRef\.current = restartProgress/);
  assert.match(source, /setProgress\(restartProgress\)/);
  assert.match(source, /setAttempt\(\(current\) => current \+ 1\)/);
});

test('real module content is mounted on the existing structural stage as a five-face 3D cube', () => {
  const source = read('src/components/StartupExperience.jsx');
  const showcase = read('src/data/startupShowcase.js');
  const css = read('src/components/CinematicIntro.css');
  assert.match(source, /STARTUP_SHOWCASE_MODULES/);
  assert.match(source, /STARTUP_SHOWCASE_TIMELINE/);
  assert.match(source, /function ModuleShowcase/);
  assert.match(source, /function ModuleCubeFace/);
  assert.match(source, /<ModuleShowcase progress=\{progress\}/);
  assert.match(source, /import\('\.\.\/data\/startupShowcase\.js'\)/);
  assert.match(source, /import\('\.\.\/diagrams\/index\.js'\)/);
  assert.match(source, /ready=\{showcaseReady\}/);
  assert.match(source, /Promise\.all\(\[/);
  assert.match(source, /diagrams\[module\.diagramPreview\.id\]/);
  assert.match(source, /<DiagramComponent \/>/);
  assert.match(showcase, /CNR_MODULES\.map/);
  assert.match(showcase, /getModuleQuestions/);
  assert.match(showcase, /getFiveMarkPaperQuestionsByModule/);
  assert.match(showcase, /findAnswerPreview/);
  assert.match(showcase, /findDiagramPreview/);
  assert.match(css, /perspective: 1500px/);
  assert.match(css, /transform-style: preserve-3d/);
  assert.match(css, /backface-visibility: hidden/);
  assert.match(css, /rotateY\(90deg\)/);
  assert.match(css, /rotateX\(90deg\)/);
  assert.match(css, /ci-module-constellation/);
});

test('premium structural framework loader and existing application tree remain intact', () => {
  const source = read('src/components/StartupExperience.jsx');
  const app = read('src/App.jsx');
  assert.match(source, /function StructuralFramework/);
  assert.match(source, /ci-structure-art/);
  assert.match(source, /ci-frame-beams/);
  assert.match(source, /ci-floor-plates/);
  assert.match(source, /ci-network-layer/);
  assert.match(source, /ci-technical-orbits/);
  assert.match(source, /ci-final-light-sweep/);
  assert.match(app, /<StartupExperience><StudyProvider>/);
  assert.match(source, /\{children\}/);
  assert.equal((source.match(/<section/g) || []).length, 1);
});

test('loader preserves reduced motion, responsive layout and active theme tokens', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/CinematicIntro.css');
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.match(source, /media\.addEventListener\?\.\('change', update\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /max-width: 980px/);
  assert.match(css, /max-width: 760px/);
  assert.match(css, /max-width: 390px/);
  assert.match(css, /data-ui-mode='glass'/);
  assert.match(css, /data-ui-mode='nebula'/);
  assert.match(css, /var\(--cyber-accent/);
  assert.match(css, /var\(--bg-primary/);
  assert.match(css, /var\(--surface-primary/);
  assert.match(css, /var\(--cyber-secondary/);
  assert.match(css, /data-phase="0"/);
  assert.match(css, /data-phase="4"/);
  assert.match(css, /ci-network-signal/);
  assert.match(css, /ci-final-structure-sweep/);
  assert.match(css, /ci-foundation path:nth-child\(1\)/);
  assert.match(css, /ci-frame-beams path:nth-child\(6\)/);
  assert.match(css, /ci-floor-plates path:nth-child\(5\)/);
  assert.match(css, /data-reduced-motion=\"true\"/);
  assert.match(css, /safe-area-inset-top/);
});

test('pending initialization retains an animated live indicator at the 99 percent cap', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/CinematicIntro.css');
  assert.match(source, /const next = Math\.min\(100, progressRef\.current \+ 1\)/);
  assert.match(source, /nextProgressAtRef\.current = now \+/);
  assert.match(source, /if \(next === 100 && appReadyRef\.current\)/);
  assert.match(source, /aria-busy=\{!completed && !error\}/);
  assert.match(css, /\.cinematic-intro:not\(\.is-complete\) \.ci-live-dot/);
  assert.match(css, /@keyframes ci-loader-pulse/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('progress bar eases smoothly between high-frequency timeline samples', () => {
  const css = read('src/components/CinematicIntro.css');
  assert.match(css, /cinematic-progress-fill[\s\S]*transition: width 80ms ease-out/);
  assert.doesNotMatch(css, /transition: width 200ms linear/);
  assert.match(css, /ci-energy-sweep/);
  assert.match(css, /ci-counter-value/);
  assert.match(css, /ci-number-step/);
  assert.match(css, /ci-error-panel/);
  assert.match(css, /ci-retry-button/);
  assert.match(css, /animation: none !important/);
});

test('early readiness does not shorten the full 20-second intro target', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS \/ 98/);
  assert.match(source, /progressRef\.current >= 99 && !appReadyRef\.current/);
  assert.match(source, /if \(progressRef\.current >= 99\) \{/);
  assert.match(source, /nextProgressAtRef\.current = Date\.now\(\) \+ STARTUP_READY_STEP_INTERVAL_MS/);
});

test('Skip Intro freezes the existing intro and never reveals the app before readiness', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/CinematicIntro.css');
  assert.match(source, /const \[skipRequested, setSkipRequested\] = useState\(false\)/);
  assert.match(source, /const skipRequestedRef = useRef\(false\)/);
  assert.match(source, /const skipIntro = useCallback\(\(\) =>/);
  assert.match(source, /if \(appReadyRef\.current\) setVisible\(false\)/);
  assert.match(source, /if \(skipRequestedRef\.current\) \{\s*setVisible\(false\);\s*return;/);
  assert.match(source, /disabled=\{skipRequested\}/);
  assert.match(source, /Skip Intro/);
  assert.match(source, /is-skip-pending/);
  assert.match(source, /if \(skipRequested\) return undefined/);
  assert.match(css, /\.cinematic-intro\.is-skip-pending[\s\S]*animation-play-state: paused !important/);
  assert.match(source, /if \(!skipRequestedRef\.current\) setVisible\(true\)/);
});


test('structural visualization renders a deterministic 120-node connected network', () => {
  const source = read('src/components/StartupExperience.jsx');
  const css = read('src/components/CinematicIntro.css');
  assert.match(source, /const NETWORK_COLUMNS = 12/);
  assert.match(source, /const NETWORK_ROWS = 10/);
  assert.match(source, /length: NETWORK_COLUMNS \* NETWORK_ROWS/);
  assert.match(source, /const NETWORK_CONNECTIONS = NETWORK_NODES\.flatMap/);
  assert.match(source, /NETWORK_CONNECTIONS\.map\(\(\[from, to\], index\)/);
  assert.match(source, /className="ci-network-mesh"/);
  assert.match(source, /className="ci-network-link"/);
  assert.match(source, /className="ci-network-signal"/);
  assert.match(source, /className=\{'ci-network-node ci-network-node--' \+ node\.tier\}/);
  assert.match(css, /\.ci-network-mesh/);
  assert.match(css, /ci-network-link-draw/);
  assert.match(css, /ci-network-signal-travel/);
  assert.match(css, /ci-network-node-activate/);
  assert.match(css, /ci-network-node-pulse/);
  assert.match(css, /\.ci-structure-stage\[data-reduced-motion="true"\] \.ci-network-link/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.ci-network-node/);
  assert.match(source, /STARTUP_SEQUENCE_DURATION_MS = 20000/);
  assert.match(source, /const \[skipRequested, setSkipRequested\] = useState\(false\)/);
  assert.match(source, /const skipIntro = useCallback\(\(\) =>/);
});
