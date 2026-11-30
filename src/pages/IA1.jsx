import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, Bookmark, Check, ChevronDown, Clipboard, Clock3, FileText, Printer, Search, ShieldAlert } from 'lucide-react';
import { useStudy } from '../lib/study';
import UniversalAnswerNavigation from '../components/UniversalAnswerNavigation';
import { IA1_GROUPS, IA1_META, IA1_QUESTIONS, IA1_SOURCE_GAPS } from '../data/internals/ia1';

const FORMATS = [
  { value: '2', label: '2 Marks', hint: 'Quick revision' },
  { value: '5', label: '5 Marks', hint: 'IA answer' },
  { value: '10', label: '10 Marks', hint: 'Detailed study' },
];

function SourceLine({ question }) {
  return <div className="mt-3 rounded-xl border border-line bg-sunk px-3 py-2.5 text-xs leading-5 text-mute"><strong className="text-ink">Source:</strong> {question.source}<span className="mx-1">·</span>{question.sourceStatus}</div>;
}

function QuestionPaper() {
  return (
    <section className="space-y-5" aria-label="IA-1 question paper">
      <article className="card p-5 sm:p-7">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-mute">Internal Assessment — 1</p>
          <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">{IA1_META.subject}</h2>
          <p className="mt-1 text-sm font-semibold text-mute">{IA1_META.code} · {IA1_META.scheme}</p>
          <p className="mt-1 text-sm text-mute">{IA1_META.year} · {IA1_META.semester} · Academic Year {IA1_META.academicYear}</p>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 border-y border-line py-3 text-sm sm:grid-cols-3">
          <p><strong>Duration:</strong> {IA1_META.duration}</p><p><strong>Max. marks:</strong> {IA1_META.maximumMarks}</p><p className="col-span-2 sm:col-span-1"><strong>Assessment:</strong> IA-1</p>
        </div>
        <p className="mt-4 rounded-xl bg-sunk p-3 text-sm font-semibold leading-6">{IA1_META.instruction}</p>
        <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs leading-5 text-mute"><strong className="text-ink">Marks clarification:</strong> The supplied brief says maximum 25 marks and answer any three full questions. Since each full question has two 5-mark parts, three full questions would total 30 marks. Please verify the official paper for this discrepancy.</p>
      </article>
      {IA1_GROUPS.map((group, index) => (
        <div key={group.id} className="space-y-3">
          <article className="card p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">QUESTION {group.number}</span><span className="chip">Module {group.module}</span><span className="chip">10 Marks</span></div>
            {group.parts.map((part, partIndex) => (
              <div key={part.id}>
                {partIndex > 0 && <div className="my-4 flex items-center gap-3" role="separator"><span className="h-px flex-1 bg-line" /><span className="rounded-full border border-line bg-sunk px-4 py-1 text-xs font-extrabold tracking-widest text-mute">OR</span><span className="h-px flex-1 bg-line" /></div>}
                <div id={`paper-${part.id}`} className="scroll-mt-24">
                  <p className="text-sm font-bold text-brand">{part.label}</p>
                  <h3 className="mt-1 text-base font-semibold leading-7">{part.question}</h3>
                  <p className="mt-2 text-xs font-semibold text-mute">({part.marks} Marks)</p>
                </div>
              </div>
            ))}
          </article>
          {index === 0 || index === 2 ? <div className="flex items-center gap-3 px-2" role="separator"><span className="h-px flex-1 bg-line" /><span className="text-xs font-bold uppercase tracking-[.18em] text-mute">OR — answer either full question</span><span className="h-px flex-1 bg-line" /></div> : null}
        </div>
      ))}
      <p className="text-xs leading-5 text-mute">Paper structure preserved: Q1/Q2 and Q3/Q4 are alternatives; Q5 is a separate full question with an internal choice between Q5(a) and Q5(b). Answer any three full questions.</p>
    </section>
  );
}

function AnswerCard({ question, format, onFormatChange, onJump }) {
  const { isMarked, toggleBookmark, notify } = useStudy();
  const marked = isMarked(`ia1-${question.id}`);
  const answer = question.answers[format];
  const copyAnswer = async () => {
    const text = `${question.label} — ${question.question}\n\n${answer}\n\nSource: ${question.source}`;
    try {
      await navigator.clipboard.writeText(text);
      notify('Answer copied');
    } catch {
      const field = document.createElement('textarea');
      field.value = text; field.setAttribute('readonly', ''); field.style.position = 'fixed'; field.style.opacity = '0';
      document.body.appendChild(field); field.select();
      const copied = document.execCommand('copy'); field.remove();
      notify(copied ? 'Answer copied' : 'Copy was blocked by the browser');
    }
  };
  return (
    <article id={`answer-${question.id}`} className="card min-w-0 scroll-mt-24 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">{question.label}</span><span className="chip">Module {question.module}</span><span className="chip">{format} Marks</span><span className="chip">{question.topic}</span></div>
      <h3 className="mt-3 text-base font-bold leading-7">{question.question}</h3>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 no-print">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Answer format for ${question.label}`}>
          {FORMATS.map((item) => <button key={item.value} type="button" onClick={() => onFormatChange(item.value)} aria-pressed={format === item.value} className={format === item.value ? 'rounded-lg border border-brand bg-brand/10 px-3 py-2 text-xs font-bold text-brand' : 'rounded-lg border border-line bg-panel px-3 py-2 text-xs font-semibold text-mute hover:text-ink'}>{item.label}</button>)}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => { toggleBookmark(`ia1-${question.id}`); notify(marked ? 'Bookmark removed' : 'Answer bookmarked'); }} aria-pressed={marked} className="btn-quiet !px-3 !py-2 text-xs"><Bookmark size={14} fill={marked ? 'currentColor' : 'none'} /> {marked ? 'Saved' : 'Bookmark'}</button>
          <button type="button" onClick={copyAnswer} className="btn-quiet !px-3 !py-2 text-xs"><Clipboard size={14} /> Copy</button>
          <button type="button" onClick={() => onJump(question.id)} className="btn-quiet !px-3 !py-2 text-xs">Focus <ArrowRight size={13} /></button>
        </div>
      </div>
      <UniversalAnswerNavigation contentId={`ia1-reading-${question.id}`} />
      <div id={`ia1-reading-${question.id}`} className="mt-4 rounded-xl border border-line bg-panel p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="text-xs font-bold uppercase tracking-wider text-mute">{format}-mark answer</p><span className="text-xs text-mute">{FORMATS.find((item) => item.value === format)?.hint}</span></div>
        <div className="whitespace-pre-line text-sm leading-7 text-ink">{answer}</div>
      </div>
      <SourceLine question={question} />
      {question.gap && <div className="mt-3 flex gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs leading-5 text-mute"><ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-500" /><span><strong className="text-ink">Source gap:</strong> {question.gap}</span></div>}
    </article>
  );
}

export default function IA1() {
  const [tab, setTab] = useState('paper');
  const [format, setFormat] = useState('5');
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [questionFilter, setQuestionFilter] = useState('all');
  const [activeId, setActiveId] = useState('q1a');
  const { isMarked } = useStudy();

  useEffect(() => {
    const readHash = () => {
      const query = window.location.hash.split('?')[1] || '';
      const params = new URLSearchParams(query);
      const id = params.get('answer');
      if (id && IA1_QUESTIONS.some((item) => item.id === id)) {
        setTab('answers'); setActiveId(id);
      }
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    return () => window.removeEventListener('hashchange', readHash);
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return IA1_QUESTIONS.filter((item) => {
      if (moduleFilter !== 'all' && String(item.module) !== moduleFilter) return false;
      if (questionFilter === 'bookmarked' && !isMarked(`ia1-${item.id}`)) return false;
      if (questionFilter !== 'all' && questionFilter !== 'bookmarked' && item.groupId !== questionFilter) return false;
      return !term || [item.label, item.question, item.topic, item.source, item.module].join(' ').toLowerCase().includes(term);
    });
  }, [search, moduleFilter, questionFilter, isMarked]);

  const jumpTo = (id) => {
    setTab('answers'); setActiveId(id);
    window.location.hash = `/internals/ia-1?answer=${id}`;
    window.setTimeout(() => document.getElementById(`answer-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };
  const moveActive = (direction) => {
    const index = IA1_QUESTIONS.findIndex((item) => item.id === activeId);
    const next = Math.min(IA1_QUESTIONS.length - 1, Math.max(0, index + direction));
    jumpTo(IA1_QUESTIONS[next].id);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-9">
      <a href="#/internals" className="no-print inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline"><ArrowLeft size={15} /> Internal Assessment Centre</a>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div><p className="eyebrow">{IA1_META.code} · {IA1_META.scheme}</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Internal Assessment 1</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-mute">{IA1_META.subject} · {IA1_META.academicYear} · {IA1_META.year} / {IA1_META.semester}</p></div>
        <div className="flex flex-wrap gap-2 no-print"><span className="chip"><Clock3 size={13} /> {IA1_META.duration}</span><span className="chip">{IA1_META.maximumMarks} Marks</span><button type="button" onClick={() => window.print()} className="btn-quiet"><Printer size={15} /> Print</button></div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-line pb-3 no-print" role="tablist" aria-label="IA-1 sections">
        <button type="button" role="tab" aria-selected={tab === 'paper'} onClick={() => { setTab('paper'); window.location.hash = '/internals/ia-1'; }} className={tab === 'paper' ? 'btn-primary' : 'btn-quiet'}><FileText size={16} /> Question paper</button>
        <button type="button" role="tab" aria-selected={tab === 'answers'} onClick={() => setTab('answers')} className={tab === 'answers' ? 'btn-primary' : 'btn-quiet'}><BookOpenText size={16} /> Answer library <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs">30</span></button>
      </div>

      {tab === 'paper' ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
          <QuestionPaper />
          <aside className="card h-fit p-4"><h2 className="font-bold">Question navigator</h2><p className="mt-1 text-xs leading-5 text-mute">Jump directly to a subquestion's answer.</p><div className="mt-3 grid grid-cols-2 gap-2">{IA1_QUESTIONS.map((item) => <button key={item.id} type="button" onClick={() => jumpTo(item.id)} className="rounded-lg border border-line bg-panel px-2 py-2 text-xs font-semibold hover:border-brand/50">{item.label}</button>)}</div><button type="button" onClick={() => setTab('answers')} className="btn-primary mt-4 w-full justify-center">Open answer library <ArrowRight size={15} /></button></aside>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
          <section className="min-w-0 space-y-4">
            <div className="card space-y-3 p-4 no-print">
              <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mute" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search question, topic or source…" aria-label="Search IA-1 answers" className="h-11 w-full rounded-xl border border-line bg-panel pl-10 pr-3 text-sm outline-none focus:border-brand" /></div>
              <div className="flex flex-wrap gap-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-mute">Module <select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)} className="h-9 rounded-lg border border-line bg-panel px-2 text-ink"><option value="all">All</option><option value="1">Module 1</option><option value="2">Module 2</option><option value="3">Module 3</option></select></label>
                <label className="flex items-center gap-2 text-xs font-semibold text-mute">Questions <select value={questionFilter} onChange={(event) => setQuestionFilter(event.target.value)} className="h-9 rounded-lg border border-line bg-panel px-2 text-ink"><option value="all">All questions</option><option value="q1">Q1</option><option value="q2">Q2</option><option value="q3">Q3</option><option value="q4">Q4</option><option value="q5">Q5</option><option value="bookmarked">Bookmarked</option></select></label>
                <div className="ml-auto flex items-center gap-1.5">{FORMATS.map((item) => <button key={item.value} type="button" onClick={() => setFormat(item.value)} aria-pressed={format === item.value} className={format === item.value ? 'rounded-lg border border-brand bg-brand/10 px-3 py-2 text-xs font-bold text-brand' : 'rounded-lg border border-line px-3 py-2 text-xs font-semibold text-mute'}>{item.label}</button>)}</div>
              </div>
              <p className="text-xs text-mute">Showing {filtered.length} of {IA1_QUESTIONS.length} subquestions · {format}-mark answer format</p>
            </div>
            {filtered.length ? filtered.map((question) => <AnswerCard key={question.id} question={question} format={format} onFormatChange={setFormat} onJump={jumpTo} />) : <div className="card p-8 text-center"><Search className="mx-auto text-mute" /><p className="mt-2 font-semibold">No matching answers</p><p className="mt-1 text-sm text-mute">Try another search or clear a filter.</p><button type="button" onClick={() => { setSearch(''); setModuleFilter('all'); setQuestionFilter('all'); }} className="btn-quiet mt-4">Clear filters</button></div>}
            <div className="flex items-center justify-between gap-3 no-print"><button type="button" onClick={() => moveActive(-1)} disabled={activeId === IA1_QUESTIONS[0].id} className="btn-quiet disabled:opacity-40"><ArrowLeft size={15} /> Previous</button><span className="text-xs text-mute">{IA1_QUESTIONS.findIndex((item) => item.id === activeId) + 1} / {IA1_QUESTIONS.length}</span><button type="button" onClick={() => moveActive(1)} disabled={activeId === IA1_QUESTIONS[IA1_QUESTIONS.length - 1].id} className="btn-quiet disabled:opacity-40">Next <ArrowRight size={15} /></button></div>
          </section>
          <aside className="card h-fit p-4 no-print"><h2 className="font-bold">Question navigator</h2><div className="mt-3 space-y-3">{IA1_GROUPS.map((group) => <div key={group.id}><p className="mb-1 text-xs font-bold uppercase tracking-wide text-mute">Question {group.number}</p><div className="grid grid-cols-2 gap-2">{group.parts.map((part) => <button key={part.id} type="button" onClick={() => jumpTo(part.id)} aria-current={activeId === part.id ? 'true' : undefined} className={activeId === part.id ? 'rounded-lg border border-brand bg-brand/10 px-2 py-2 text-xs font-bold text-brand' : 'rounded-lg border border-line bg-panel px-2 py-2 text-xs font-semibold'}>{part.label}</button>)}</div></div>)}</div><div className="mt-4 rounded-xl bg-sunk p-3 text-xs leading-5 text-mute"><strong className="text-ink">Source review</strong><p className="mt-1">{IA1_SOURCE_GAPS.length} question areas have a documented source-coverage gap. Check the note inside each affected answer before using it as a final exam response.</p></div></aside>
        </div>
      )}
      <div className="mt-6 rounded-xl border border-line bg-sunk p-3 text-xs leading-5 text-mute"><strong className="text-ink">Exam instruction:</strong> Answer any THREE full questions. Q1/Q2 and Q3/Q4 are alternative full questions; Q5 contains an internal choice. The 2-mark and 10-mark formats are revision aids, not changes to the original paper's 5-mark subquestion allocation.</div>
    </main>
  );
}
