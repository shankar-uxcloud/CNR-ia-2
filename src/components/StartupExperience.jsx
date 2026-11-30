import { Component, useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity, ArrowRight, BookOpen, Bookmark, CheckCircle2, ClipboardCheck,
  FileText, GraduationCap, Layers3, Leaf, LibraryBig, Palette, Sparkles,
} from 'lucide-react';
import './StartupExperience.css';

export const STARTUP_SEQUENCE_DURATION_MS = 20000;
export const STARTUP_TICK_MS = 16;
export const STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS / 98;
export const STARTUP_READY_STEP_INTERVAL_MS = 16;
const COMPLETION_HOLD_MS = 400;
const EXIT_TRANSITION_MS = 480;

const INTRO_STAGES = [
  { start: 1, end: 20, eyebrow: 'WELCOME TO YOUR STUDY SPACE', title: 'A clearer way to prepare for CNR.', description: 'CNR-IA-2 brings BCV755B learning resources, question papers and focused examination-preparation tools into one browser-based workspace.', icon: GraduationCap },
  { start: 21, end: 40, eyebrow: 'FIVE-MODULE LEARNING', title: 'Explore the syllabus, one module at a time.', description: 'Move from Land and Water to Air, Biodiversity and Global Warming. Open module notes, presentations and the learning resources catalogued for each topic.', icon: Layers3 },
  { start: 41, end: 60, eyebrow: 'QUESTION PAPER COLLECTION', title: 'Practise with the papers that are actually available.', description: 'Choose the December 2025 / January 2026 or June / July 2026 university paper. The scheme-specific paper and the separately labelled model paper remain distinct resources.', icon: FileText },
  { start: 61, end: 80, eyebrow: 'STRUCTURED EXAM PREPARATION', title: 'Study answers in an exam-oriented format.', description: 'Use the published 2-mark, 5-mark and 10-mark answer resources where available, with structured explanations, tables, lists and subject diagrams.', icon: ClipboardCheck },
  { start: 81, end: 100, eyebrow: 'YOUR PERSONAL STUDY WORKSPACE', title: 'Make each revision session more organized.', description: 'Save useful material, keep track of completed study items, adjust the reading experience and return to practice or revision tools when you need them.', icon: Sparkles },
];

const STUDY_FEATURES = [
  { icon: Bookmark, title: 'Bookmarks', detail: 'Save useful answers and resource-vault items for quick return.' },
  { icon: CheckCircle2, title: 'Reading progress', detail: 'Mark study items complete and review your activity in progress analytics.' },
  { icon: Palette, title: 'Personal appearance', detail: 'Switch light/dark appearance, accent palettes and Glass UI where available.' },
  { icon: LibraryBig, title: 'Resource reader', detail: 'Search the academic vault, filter by module or resource type, and read supported files online.' },
];

const STUDY_STEPS = [
  'Open the required question-paper collection or study library.',
  'Choose a module or examination session.',
  'Browse the questions and open the relevant answer or paper.',
  'Study the structured explanation and diagrams where provided.',
  'Bookmark useful items, mark progress and continue with practice or revision.',
];

function getStageIndex(progress) {
  return INTRO_STAGES.findIndex((stage) => progress >= stage.start && progress <= stage.end);
}

export function getStartupStatus(progress) {
  if (progress >= 100) return 'System Ready – Welcome to CNR-IA-2';
  if (progress >= 89) return 'Finalizing Learning Environment';
  if (progress >= 76) return 'Initializing Study Tools';
  if (progress >= 61) return 'Preparing Structured Answers';
  if (progress >= 46) return 'Preparing VTU Question Papers';
  if (progress >= 31) return 'Loading Module-wise Learning';
  if (progress >= 16) return 'Loading Academic Resources';
  return 'Initializing ExamPrep Environment';
}

function StartupErrorBoundary({ children, onError }) {
  return <ErrorBoundary onError={onError}>{children}</ErrorBoundary>;
}

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    this.props.onError(error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function StartupReadinessSignal({ onReady, ready }) {
  useEffect(() => {
    if (ready) onReady();
  }, [onReady, ready]);
  return null;
}

function ModuleCards({ modules }) {
  return (
    <div className="si-module-grid">
      {modules.map((module) => (
        <article className="si-module-card" key={module.number}>
          <span className="si-card-index">0{module.number}</span>
          <div>
            <span className="si-card-kicker">MODULE {module.number}</span>
            <h3>{module.title}{module.secondaryHeading ? ` · ${module.secondaryHeading}` : ''}</h3>
            <p>{module.description}</p>
            <div className="si-card-meta">
              <span>{module.topicCount} syllabus topics</span>
              <span>{module.resourceCount} catalogued resources</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function PaperCards({ papers }) {
  return (
    <div className="si-paper-grid">
      {papers.map((paper) => {
        const isModel = paper.category === 'mqps';
        const isScheme = paper.id.includes('scheme');
        return (
          <article className="si-paper-card" key={paper.id}>
            <span className="si-paper-icon"><FileText size={17} /></span>
            <div>
              <span className="si-card-kicker">{isModel ? 'MODEL QUESTION PAPER' : isScheme ? 'SCHEME-SPECIFIC UNIVERSITY PAPER' : 'UNIVERSITY QUESTION PAPER'}</span>
              <h3>{paper.title}</h3>
              <p>{paper.description}</p>
              {isModel ? <small>Source filename references 21CV654; presented separately from the BCV755B university papers.</small> : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function AnswerCoverage({ modules }) {
  const totals = modules.reduce((sum, module) => ({
    twoMark: sum.twoMark + module.questionCounts.twoMark,
    fiveMark: sum.fiveMark + module.questionCounts.fiveMark,
    tenMark: sum.tenMark + module.questionCounts.tenMark,
  }), { twoMark: 0, fiveMark: 0, tenMark: 0 });

  return (
    <div className="si-answer-content">
      <div className="si-answer-intro">
        <span className="si-card-kicker">AVAILABLE ANSWER RESOURCES</span>
        <p>Coverage is shown from the current answer banks; it is not implied that every question or every module has every answer length.</p>
      </div>
      <div className="si-answer-counts">
        <div><strong>{totals.twoMark}</strong><span>2-mark entries</span></div>
        <div><strong>{totals.fiveMark}</strong><span>5-mark answers</span></div>
        <div><strong>{totals.tenMark}</strong><span>10-mark answers</span></div>
      </div>
      <div className="si-answer-benefits">
        <span><CheckCircle2 size={14} /> Understand key concepts</span>
        <span><CheckCircle2 size={14} /> Revise important topics</span>
        <span><CheckCircle2 size={14} /> Practise structured exam responses</span>
      </div>
    </div>
  );
}

function ActiveIntroduction({ progress, showcaseData }) {
  const index = Math.max(0, getStageIndex(progress));
  const stage = INTRO_STAGES[index];
  const StageIcon = stage.icon;
  const modules = showcaseData?.modules || [];
  const papers = showcaseData?.papers || [];

  return (
    <section className="si-introduction" aria-label="CNR-IA-2 introduction">
      <div className="si-stage-heading">
        <span className="si-stage-icon"><StageIcon size={18} /></span>
        <div>
          <span className="si-card-kicker">{stage.eyebrow}</span>
          <h2>{stage.title}</h2>
          <p>{stage.description}</p>
        </div>
      </div>

      {index === 0 ? (
        <div className="si-welcome-panel">
          <div className="si-welcome-mark"><Leaf size={30} /></div>
          <div>
            <strong>BCV755B · Conservation of Natural Resources</strong>
            <p>A focused VTU learning space for organized study, topic exploration and examination practice.</p>
          </div>
          <div className="si-welcome-tags"><span>VTU 2022 Scheme</span><span>Five modules</span><span>Browser-based study</span></div>
        </div>
      ) : null}

      {index === 1 ? <ModuleCards modules={modules} /> : null}
      {index === 2 ? <PaperCards papers={papers} /> : null}
      {index === 3 ? <AnswerCoverage modules={modules} /> : null}
      {index === 4 ? (
        <div className="si-tools-layout">
          <div className="si-feature-grid">
            {STUDY_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return <article className="si-feature-card" key={feature.title}><Icon size={17} /><div><h3>{feature.title}</h3><p>{feature.detail}</p></div></article>;
            })}
          </div>
          <div className="si-how-to">
            <span className="si-card-kicker">A SIMPLE STUDY FLOW</span>
            <ol>{STUDY_STEPS.map((step, stepIndex) => <li key={step}><span>{stepIndex + 1}</span>{step}</li>)}</ol>
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default function StartupExperience({ children }) {
  const [visible, setVisible] = useState(true);
  const [appReady, setAppReady] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(1);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [showcaseData, setShowcaseData] = useState(null);
  const [showcaseReady, setShowcaseReady] = useState(false);
  const [skipRequested, setSkipRequested] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );
  const appReadyRef = useRef(false);
  const errorRef = useRef(false);
  const progressRef = useRef(1);
  const sequenceStartedAtRef = useRef(0);
  const nextProgressAtRef = useRef(0);
  const skipRequestedRef = useRef(false);

  // Load real curriculum and paper-catalogue metadata in a small deferred chunk.
  // The introduction does not import the diagram gallery or mount duplicate study UI.
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import('../data/startupShowcase.js'),
      import('../data/resourceCatalog.js'),
    ]).then(([data, resources]) => {
      if (cancelled) return;
      setShowcaseData({
        modules: data.STARTUP_SHOWCASE_MODULES,
        papers: resources.DRIVE_RESOURCES.filter((item) => ['pyqs', 'mqps'].includes(item.category)),
      });
      setShowcaseReady(true);
    }).catch(() => {
      if (!cancelled) setShowcaseReady(true);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return undefined;
    const update = () => setReducedMotion(media.matches);
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    errorRef.current = error;
  }, [error]);

  // Keep the original sequential 20-second 1–100 counter and readiness gate.
  // The interval is a clock only: each due tick increments the value by exactly one.
  useEffect(() => {
    sequenceStartedAtRef.current = Date.now();
    nextProgressAtRef.current = sequenceStartedAtRef.current + STARTUP_SEQUENCE_STEP_INTERVAL_MS;
    if (skipRequested) return undefined;

    const timer = window.setInterval(() => {
      if (errorRef.current) return;
      const now = Date.now();
      if (now < nextProgressAtRef.current) return;
      if (progressRef.current >= 99 && !appReadyRef.current) return;

      const next = Math.min(100, progressRef.current + 1);
      progressRef.current = next;
      setProgress(next);
      nextProgressAtRef.current = now + (
        next === 99 && appReadyRef.current ? STARTUP_READY_STEP_INTERVAL_MS : STARTUP_SEQUENCE_STEP_INTERVAL_MS
      );

      if (next === 100 && appReadyRef.current) {
        setCompleted(true);
        window.clearInterval(timer);
      }
    }, STARTUP_TICK_MS);

    return () => window.clearInterval(timer);
  }, [attempt, skipRequested]);

  useEffect(() => {
    if (!completed || !visible) return undefined;
    const timer = window.setTimeout(() => setLeaving(true), COMPLETION_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [completed, visible]);

  useEffect(() => {
    if (!leaving) return undefined;
    const timer = window.setTimeout(() => setVisible(false), reducedMotion ? 0 : EXIT_TRANSITION_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, reducedMotion]);

  const markAppReady = useCallback(() => {
    if (errorRef.current || appReadyRef.current) return;
    appReadyRef.current = true;
    setAppReady(true);
    if (skipRequestedRef.current) {
      setVisible(false);
      return;
    }
    if (progressRef.current >= 99) {
      nextProgressAtRef.current = Date.now() + STARTUP_READY_STEP_INTERVAL_MS;
    }
  }, []);

  const skipIntro = useCallback(() => {
    if (errorRef.current || skipRequestedRef.current) return;
    skipRequestedRef.current = true;
    setSkipRequested(true);
    if (appReadyRef.current) setVisible(false);
  }, []);

  const handleInitializationError = useCallback(() => {
    errorRef.current = true;
    appReadyRef.current = false;
    setError(true);
    setAppReady(false);
    setCompleted(false);
    if (!skipRequestedRef.current) setVisible(true);
    setLeaving(false);
    const safeProgress = Math.min(progressRef.current, 99);
    progressRef.current = safeProgress;
    setProgress(safeProgress);
  }, []);

  const retryInitialization = () => {
    errorRef.current = false;
    appReadyRef.current = false;
    const restartProgress = skipRequestedRef.current ? 99 : 1;
    progressRef.current = restartProgress;
    sequenceStartedAtRef.current = Date.now();
    nextProgressAtRef.current = sequenceStartedAtRef.current + STARTUP_SEQUENCE_STEP_INTERVAL_MS;
    setError(false);
    setAppReady(false);
    setCompleted(false);
    setLeaving(false);
    if (!skipRequestedRef.current) setVisible(true);
    setProgress(restartProgress);
    setAttempt((current) => current + 1);
  };

  const status = error ? 'Initialization failed' : getStartupStatus(progress);
  const statusDetail = error
    ? 'The learning workspace could not finish starting. Retry to mount the application again.'
    : completed
      ? 'Application interface committed successfully'
      : appReady
        ? 'Application mounted; completing the minimum startup presentation'
        : 'Preparing the application interface…';

  return (
    <>
      <StartupErrorBoundary key={attempt} onError={handleInitializationError}>
        {children}
        <StartupReadinessSignal onReady={markAppReady} ready={showcaseReady} />
      </StartupErrorBoundary>

      {visible && (
        <section
          className={'startup-intro' + (leaving ? ' is-leaving' : '') + (reducedMotion ? ' is-reduced-motion' : '') + (completed ? ' is-complete' : '') + (skipRequested ? ' is-skip-pending' : '')}
          role="region"
          aria-label="CNR-IA-2 startup introduction"
          aria-busy={!completed && !error}
        >
          <div className="si-atmosphere" aria-hidden="true" />
          <header className="si-header">
            <a className="si-brand" href="#/" aria-label="CNR-IA-2 home">
              <span className="si-brand-mark"><Leaf size={19} /></span>
              <span><strong>CNR-IA-2</strong><small>CONSERVATION OF NATURAL RESOURCES</small></span>
            </a>
            <span className="si-course-pill">VTU <i /> BCV755B <i /> 2022 SCHEME</span>
            {!error ? (
              <button type="button" className="si-skip" onClick={skipIntro} disabled={skipRequested}>
                {skipRequested ? 'Waiting for workspace…' : 'Skip intro'} <ArrowRight size={14} />
              </button>
            ) : null}
          </header>

          <main className="si-main">
            <section className="si-progress-column" aria-label="Application loading progress">
              <span className="si-eyebrow"><span className="si-live-dot" /> LEARNING WORKSPACE INITIALIZATION</span>
              <h1>Prepare with purpose.<br /><em>Understand every module.</em></h1>
              <p className="si-lead">A focused VTU study space for BCV755B — organized resources, structured answers and tools to guide your revision.</p>

              <div className={'si-status-panel' + (completed ? ' is-ready' : '')} aria-live="polite">
                <span className="si-status-icon"><Activity size={17} /></span>
                <div><small>{error ? 'INITIALIZATION ERROR' : completed ? 'WORKSPACE STATUS' : 'CURRENT STATUS'}</small><strong>{status}</strong><p>{statusDetail}</p></div>
                <span className="si-status-light" />
              </div>

              {error ? (
                <div className="si-error-panel" role="alert">
                  <strong>We couldn’t start ExamPrep.</strong>
                  <p>Your study data has not been changed. Retry the startup process to recover the learning workspace.</p>
                  <button type="button" className="si-retry" onClick={retryInitialization}>Retry initialization</button>
                </div>
              ) : (
                <div className="si-progress-panel">
                  <div className="si-progress-heading"><span>Application loading</span><strong className="si-percentage" aria-live="off"><span key={progress}>{String(progress).padStart(2, '0')}</span><i>%</i></strong></div>
                  <div className="si-progress-track" role="progressbar" aria-label="Application initialization progress" aria-valuemin={1} aria-valuemax={100} aria-valuenow={progress} aria-valuetext={progress + '% — ' + status}>
                    <span className="si-progress-fill" style={{ width: progress + '%' }} />
                  </div>
                  <div className="si-progress-foot"><span>Sequential startup sequence</span><span>{progress}% / 100%</span></div>
                </div>
              )}
              <div className="si-trust-row"><span><CheckCircle2 size={13} /> No account required</span><span><CheckCircle2 size={13} /> Study state stays in this browser</span></div>
            </section>

            <section className="si-content-column">
              <div className="si-content-topline"><span>DISCOVER CNR-IA-2</span><span>0{Math.max(1, getStageIndex(progress) + 1)} / 05</span></div>
              {showcaseReady && showcaseData ? (
                <ActiveIntroduction key={getStageIndex(progress)} progress={progress} showcaseData={showcaseData} />
              ) : (
                <div className="si-loading-content" aria-label="Preparing the CNR study overview"><span className="si-loading-mark"><BookOpen size={20} /></span><strong>Preparing your CNR study overview</strong><p>Loading the published module and resource catalogue…</p></div>
              )}
              <div className="si-stage-progress" aria-hidden="true">
                {INTRO_STAGES.map((stage, stageIndex) => <span key={stage.start} className={getStageIndex(progress) === stageIndex ? 'is-active' : getStageIndex(progress) > stageIndex ? 'is-done' : ''} />)}
              </div>
            </section>
          </main>

          <footer className="si-footer">
            <span><b>CNR-IA-2</b> · BCV755B · CONSERVATION OF NATURAL RESOURCES</span>
            <span>Understand <i /> Explore <i /> Practise <i /> Revise</span>
          </footer>
        </section>
      )}
    </>
  );
}
