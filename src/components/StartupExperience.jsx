import { Component, useCallback, useEffect, useRef, useState } from 'react';
import { Activity, BookOpen, Database, Layers3, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import './CinematicIntro.css';
import './StructuralBoxes.css';

export const STARTUP_SEQUENCE_DURATION_MS = 20000;
export const STARTUP_TICK_MS = 16;
export const STARTUP_SEQUENCE_STEP_INTERVAL_MS = STARTUP_SEQUENCE_DURATION_MS / 98;
export const STARTUP_READY_STEP_INTERVAL_MS = 16;
const COMPLETION_HOLD_MS = 400;
const EXIT_TRANSITION_MS = 480;

const SYSTEM_MODULES = [
  { label: 'Academic resources', Icon: BookOpen },
  { label: 'Question papers', Icon: Database },
  { label: 'Answer systems', Icon: Layers3 },
  { label: 'Study environment', Icon: ShieldCheck },
];

const MODULE_FACE_NAMES = ['front', 'right', 'back', 'left', 'top'];
const MODULE_CUBE_ROTATIONS = [
  { x: 0, y: 0 },
  { x: 0, y: -90 },
  { x: 0, y: -180 },
  { x: 0, y: 90 },
  { x: -90, y: 0 },
];

const NETWORK_COLUMNS = 12;
const NETWORK_ROWS = 10;
const NETWORK_NODES = Array.from({ length: NETWORK_COLUMNS * NETWORK_ROWS }, (_, index) => {
  const column = index % NETWORK_COLUMNS;
  const row = Math.floor(index / NETWORK_COLUMNS);
  const tier = (row * 3 + column * 5) % 11 === 0
    ? 'core'
    : (row + column) % 4 === 0 ? 'major' : 'minor';
  return {
    x: 72 + column * 45,
    y: 86 + row * 42,
    tier,
    radius: tier === 'core' ? 2.8 : tier === 'major' ? 2.1 : 1.35,
  };
});
const NETWORK_CONNECTIONS = NETWORK_NODES.flatMap((node, index) => {
  const column = index % NETWORK_COLUMNS;
  const row = Math.floor(index / NETWORK_COLUMNS);
  const links = [];
  if (column < NETWORK_COLUMNS - 1) links.push([index, index + 1]);
  if (row < NETWORK_ROWS - 1) links.push([index, index + NETWORK_COLUMNS]);
  if (row < NETWORK_ROWS - 1 && column < NETWORK_COLUMNS - 1 && (row + column) % 2 === 0) {
    links.push([index, index + NETWORK_COLUMNS + 1]);
  } else if (row < NETWORK_ROWS - 1 && column > 0 && (row + column) % 2 === 1) {
    links.push([index, index + NETWORK_COLUMNS - 1]);
  }
  return links;
});

function getActiveShowcaseIndex(progress, timeline) {
  const stage = timeline.find((item) => progress >= item.start && progress <= item.end);
  return stage?.moduleNumbers.length === 1 ? stage.moduleNumbers[0] - 1 : 4;
}

function ModuleCubeFace({ module, face, active, flipped, diagrams, DgCtx }) {
  const diagram = module.diagramPreview ? diagrams[module.diagramPreview.id] : null;
  const DiagramComponent = diagram?.Component;
  const question = module.representativeQuestion;
  const questionCounts = module.questionCounts;

  return (
    <article
      className={'ci-cube-face ci-cube-face--' + face}
      data-active={active ? 'true' : 'false'}
      aria-hidden={!active}
      aria-label={'Module ' + String(module.number).padStart(2, '0') + ': ' + module.title}
    >
      <div className="ci-module-panel-inner" data-flipped={flipped ? 'true' : 'false'}>
        <div className="ci-module-panel-side ci-module-panel-front" aria-hidden={flipped}>
          <div className="ci-module-panel-meta">
            <span>MODULE {String(module.number).padStart(2, '0')}</span>
            <span>{module.contentStatus}</span>
          </div>
          <div className="ci-module-panel-heading">
            <span>{module.eyebrow}</span>
            <h3>{module.title}{module.secondaryHeading ? <small> / {module.secondaryHeading}</small> : null}</h3>
            <p>{module.description}</p>
          </div>
          <div className="ci-module-topic-block">
            <span className="ci-module-section-label">SYLLABUS TOPICS</span>
            <div className="ci-module-topic-list">
              {module.topics.slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}
            </div>
          </div>
          <div className="ci-module-count-row">
            <span><b>{module.topicCount}</b> TOPICS</span>
            <span><b>{questionCounts.fiveMark}</b> 5M SOURCES</span>
            <span><b>{questionCounts.tenMark}</b> 10M ANSWERS</span>
          </div>
          <div className="ci-module-panel-hint"><Sparkles size={12} /> ROTATE TO EXPLORE QUESTION PREVIEW</div>
        </div>

        <div className="ci-module-panel-side ci-module-panel-back" aria-hidden={!flipped}>
          <div className="ci-module-panel-meta">
            <span>CONTENT PREVIEW / {question?.code || 'SYLLABUS'}</span>
            <span>{question?.marks ? question.marks + '-MARK' : 'MODULE'}</span>
          </div>
          {question ? (
            <>
              <div className="ci-module-question">
                <span className="ci-module-section-label">REPRESENTATIVE QUESTION</span>
                <h4>{question.title}</h4>
                <p>{question.text}</p>
              </div>
              {question.answerPreview ? (
                <blockquote className="ci-module-answer-preview">
                  <span>ANSWER PREVIEW{question.reviewStatus.includes('draft') ? ' · DRAFT SOURCE' : ''}</span>
                  <p>{question.answerPreview}</p>
                </blockquote>
              ) : null}
            </>
          ) : (
            <div className="ci-module-question">
              <span className="ci-module-section-label">SYLLABUS PREVIEW</span>
              <h4>{module.title}</h4>
              <p>{module.topics.slice(0, 4).join(' · ')}</p>
            </div>
          )}
          {DiagramComponent ? (
            <div className="ci-module-diagram-preview">
              <div className="ci-module-diagram-heading"><span>EXISTING STUDY DIAGRAM</span><b>{diagram.title}</b></div>
              <DgCtx.Provider value={'startup-module-' + module.number}>
                <div className="ci-module-diagram-art"><DiagramComponent /></div>
              </DgCtx.Provider>
              <small>{module.diagramPreview.caption}</small>
            </div>
          ) : null}
          <div className="ci-module-panel-hint"><Layers3 size={12} /> VERIFIED PROJECT CONTENT · NO PLACEHOLDERS</div>
        </div>
      </div>
    </article>
  );
}

function ModuleShowcase({ progress, reducedMotion, showcaseData }) {
  const { modules, timeline, diagrams, DgCtx } = showcaseData;
  const activeIndex = getActiveShowcaseIndex(progress, timeline);
  const finalComposition = progress >= 81;
  const activeModule = modules[activeIndex];
  const activeStage = timeline[activeIndex];
  const flipAt = activeStage.start + (activeStage.end - activeStage.start) * 0.52;
  const flipped = !finalComposition && progress >= flipAt;
  const rotation = MODULE_CUBE_ROTATIONS[activeIndex];

  return (
    <div
      className="ci-module-showcase"
      data-active-module={activeModule.number}
      data-final={finalComposition ? 'true' : 'false'}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      aria-label="Five-module CNR learning content showcase"
    >
      <div className="ci-module-showcase-heading">
        <span><i /> LIVE CURRICULUM PREVIEW</span>
        <b>{finalComposition ? '05 / 05 MODULES' : 'MODULE ' + String(activeModule.number).padStart(2, '0') + ' / 05'}</b>
      </div>
      <div className="ci-module-cube-viewport">
        <div
          className="ci-module-cube"
          style={{
            '--cube-rotate-x': (finalComposition ? -18 : rotation.x) + 'deg',
            '--cube-rotate-y': (finalComposition ? 26 : rotation.y) + 'deg',
          }}
        >
          {modules.map((module, index) => (
            <ModuleCubeFace
              key={module.number}
              module={module}
              face={MODULE_FACE_NAMES[index]}
              active={!finalComposition && index === activeIndex}
              flipped={index === activeIndex && flipped}
              diagrams={diagrams}
              DgCtx={DgCtx}
            />
          ))}
          <div className="ci-cube-face ci-cube-face--bottom" aria-hidden="true">
            <strong>CNR-IA-2</strong><span>CONSERVATION & NATURAL RESOURCES</span><b>21CV654 / LEARNING CORE</b>
          </div>
        </div>
      </div>
      <div className="ci-module-constellation" aria-label="All five modules assembled">
        {modules.map((module) => (
          <div className="ci-module-constellation-card" key={module.number}>
            <span>MODULE {String(module.number).padStart(2, '0')}</span>
            <strong>{module.title}</strong>
            <small>{module.topicCount} TOPICS · {module.questionCounts.total} QUESTIONS</small>
          </div>
        ))}
      </div>
      <div className="ci-module-showcase-footer">
        <span>{finalComposition ? 'FIVE MODULES SYNCHRONIZED' : activeModule.eyebrow}</span>
        <b>{finalComposition ? 'CONTENT SYSTEM ONLINE' : activeModule.questionCounts.total + ' QUESTION RECORDS INDEXED'}</b>
      </div>
    </div>
  );
}

export function getStartupStatus(progress) {
  if (progress >= 100) return 'System Ready – Welcome to CNR-IA-2';
  if (progress >= 89) return 'Finalizing Learning Environment';
  if (progress >= 76) return 'Initializing Study Tools';
  if (progress >= 61) return 'Preparing Structural Diagrams';
  if (progress >= 46) return 'Synchronizing Answer Database';
  if (progress >= 31) return 'Preparing VTU Question Papers';
  if (progress >= 16) return 'Loading Academic Resources';
  return 'Initializing ExamPrep Environment';
}

class StartupErrorBoundary extends Component {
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

function StructuralFramework({ progress, reducedMotion, showcaseData }) {
  const nodes = [
    [112, 148], [250, 148], [390, 148], [528, 148],
    [112, 286], [250, 286], [390, 286], [528, 286],
    [112, 424], [250, 424], [390, 424], [528, 424],
  ];
  const connections = [
    [0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7],
    [8, 9], [9, 10], [10, 11], [0, 4], [1, 5], [2, 6],
    [3, 7], [4, 8], [5, 9], [6, 10], [7, 11],
    [0, 5], [1, 4], [1, 6], [2, 5], [2, 7], [3, 6],
    [4, 9], [5, 8], [5, 10], [6, 9], [6, 11], [7, 10],
  ];
  const phase = Math.min(4, Math.floor(Math.max(0, progress - 1) / 20));
  const phases = [
    'BLUEPRINT INITIALIZATION',
    'FOUNDATION CONSTRUCTION',
    'STRUCTURAL FRAME ASSEMBLY',
    'NETWORK INTEGRATION',
    'STRUCTURE FINALIZATION',
  ];

  return (
    <div className="ci-structure-stage" data-phase={phase} data-progress={progress} data-reduced-motion={reducedMotion ? 'true' : 'false'} style={{ '--camera-scale': 1.06 - progress / 100 * 0.06 }}>
      <div className="ci-blueprint-grid" />
      <div className="ci-blueprint-glow" />
      <div className="ci-earth-backdrop" aria-hidden="true">
        <div className="ci-earth-backdrop-aura" />
        <div className="ci-earth-backdrop-orbit ci-earth-backdrop-orbit--outer"><i /></div>
        <div className="ci-earth-backdrop-orbit ci-earth-backdrop-orbit--inner"><i /></div>
        <svg className="ci-earth-backdrop-art" viewBox="0 0 420 420" focusable="false">
          <defs>
            <radialGradient id="ci-orbit-ocean" cx="32%" cy="25%" r="78%">
              <stop offset="0" stopColor="var(--cyber-tertiary)" stopOpacity=".9" />
              <stop offset=".45" stopColor="var(--cyber-accent)" />
              <stop offset="1" stopColor="var(--bg-secondary)" />
            </radialGradient>
            <linearGradient id="ci-orbit-land" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--cyber-tertiary)" /><stop offset="1" stopColor="var(--cyber-accent)" />
            </linearGradient>
            <linearGradient id="ci-orbit-night" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--bg-primary)" stopOpacity="0" /><stop offset="1" stopColor="var(--bg-primary)" stopOpacity=".68" />
            </linearGradient>
            <clipPath id="ci-orbit-clip"><circle cx="210" cy="210" r="148" /></clipPath>
          </defs>
          <circle cx="210" cy="210" r="158" fill="none" stroke="var(--cyber-accent)" strokeOpacity=".42" strokeWidth="3" />
          <g clipPath="url(#ci-orbit-clip)">
            <circle cx="210" cy="210" r="148" fill="url(#ci-orbit-ocean)" />
            <g fill="none" stroke="var(--text-primary)" strokeOpacity=".2">
              <ellipse cx="210" cy="210" rx="54" ry="148" /><ellipse cx="210" cy="210" rx="105" ry="148" />
              <ellipse cx="210" cy="210" rx="148" ry="52" /><ellipse cx="210" cy="210" rx="148" ry="102" />
              <path d="M62 210H358M210 62V358" />
            </g>
            <g fill="url(#ci-orbit-land)" stroke="var(--cyber-tertiary)" strokeOpacity=".55" strokeWidth="1.2">
              <path d="M91 119l17-21 25-8 17 9 7 18-11 13-4 18-18 9-8 22-17-4-8-19-17-8 5-17zM153 181l19-9 16 9 8 23-8 20-9 27-16 12-9-19-13-14 4-22-9-14zM210 105l19-15 28 5 18 17 24 6 13 19-12 14-21-5-11 15-19 2-11 20-17-8-5-21-18-12-9-20zM253 205l18-10 25 9 17 20-8 18-18 5-9 23-19-3-8-19-16-13zM319 293l18-9 14 12-8 19-17 7-13-12z" />
            </g>
            <path d="M210 62A148 148 0 0 1 210 358A148 148 0 0 0 210 62Z" fill="url(#ci-orbit-night)" />
            <path d="M73 168q48-26 87 3t87-2 100 8M74 249q49-18 91 5t89-1 101 3" fill="none" stroke="var(--text-primary)" strokeOpacity=".25" strokeWidth="5" strokeLinecap="round" />
          </g>
          <circle cx="210" cy="210" r="148" fill="none" stroke="var(--cyber-accent)" strokeOpacity=".78" strokeWidth="1.5" />
          <path d="M101 111A148 148 0 0 1 319 111" fill="none" stroke="var(--text-primary)" strokeOpacity=".8" strokeWidth="2" />
        </svg>
        <span className="ci-earth-backdrop-label">EARTH / BIOSPHERE NETWORK</span>
      </div>
      <div className="ci-structure-topline"><span>STRUCTURAL ANALYSIS / 01</span><span>FRAME MODEL · LIVE</span></div>
      <div className="ci-phase-readout"><i />{phases[phase]}<b>{String(phase + 1).padStart(2, '0')} / 05</b></div>

      <svg className="ci-structure-art" viewBox="0 0 640 540" role="presentation" focusable="false" aria-hidden="true">
        <defs>
          <linearGradient id="ci-frame-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--cyber-accent)" />
            <stop offset=".52" stopColor="var(--cyber-tertiary)" />
            <stop offset="1" stopColor="var(--cyber-secondary)" />
          </linearGradient>
          <linearGradient id="ci-slab-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--cyber-accent)" stopOpacity=".24" />
            <stop offset="1" stopColor="var(--cyber-secondary)" stopOpacity=".06" />
          </linearGradient>
          <linearGradient id="ci-sweep-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--cyber-accent)" stopOpacity="0" />
            <stop offset=".48" stopColor="var(--text-primary)" stopOpacity=".95" />
            <stop offset="1" stopColor="var(--cyber-secondary)" stopOpacity="0" />
          </linearGradient>
          <filter id="ci-frame-glow"><feGaussianBlur stdDeviation="5" /></filter>
        </defs>

        <g className="ci-structure-guides" fill="none" stroke="var(--cyber-accent)" strokeWidth="1">
          {Array.from({ length: 9 }, (_, index) => <path key={'v' + index} d={`M${54 + index * 66} 54 V484`} />)}
          {[92, 178, 264, 350, 436].map((y) => <path key={y} d={`M42 ${y} H598`} />)}
          <path d="M320 34V508M78 270H562" strokeDasharray="3 9" />
        </g>
        <g className="ci-blueprint-measurements" fill="none" stroke="var(--cyber-secondary)" strokeWidth="1.1" strokeDasharray="4 6">
          <path d="M78 148V424M562 148V424M112 468H528M320 56V500" />
          <path d="M70 148H86M70 424H86M554 148H570M554 424H570M112 460V476M528 460V476" />
          <path d="M112 122H528M112 116V130M528 116V130" />
        </g>
        <g className="ci-foundation">
          <path d="M82 424L320 510 558 424 320 338Z" fill="url(#ci-slab-glass)" stroke="url(#ci-frame-metal)" strokeWidth="3" />
          <path d="M112 424L320 468 528 424M112 424V444L320 526 528 444V424" fill="none" stroke="var(--cyber-accent)" strokeWidth="2" />
          <path d="M112 424L112 454M250 472V496M390 472V496M528 424V454" stroke="var(--cyber-secondary)" strokeWidth="4" strokeLinecap="round" />
          <path d="M96 438L112 444 128 438M234 482L250 488 266 482M374 482L390 488 406 482M512 438L528 444 544 438" fill="none" stroke="var(--cyber-accent)" strokeWidth="2" />
        </g>
        <g className="ci-floor-plates" fill="url(#ci-slab-glass)" stroke="var(--cyber-accent)" strokeOpacity=".66" strokeWidth="1.6">
          <path d="M112 148L320 66 528 148 320 230Z" />
          <path d="M112 286L320 204 528 286 320 368Z" />
          <path d="M112 424L320 342 528 424 320 506Z" opacity=".5" />
          <path d="M112 148L112 286L320 368L320 230Z" opacity=".2" />
          <path d="M528 148L528 286L320 368L320 230Z" opacity=".28" />
        </g>
        <g className="ci-frame-beams" fill="none" stroke="url(#ci-frame-metal)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M112 424V148L320 66 528 148V424" />
          <path d="M112 286H528M112 148H528M112 424H528" />
          <path d="M250 94V472M390 94V472" />
          <path d="M112 148L250 286 390 148 528 286" />
          <path d="M112 286L250 424 390 286 528 424" />
          <path d="M250 94L320 66 390 94" strokeWidth="3" />
        </g>
        <g className="ci-bracing" fill="none" stroke="var(--cyber-secondary)" strokeWidth="2.6" strokeLinecap="round">
          <path d="M112 148L250 148 112 286M250 148L390 286 528 148M390 148L528 286 390 286" />
          <path d="M112 286L250 286 112 424M250 286L390 424 528 286M390 286L528 424 390 424" />
          <path d="M250 148L390 286M390 148L250 286M250 286L390 424M390 286L250 424" strokeWidth="2" opacity=".72" />
        </g>
        <g className="ci-structure-shadow" fill="none" stroke="var(--cyber-accent)" strokeWidth="13" opacity=".16" filter="url(#ci-frame-glow)">
          <path d="M112 424V148L320 66 528 148V424M112 286H528M112 148H528M250 94V472M390 94V472" />
        </g>
        <g className="ci-technical-orbits" fill="none" stroke="var(--cyber-secondary)" strokeWidth="1.2" strokeDasharray="3 8">
          <ellipse cx="320" cy="284" rx="276" ry="92" transform="rotate(-18 320 284)" />
          <ellipse cx="320" cy="284" rx="258" ry="112" transform="rotate(24 320 284)" />
          <path d="M44 284Q320 18 596 284Q320 522 44 284Z" opacity=".4" />
        </g>
        <g className="ci-box-system" aria-hidden="true">
          <g className="ci-box-connectors">
            <path className="ci-box-connector" d="M184 218H320M320 218H456M184 356H320M320 356H456M184 218V356M320 218V356M456 218V356" />
            <path className="ci-box-connector ci-box-connector--diagonal" d="M184 218L320 356M456 218L320 356M184 356L320 218M456 356L320 218" />
          </g>
          <g className="ci-box-unit ci-box-unit--a" transform="translate(184 218)">
            <path className="ci-box-glass" d="M-38 -22H22L38 -12V28H-22L-38 18Z" />
            <path className="ci-box-edge" d="M-38 -22L-22 -32H38L22 -22M22 -22L38 -12M-22 -32V8L-38 18M-22 8H38V-12M-22 8L-22 28M38 -12V28" />
            <path className="ci-box-detail" d="M-10 -18V-2H12V-18M-10 -2L0 4L12 -2" />
          </g>
          <g className="ci-box-unit ci-box-unit--b" transform="translate(320 218)">
            <path className="ci-box-glass" d="M-30 -18H30L42 -8V26H-18L-30 16Z" />
            <path className="ci-box-edge" d="M-30 -18L-18 -28H42L30 -18M30 -18L42 -8M-18 -28V6L-30 16M-18 6H42V-8M-18 6V26M42 -8V26" />
            <path className="ci-box-detail" d="M-6 -14V-1H18V-14" />
          </g>
          <g className="ci-box-unit ci-box-unit--c" transform="translate(456 218)">
            <path className="ci-box-glass" d="M-38 -22H22L38 -12V28H-22L-38 18Z" />
            <path className="ci-box-edge" d="M-38 -22L-22 -32H38L22 -22M22 -22L38 -12M-22 -32V8L-38 18M-22 8H38V-12M-22 8V28M38 -12V28" />
            <path className="ci-box-detail" d="M-10 -18V-2H12V-18" />
          </g>
          <g className="ci-box-unit ci-box-unit--d" transform="translate(184 356)">
            <path className="ci-box-glass" d="M-30 -18H30L42 -8V26H-18L-30 16Z" />
            <path className="ci-box-edge" d="M-30 -18L-18 -28H42L30 -18M30 -18L42 -8M-18 -28V6L-30 16M-18 6H42V-8M-18 6V26M42 -8V26" />
            <path className="ci-box-detail" d="M-6 -14V-1H18V-14" />
          </g>
          <g className="ci-box-unit ci-box-unit--e" transform="translate(320 356)">
            <path className="ci-box-glass" d="M-38 -22H22L38 -12V28H-22L-38 18Z" />
            <path className="ci-box-edge" d="M-38 -22L-22 -32H38L22 -22M22 -22L38 -12M-22 -32V8L-38 18M-22 8H38V-12M-22 8V28M38 -12V28" />
            <path className="ci-box-detail" d="M-10 -18V-2H12V-18" />
          </g>
          <g className="ci-box-unit ci-box-unit--f" transform="translate(456 356)">
            <path className="ci-box-glass" d="M-30 -18H30L42 -8V26H-18L-30 16Z" />
            <path className="ci-box-edge" d="M-30 -18L-18 -28H42L30 -18M30 -18L42 -8M-18 -28V6L-30 16M-18 6H42V-8M-18 6V26M42 -8V26" />
            <path className="ci-box-detail" d="M-6 -14V-1H18V-14" />
          </g>
          <g className="ci-box-junctions">
            {[[184,218],[320,218],[456,218],[184,356],[320,356],[456,356],[320,287]].map(([x,y], index) => (
              <circle key={index} cx={x} cy={y} r={index === 6 ? 4 : 3} />
            ))}
          </g>
        </g>
        <g className="ci-network-layer">
          {connections.map(([from, to], index) => {
            const [x1, y1] = nodes[from];
            const [x2, y2] = nodes[to];
            return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} style={{ '--signal-delay': (index % 9) * -0.31 + 's' }} />;
          })}
        </g>
        <g className="ci-network-mesh" aria-hidden="true">
          <g className="ci-network-mesh-links">
            {NETWORK_CONNECTIONS.map(([from, to], index) => {
              const start = NETWORK_NODES[from];
              const end = NETWORK_NODES[to];
              return (
                <line
                  key={'link-' + index}
                  className="ci-network-link"
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  pathLength="1"
                  style={{ '--link-delay': (index * 0.012) + 's' }}
                />
              );
            })}
          </g>
          <g className="ci-network-mesh-signals">
            {NETWORK_CONNECTIONS.map(([from, to], index) => {
              const start = NETWORK_NODES[from];
              const end = NETWORK_NODES[to];
              return (
                <line
                  key={'signal-' + index}
                  className="ci-network-signal"
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  pathLength="1"
                  style={{ '--signal-start-delay': (index * 0.012 + 1.15) + 's' }}
                />
              );
            })}
          </g>
          <g className="ci-network-mesh-nodes">
            {NETWORK_NODES.map((node, index) => (
              <circle
                key={'node-' + index}
                className={'ci-network-node ci-network-node--' + node.tier}
                cx={node.x}
                cy={node.y}
                r={node.radius}
                style={{ '--node-delay': (index * 0.018) + 's' }}
              />
            ))}
          </g>
        </g>
        <g className="ci-structure-joints">
          {nodes.map(([x, y], index) => <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 6 : 4.5} />)}
          <circle cx="320" cy="66" r="7" /><circle cx="320" cy="510" r="6" />
        </g>
        <g className="ci-joint-rings">
          <circle cx="250" cy="286" r="12" /><circle cx="390" cy="286" r="12" />
          <circle cx="320" cy="66" r="10" /><circle cx="320" cy="510" r="10" />
        </g>
        <g className="ci-technical-particles" fill="var(--cyber-accent)">
          {[[72,190],[566,206],[164,78],[474,82],[78,370],[558,370],[320,38],[320,486],[206,518],[434,518]].map(([x,y], index) => (
            <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 2.6 : 1.7} style={{ '--particle-delay': (index * -0.47) + 's' }} />
          ))}
        </g>
        <path className="ci-final-light-sweep" d="M38 404L320 294 602 184" fill="none" stroke="url(#ci-sweep-gradient)" strokeWidth="12" strokeLinecap="round" />
        <g className="ci-structure-labels" fill="var(--text-secondary)" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
          <text x="38" y="140">GRID A</text><text x="538" y="140">GRID B</text>
          <text x="38" y="446">BASE / 00</text><text x="454" y="488">ELEVATION +03</text>
          <text x="264" y="48">LOAD 01 / CORE</text>
        </g>
      </svg>
      {showcaseData ? <ModuleShowcase progress={progress} reducedMotion={reducedMotion} showcaseData={showcaseData} /> : null}
      <div className="ci-structure-callout ci-structure-callout--left"><span>LOAD PATH</span><strong>CONNECTED</strong></div>
      <div className="ci-structure-callout ci-structure-callout--right"><span>FRAME NODES</span><strong>12 ACTIVE</strong></div>
      <div className="ci-structure-caption">
        <span>ENGINEERING BLUEPRINT / CNR-IA-2</span>
        <strong>{phase === 4 ? 'Infrastructure synchronized.' : 'Building the learning framework.'}</strong>
      </div>
    </div>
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

  // Load the curriculum catalogue and SVG diagrams as separate chunks so the
  // app's initial JavaScript bundle does not absorb every answer/diagram file.
  // The readiness signal waits for these real preview assets before completion.
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      import('../data/startupShowcase.js'),
      import('../diagrams/index.js'),
      import('../diagrams/kit.jsx'),
    ]).then(([data, registry, diagramKit]) => {
      if (cancelled) return;
      setShowcaseData({
        modules: data.STARTUP_SHOWCASE_MODULES,
        timeline: data.STARTUP_SHOWCASE_TIMELINE,
        diagrams: registry.DIAGRAMS,
        DgCtx: diagramKit.DgCtx,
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

  // A single frame-paced clock advances one integer at a time over the full
  // 20-second intro. Early app readiness never shortens the presentation; if
  // initialization is still pending at 99%, the loader waits there until ready.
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

  const status = error
    ? 'Initialization failed'
    : getStartupStatus(progress);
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
          className={'cinematic-intro' + (leaving ? ' is-leaving' : '') + (reducedMotion ? ' is-reduced-motion' : '') + (completed ? ' is-complete' : '') + (skipRequested ? ' is-skip-pending' : '')}
          role="region"
          aria-label="CNR-IA-2 system initialization"
          aria-busy={!completed && !error}
        >
          <div className="cinematic-intro-atmosphere" aria-hidden="true" />
          <header className="cinematic-intro-header">
            <a className="cinematic-intro-brand" href="#/" aria-label="CNR-IA-2 home">
              <span className="cinematic-intro-brand-mark"><Leaf size={19} /></span>
              <span><strong>CNR-IA-2</strong><small>CONSERVATION & NATURAL RESOURCES</small></span>
            </a>
            <div className="cinematic-intro-course"><span className="ci-live-dot" /> VTU EXAMPREP ENGINE <i /> 21CV654</div>
            {!error ? (
              <button
                type="button"
                className="cinematic-intro-skip"
                onClick={skipIntro}
                disabled={skipRequested}
                aria-label={skipRequested ? 'Intro skipped; waiting for application initialization' : 'Skip Intro'}
              >
                Skip Intro
              </button>
            ) : null}
          </header>

          <main className="cinematic-intro-main">
            <div className="cinematic-intro-copy">
              <span className="cinematic-intro-kicker"><span className="ci-kicker-line" /> INITIALIZING EXAMPREP</span>
              <h1>Your learning universe is <em>coming online.</em></h1>
              <p className="cinematic-intro-subtitle">A focused command environment for your VTU Conservation of Natural Resources journey.</p>

              <div className={'ci-system-state' + (completed ? ' is-ready' : '')} aria-live="polite">
                <div className="ci-state-icon"><Activity size={17} /></div>
                <div className="ci-state-copy">
                  <span>{error ? 'INITIALIZATION ERROR' : completed ? 'ENVIRONMENT STATUS' : 'INITIALIZATION STATUS'}</span>
                  <strong>{status}</strong>
                  <small>{statusDetail}</small>
                </div>
                <span className={'ci-state-indicator' + (completed ? ' is-ready' : '')} />
              </div>

              {error ? (
                <div className="ci-error-panel" role="alert">
                  <strong>We couldn’t start ExamPrep.</strong>
                  <p>Your study data has not been changed. Retry the startup process to recover the learning workspace.</p>
                  <button type="button" className="ci-retry-button" onClick={retryInitialization}>Retry initialization</button>
                </div>
              ) : (
                <div className="cinematic-progress-panel">
                  <div className="cinematic-progress-heading">
                    <span>Workspace initialization</span>
                    <strong className="cinematic-percentage" aria-live="off"><span className="ci-counter-value" key={progress}>{String(progress).padStart(2, '0')}</span><span>%</span></strong>
                  </div>
                  <div
                    className="cinematic-progress-track"
                    role="progressbar"
                    aria-label="Application initialization progress"
                    aria-valuemin={1}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                    aria-valuetext={progress + '% — ' + status}
                  >
                    <span className="cinematic-progress-fill" style={{ width: progress + '%' }} />
                  </div>
                  <div className="ci-progress-meta">
                    <span>{completed ? 'SYSTEM READY' : appReady ? 'APP READY · FINISHING PRESENTATION' : 'INITIALIZING CORE SYSTEMS'}</span>
                    <span>{String(progress).padStart(2, '0')}% {completed ? '· COMPLETE' : '· IN PROGRESS'}</span>
                  </div>
                </div>
              )}

              <div className="ci-module-grid" aria-label="Learning systems">
                {SYSTEM_MODULES.map(({ label, Icon }) => (
                  <div className="ci-module-chip" key={label}>
                    <Icon size={15} /><span>{label}</span><i className={completed ? 'is-ready' : ''} />
                  </div>
                ))}
              </div>
            </div>

            <div className="ci-visual-column">
              <StructuralFramework progress={progress} reducedMotion={reducedMotion} showcaseData={showcaseData} />
              <div className="ci-telemetry-row">
                <div><span>CORE</span><strong>{completed ? 'ONLINE' : error ? 'RECOVERY' : 'STARTING'}</strong></div>
                <div><span>DATABASE</span><strong>{completed ? 'AVAILABLE' : error ? 'RETRY' : 'CONNECTING'}</strong></div>
                <div><span>INTERFACE</span><strong>{completed ? 'READY' : error ? 'BLOCKED' : 'MOUNTING'}</strong></div>
              </div>
            </div>
          </main>

          <footer className="cinematic-intro-footer">
            <span>LAND <i /> WATER <i /> AIR <i /> BIODIVERSITY <i /> CLIMATE</span>
            <span>BUILT FOR VTU LEARNING <b>·</b> CNR-IA-2</span>
          </footer>
        </section>
      )}
    </>
  );
}
