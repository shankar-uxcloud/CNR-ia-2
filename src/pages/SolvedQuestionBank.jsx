import { useEffect, useMemo, useState } from 'react';
import {
  Search, Bookmark, BookmarkCheck, CheckCircle2, Circle, ChevronLeft, ChevronRight,
  BookOpenText, Sparkles, Network, Filter, ListChecks, ArrowUp, GraduationCap, ListTree,
} from 'lucide-react';
import { SOLVED_BANK_MODULES, SOLVED_BANK_QUESTIONS } from '../data/solvedQuestionBank';
import { FIVE_MARK_PAPER_ANSWERS } from '../data/answers5';
import { getSolvedBankSupplementaryAnswer } from '../data/solvedQuestionBankAnswers';
import { StructuredSectionCard } from '../components/AnswerPresentation';
import { Blocks } from '../components/Blocks';
import { useStudy } from '../lib/study';

const EXISTING_ANSWER_BY_KEY = {
  'land-conservation': 'june-july-2026-q1a',
  'soil-importance': 'june-july-2026-q1b',
  'soil-degradation-food': 'june-july-2026-q2a',
  'sustainable-land-use': 'june-july-2026-q2b',
  'water-deficit-surplus': 'june-july-2026-q3a',
  'global-water-distribution': 'june-july-2026-q3b',
  'inter-basin-transfer': 'june-july-2026-q3b',
  'peninsular-river-linking': 'june-july-2026-q4a',
  'seawater-ingress': 'june-july-2026-q4b',
  'air-pollution-classification': 'june-july-2026-q5a',
  'air-health': 'june-july-2026-q5b',
  'air-control-equipment': 'june-july-2026-q6a',
  'ozone-depletion': 'june-july-2026-q6b',
  'biodiversity-importance': 'june-july-2026-q7a',
  'ecological-restoration': 'june-july-2026-q7b',
  'ecosystem-components': 'june-july-2026-q8a',
  'global-warming-effects': 'june-july-2026-q9a',
  'global-warming-causes': 'june-july-2026-q9a',
  'climate-biodiversity': 'june-july-2026-q9b',
  'eia-stages': 'june-july-2026-q10a',
  'hydropower-eia-clearance': 'june-july-2026-q10a',
  'eia-project-categories': 'june-july-2026-q10a',
  'environmental-clearance-projects': 'june-july-2026-q10a',
  'thermal-plant-eia': 'june-july-2026-q10b',
  'thermal-plant-impact': 'june-july-2026-q10b',
};
const EXISTING_ANSWERS = new Map(FIVE_MARK_PAPER_ANSWERS.map((item) => [item.id, item]));

function makeSections(question) {
  const supplementary = getSolvedBankSupplementaryAnswer(question.answerKey);
  if (supplementary) return {
    intro: supplementary.intro,
    sections: supplementary.sections.map((section, index) => ({
      id: `section-${index + 1}`, title: section.title,
      blocks: [{ type: 'list', ordered: false, items: section.points }],
    })),
    flow: supplementary.flow || [],
    status: supplementary.status || 'source-aligned',
    reason: supplementary.status === 'supplementary' ? 'Supplementary explanation: this topic is not fully developed in the supplied module notes.' : null,
    origin: 'module-answer',
  };
  const existingId = EXISTING_ANSWER_BY_KEY[question.answerKey];
  const existing = existingId ? EXISTING_ANSWERS.get(existingId) : null;
  if (existing?.answer?.length) return { sections: existing.answer, intro: null, flow: [], status: existing.reviewStatus || 'needs-review', reason: existing.reviewReason || null, origin: 'repository-answer' };
  return {
    sections: [{ id: 'answer', title: 'Answer development', blocks: [{ type: 'p', text: 'This question is part of the verified original question-bank inventory. Its full answer is being assembled from the corresponding module notes and verified references.' }] }],
    intro: null, flow: [], status: 'needs-review', reason: 'Answer content requires module-source review.', origin: 'review-needed',
  };
}

function SolvedBankPresentationSwitch({ value, onChange }) {
  const options = [
    { id: 'original', label: 'Original' },
    { id: 'structured', label: 'Structured' },
    { id: 'diagrammatic', label: 'Diagrammatic' },
  ];
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-sunk px-4 py-3 sm:px-5" role="group" aria-label="Choose answer presentation">
      <div className="flex items-center gap-2 text-sm font-bold text-ink">
        {value === 'diagrammatic' ? <Network size={18} className="text-brand" aria-hidden="true" /> : <ListTree size={18} className="text-brand" aria-hidden="true" />}
        <span>Answer presentation</span>
      </div>
      <div className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-panel p-1" role="group" aria-label="Presentation mode">
        {options.map((option) => <button key={option.id} type="button" onClick={() => onChange(option.id)} aria-pressed={value === option.id}
          className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:px-4 sm:text-sm ${value === option.id ? 'bg-brand/12 text-brand' : 'text-mute hover:text-ink'}`}>{option.label}</button>)}
      </div>
    </div>
  );
}

function FlowDiagram({ steps }) {
  if (!steps?.length) return null;
  return (
    <div className="my-5 rounded-2xl border border-brand/25 bg-brand/5 p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.14em] text-brand">
        <Network size={16} aria-hidden="true" /> Concept flow / diagram guide
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <div className="max-w-[220px] rounded-xl border border-line bg-panel px-3 py-2 text-sm font-semibold text-ink shadow-soft">{step}</div>
            {index < steps.length - 1 && <span className="text-lg font-bold text-brand" aria-hidden="true">→</span>}
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-mute">Redraw this sequence as labelled boxes and arrows in the examination wherever a flow diagram is requested.</p>
    </div>
  );
}

function AnswerBody({ question, presentation }) {
  const data = useMemo(() => makeSections(question), [question]);
  return (
    <div className="space-y-4">
      {data.intro && <p className="text-[15px] leading-8 text-ink">{data.intro}</p>}
      {presentation === 'original' && data.sections.map((section) => (
        <section key={section.id} className="answer-content-section">
          <h3 className="mb-2 text-base font-extrabold text-ink">{section.title}</h3>
          <div className="space-y-3 text-[15px] leading-8 text-ink"><Blocks blocks={section.blocks} /></div>
        </section>
      ))}
      {presentation === 'structured' && data.sections.map((section, index) => (
        <StructuredSectionCard key={section.id} number={index + 1} title={section.title}>
          <div className="space-y-3 text-[15px] leading-8 text-ink"><Blocks blocks={section.blocks} /></div>
        </StructuredSectionCard>
      ))}
      {presentation === 'diagrammatic' && (
        <>
          <FlowDiagram steps={data.flow} />
          <p className="rounded-xl border border-brand/20 bg-brand/5 px-4 py-3 text-sm leading-relaxed text-ink">Diagram-first view: topic-specific illustrations are placed before the full written explanation so you can study the labels, follow the arrows, and then read how each component works.</p>
          {data.sections.map((section, index) => (
            <StructuredSectionCard key={section.id} number={index + 1} title={section.title}>
              <div className="space-y-3 text-[15px] leading-8 text-ink"><Blocks blocks={[...section.blocks.filter((block) => block.type === 'diagram'), ...section.blocks.filter((block) => block.type !== 'diagram')]} /></div>
            </StructuredSectionCard>
          ))}
        </>
      )}
      {data.reason && (
        <aside className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm leading-relaxed text-ink">
          <strong className="mr-1">Source note:</strong>{data.reason}
        </aside>
      )}
      <div className="text-xs text-mute">
        {data.status === 'source-verified' ? 'Answer content: source-verified in the existing repository answer set.' :
          data.status === 'source-aligned' ? 'Answer content: aligned to the repository module notes.' :
          data.status === 'supplementary' ? 'Answer content: supplementary material; not attributed to the supplied notes.' :
          'Answer content: requires additional academic review.'}
      </div>
    </div>
  );
}

export default function SolvedQuestionBank() {
  const study = useStudy();
  const [moduleId, setModuleId] = useState(1);
  const [selectedId, setSelectedId] = useState(SOLVED_BANK_QUESTIONS[0]?.id || '');
  const [presentation, setPresentation] = useState('original');
  const [search, setSearch] = useState('');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const moduleQuestions = useMemo(() => SOLVED_BANK_QUESTIONS.filter((item) => item.module === moduleId), [moduleId]);
  const filteredQuestions = useMemo(() => moduleQuestions.filter((item) => {
    const query = search.trim().toLowerCase();
    const matches = !query || item.question.toLowerCase().includes(query) || item.answerKey.toLowerCase().includes(query);
    return matches && (!bookmarksOnly || study.isMarked(item.id));
  }), [moduleQuestions, search, bookmarksOnly, study]);
  const selectedQuestion = filteredQuestions.find((item) => item.id === selectedId) || filteredQuestions[0] || null;
  const selectedIndex = selectedQuestion ? moduleQuestions.findIndex((item) => item.id === selectedQuestion.id) : -1;
  const completedCount = SOLVED_BANK_QUESTIONS.filter((item) => study.isDone(item.id)).length;
  const bookmarkedCount = SOLVED_BANK_QUESTIONS.filter((item) => study.isMarked(item.id)).length;

  useEffect(() => {
    if (filteredQuestions.length && !filteredQuestions.some((item) => item.id === selectedId)) {
      setSelectedId(filteredQuestions[0].id);
    }
  }, [filteredQuestions, selectedId]);
  useEffect(() => {
    const update = () => {
      const root = document.documentElement;
      const range = root.scrollHeight - window.innerHeight;
      setReadingProgress(range > 0 ? Math.min(100, Math.max(0, Math.round(window.scrollY / range * 100))) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const selectQuestion = (item) => {
    setSelectedId(item.id);
    setPresentation('original');
    study.visit(item.id);
    document.getElementById('solved-answer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const moveQuestion = (direction) => {
    const next = moduleQuestions[selectedIndex + direction];
    if (next) selectQuestion(next);
  };

  return (
    <div className="mx-auto max-w-[1500px] space-y-6 px-3 pb-16 sm:px-5 lg:px-7">
      <div className="fixed left-0 right-0 top-0 z-[60] h-1 bg-line/40">
        <div className="h-full bg-gradient-to-r from-cyan-400 via-brand to-emerald-400 transition-[width]" style={{ width: `${readingProgress}%` }} />
      </div>
      <header className="relative overflow-hidden rounded-3xl border border-line bg-panel p-5 shadow-soft sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-brand">
            <GraduationCap size={16} /> BCV755B · VTU 2022 Scheme · VII Semester
          </div>
          <h1 className="max-w-4xl text-2xl font-black tracking-tight text-ink sm:text-3xl lg:text-4xl">Premium Solved Question Bank</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mute sm:text-base">Conservation of Natural Resources · Original questions retained with three selectable answer presentations for focused exam preparation.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['70', 'Independent questions'],
              ['210', 'Presentation views'],
              ['5', 'Complete modules'],
              [`${completedCount}/70`, 'Questions completed'],
            ].map(([value, label]) => <div key={label} className="rounded-2xl border border-line bg-sunk/80 p-3"><div className="text-2xl font-black tabular-nums text-ink">{value}</div><div className="mt-1 text-xs text-mute">{label}</div></div>)}
          </div>
        </div>
      </header>

      <section className="space-y-3" aria-label="Module selection">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-extrabold uppercase tracking-[.12em] text-mute">Choose a module</h2>
          <span className="text-xs tabular-nums text-mute">{bookmarkedCount} bookmarked</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {SOLVED_BANK_MODULES.map((module) => {
            const count = SOLVED_BANK_QUESTIONS.filter((item) => item.module === module.id).length;
            const done = SOLVED_BANK_QUESTIONS.filter((item) => item.module === module.id && study.isDone(item.id)).length;
            return <button key={module.id} type="button" onClick={() => setModuleId(module.id)} aria-pressed={moduleId === module.id}
              className={`rounded-2xl border p-4 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${moduleId === module.id ? 'border-brand/60 bg-brand/10 shadow-soft' : 'border-line bg-panel hover:border-brand/35'}`}>
              <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-widest text-brand">MODULE 0{module.id}</span><span className="text-xs text-mute">{done}/{count}</span></div>
              <div className="mt-2 text-sm font-bold leading-snug text-ink">{module.title}</div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${count ? done / count * 100 : 0}%` }} /></div>
              <div className="mt-2 text-xs text-mute">{count} questions · {module.count} source records</div>
            </button>;
          })}
        </div>
      </section>

      <section className="grid items-start gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="space-y-3 rounded-2xl border border-line bg-panel p-3 sm:p-4 xl:sticky xl:top-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold text-ink">Module {moduleId} questions</h2>
            <span className="text-xs text-mute">{filteredQuestions.length} shown</span>
          </div>
          <label className="flex items-center gap-2 rounded-xl border border-line bg-sunk px-3 py-2.5">
            <Search size={16} className="shrink-0 text-mute" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search this module…" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-mute" />
          </label>
          <button type="button" onClick={() => setBookmarksOnly((value) => !value)} aria-pressed={bookmarksOnly}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold ${bookmarksOnly ? 'border-brand/50 bg-brand/10 text-brand' : 'border-line text-mute hover:text-ink'}`}>
            <Filter size={15} /> {bookmarksOnly ? 'Showing bookmarks' : 'Filter bookmarks'}
          </button>
          <div className="max-h-[68vh] space-y-2 overflow-y-auto pr-1">
            {filteredQuestions.map((item) => {
              const active = selectedQuestion?.id === item.id;
              const done = study.isDone(item.id);
              const marked = study.isMarked(item.id);
              return <button key={item.id} type="button" onClick={() => selectQuestion(item)} aria-current={active ? 'true' : undefined}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${active ? 'border-brand/55 bg-brand/10' : 'border-line bg-sunk/50 hover:border-brand/30'}`}>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand">Q{item.number} · {item.marks} marks</span>
                  <span className="flex items-center gap-2">{marked && <BookmarkCheck size={14} className="text-brand" />}{done ? <CheckCircle2 size={15} className="text-emerald-500" /> : <Circle size={14} className="text-mute" />}</span>
                </div>
                <div className="line-clamp-3 text-sm font-medium leading-relaxed text-ink">{item.question}</div>
              </button>;
            })}
            {!filteredQuestions.length && <div className="rounded-xl border border-dashed border-line p-5 text-center text-sm text-mute">No questions match this search.</div>}
          </div>
        </aside>

        {selectedQuestion ? (
          <main id="solved-answer" className="min-w-0 space-y-4 scroll-mt-5">
            <div className="rounded-2xl border border-line bg-panel p-4 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-mute">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-brand">MODULE {selectedQuestion.module}</span>
                <span>{selectedQuestion.co}</span><span>·</span><span>{selectedQuestion.cognitiveLevel}</span><span>·</span><span>{selectedQuestion.marks} marks</span>
              </div>
              <h2 className="mt-4 text-xl font-extrabold leading-relaxed text-ink sm:text-2xl">{selectedQuestion.question}</h2>
              <div className="mt-3 flex flex-wrap gap-2">{selectedQuestion.examRefs.map((ref) => <span key={ref} className="rounded-lg border border-line bg-sunk px-2.5 py-1 text-xs text-mute">{ref}</span>)}</div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => study.toggleBookmark(selectedQuestion.id)} className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold text-ink hover:border-brand/40">
                  {study.isMarked(selectedQuestion.id) ? <BookmarkCheck size={16} className="text-brand" /> : <Bookmark size={16} />} {study.isMarked(selectedQuestion.id) ? 'Bookmarked' : 'Bookmark'}
                </button>
                <button type="button" onClick={() => study.toggleDone(selectedQuestion.id)} className="inline-flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold text-ink hover:border-brand/40">
                  <CheckCircle2 size={16} className={study.isDone(selectedQuestion.id) ? 'text-emerald-500' : 'text-mute'} /> {study.isDone(selectedQuestion.id) ? 'Completed' : 'Mark complete'}
                </button>
                <span className="ml-auto text-xs text-mute">Source PDF page {selectedQuestion.sourcePages.join(', ')}</span>
              </div>
            </div>

            <nav aria-label="On this answer" className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-panel px-3 py-3">
              <span className="mr-1 text-xs font-extrabold uppercase tracking-wider text-mute">On this page</span>
              <a href="#answer-presentation" className="rounded-lg px-2 py-1 text-xs font-semibold text-brand hover:bg-brand/10">Answer format</a>
              <a href="#answer-content" className="rounded-lg px-2 py-1 text-xs font-semibold text-brand hover:bg-brand/10">Answer</a>
              <a href="#answer-source" className="rounded-lg px-2 py-1 text-xs font-semibold text-brand hover:bg-brand/10">Source notes</a>
            </nav>

            <section id="answer-presentation" className="scroll-mt-5">
              <SolvedBankPresentationSwitch value={presentation} onChange={setPresentation} />
            </section>
            <section id="answer-content" className="rounded-2xl border border-line bg-panel p-4 sm:p-6 scroll-mt-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-lg font-extrabold text-ink"><BookOpenText size={19} className="text-brand" /> {presentation === 'original' ? 'Original answer format' : presentation === 'structured' ? 'Structured exam answer' : 'Diagrammatic answer format'}</h3>
                <span className="text-xs text-mute">Target: {selectedQuestion.marks} marks</span>
              </div>
              <AnswerBody question={selectedQuestion} presentation={presentation} />
            </section>
            <section id="answer-source" className="rounded-2xl border border-line bg-sunk/60 p-4 scroll-mt-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-ink"><ListChecks size={16} className="text-brand" /> Academic source and coverage</h3>
              <p className="text-sm leading-relaxed text-mute">Original question metadata is retained from the three-page BCV755B question-bank source. Answer content is drawn from the repository’s module answer records and notes; supplementary material is identified inside the answer instead of being attributed to the notes.</p>
              <p className="mt-2 text-xs text-mute">Exam references: {selectedQuestion.examRefs.join(' · ')} · CO: {selectedQuestion.co} · Cognitive level: {selectedQuestion.cognitiveLevel}</p>
            </section>
            <div className="flex items-center justify-between gap-3">
              <button type="button" disabled={selectedIndex <= 0} onClick={() => moveQuestion(-1)} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={16} /> Previous</button>
              <span className="text-xs tabular-nums text-mute">{selectedIndex + 1} / {moduleQuestions.length}</span>
              <button type="button" disabled={selectedIndex >= moduleQuestions.length - 1} onClick={() => moveQuestion(1)} className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-bold text-ink disabled:cursor-not-allowed disabled:opacity-40">Next <ChevronRight size={16} /></button>
            </div>
          </main>
        ) : <div className="rounded-2xl border border-line bg-panel p-8 text-center text-sm text-mute">Select a question to begin studying.</div>}
      </section>
      <div className="flex items-center justify-between text-xs text-mute"><span className="inline-flex items-center gap-1"><Sparkles size={13} /> Your bookmarks and completion are saved on this device.</span><span>Reading progress {readingProgress}%</span></div>
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-line bg-panel text-ink shadow-lg hover:border-brand/50" aria-label="Back to top"><ArrowUp size={18} /></button>
    </div>
  );
}
