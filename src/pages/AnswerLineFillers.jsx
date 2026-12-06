import { useMemo, useState } from 'react';
import { Bookmark, Check, CheckCircle2, ChevronDown, ChevronUp, Copy, Search, Sparkles, BookOpenText, FileText, Filter } from 'lucide-react';
import { ANSWER_LINE_FILLERS, ANSWER_LINE_MODULES, getAnswerLineExpansion } from '../data/answerLineFillers';
import { go } from '../lib/router';

const STORAGE_KEY = 'cnr-answer-line-fillers-v1';
const readLocal = () => {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); return { bookmarks: value.bookmarks || {}, completed: value.completed || {} }; }
  catch { return { bookmarks: {}, completed: {} }; }
};
const MARKS = [2, 5, 10];

function copyText(value) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(value);
  const field = document.createElement('textarea');
  field.value = value; field.setAttribute('readonly', ''); field.style.position = 'fixed'; field.style.opacity = '0';
  document.body.appendChild(field); field.select();
  const copied = document.execCommand('copy'); field.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error('Clipboard access unavailable'));
}

function SourceStatus({ item }) {
  const label = item.sourceSupportStatus === 'supported' ? 'Notes-supported'
    : item.sourceSupportStatus === 'partial' ? 'Partial notes coverage'
      : item.sourceSupportStatus === 'gap' ? 'Supplementary content · source gap'
        : 'Academic source review pending';
  const tone = item.sourceSupportStatus === 'supported' ? 'text-emerald-600 dark:text-emerald-300'
    : item.sourceSupportStatus === 'gap' ? 'text-amber-600 dark:text-amber-300' : 'text-mute';
  return <span className={`text-xs font-semibold ${tone}`}>{label}</span>;
}

export default function AnswerLineFillers() {
  const [module, setModule] = useState(1);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const [marks, setMarks] = useState(5);
  const [expanded, setExpanded] = useState({});
  const [openCategories, setOpenCategories] = useState({});
  const [local, setLocal] = useState(readLocal);
  const [feedback, setFeedback] = useState('');

  const persist = (next) => { setLocal(next); try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { setFeedback('Browser storage is unavailable in this session.'); } };
  const toggleMap = (group, id) => persist({ ...local, [group]: { ...local[group], [id]: !local[group][id] } });

  const topics = useMemo(() => [...new Set(ANSWER_LINE_FILLERS.filter((item) => item.module === module).flatMap((item) => item.topicTags || []))].sort(), [module]);
  const filtered = useMemo(() => ANSWER_LINE_FILLERS.filter((item) => {
    if (item.module !== module) return false;
    if (topic !== 'all' && !(item.topicTags || []).includes(topic)) return false;
    const haystack = [item.question, item.questionRef, item.sourceTitle, ...(item.topicTags || []), ...item.lines.map((line) => line.text)].join(' ').toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  }), [module, topic, query]);

  const doCopy = async (value, label) => {
    try { await copyText(value); setFeedback(label); } catch { setFeedback('Copy was blocked by the browser. Select the text and copy manually.'); }
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-3 pb-12 pt-5 sm:px-5 lg:px-7">
      <header className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand/10 via-panel to-emerald-500/5 p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/12 text-brand"><Sparkles size={24} /></span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-brand">BCV755B · Study support</p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-ink sm:text-3xl">Answer Line Fillers</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-mute">Expand your answers. Strengthen your explanations. Write with confidence.</p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-ink/80">Question-linked supporting points taken from the existing CNR answer bank. Choose an answer length, select useful sentences, and build a clearer exam response—without repetitive page-filling.</p>
          </div>
        </div>
      </header>

      <nav className="mt-5 flex gap-2 overflow-x-auto pb-2" aria-label="Answer filler modules">
        {ANSWER_LINE_MODULES.map((item) => (
          <button key={item.number} type="button" onClick={() => { setModule(item.number); setTopic('all'); }}
            aria-pressed={module === item.number}
            className={`min-w-[172px] shrink-0 rounded-2xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${module === item.number ? 'border-brand bg-brand/10 text-ink' : 'border-line bg-panel text-mute hover:text-ink'}`}>
            <span className="block text-xs font-bold uppercase tracking-wide">Module {item.number}</span>
            <span className="mt-1 block text-sm font-semibold">{item.title}</span>
            <span className="mt-1 block text-xs text-mute">{item.count} question records</span>
          </button>
        ))}
      </nav>

      <section className="mt-5 grid gap-3 rounded-2xl border border-line bg-panel p-3 sm:grid-cols-[minmax(0,1fr)_220px_220px] sm:p-4" aria-label="Filter questions">
        <label className="flex min-w-0 items-center gap-2 rounded-xl border border-line bg-sunk px-3 py-2.5">
          <Search size={17} className="shrink-0 text-mute" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search question, topic or sentence…" className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-mute" aria-label="Search answer filler questions" />
        </label>
        <label className="flex items-center gap-2 rounded-xl border border-line bg-sunk px-3 py-2.5 text-sm">
          <Filter size={16} className="text-mute" /><span className="sr-only">Filter by topic</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)} className="min-w-0 flex-1 bg-transparent text-ink outline-none">
            <option value="all">All topics</option>{topics.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <div className="flex items-center gap-1 rounded-xl border border-line bg-sunk p-1" role="group" aria-label="Answer length">
          {MARKS.map((value) => <button key={value} type="button" onClick={() => setMarks(value)} aria-pressed={marks === value} className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold ${marks === value ? 'bg-brand text-white' : 'text-mute hover:text-ink'}`}>{value} Marks</button>)}
        </div>
      </section>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-mute">
        <span>{filtered.length} questions in Module {module}</span>
        <span>2 marks: concise · 5 marks: moderate · 10 marks: all available source points</span>
      </div>

      <section className="mt-4 space-y-3">
        {filtered.map((item) => {
          const isOpen = !!expanded[item.id];
          const expansion = getAnswerLineExpansion(item, marks);
          const done = !!local.completed[item.id];
          const bookmarked = !!local.bookmarks[item.id];
          return (
            <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-panel">
              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand">{item.questionRef || 'Syllabus question'}</span>
                  <span className="rounded-full bg-sunk px-2.5 py-1 text-mute">Module {item.module}</span>
                  <span className="rounded-full bg-sunk px-2.5 py-1 text-mute">Original: {item.originalMarks ?? 'Not recorded'} marks</span>
                  <SourceStatus item={item} />
                  {done && <span className="inline-flex items-center gap-1 text-emerald-600"><CheckCircle2 size={13} /> Completed</span>}
                </div>
                <h2 className="mt-3 text-base font-bold leading-relaxed text-ink sm:text-lg">{item.question}</h2>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setExpanded((value) => ({ ...value, [item.id]: !value[item.id] }))} className="btn-primary inline-flex items-center gap-2 text-sm">
                    {isOpen ? 'Hide answer expansion' : 'Expand answer'} {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  <button type="button" onClick={() => toggleMap('bookmarks', item.id)} aria-pressed={bookmarked} className="btn-secondary inline-flex items-center gap-2 text-sm"><Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />{bookmarked ? 'Bookmarked' : 'Bookmark question'}</button>
                  <button type="button" onClick={() => toggleMap('completed', item.id)} aria-pressed={done} className="btn-secondary inline-flex items-center gap-2 text-sm"><Check size={15} />{done ? 'Mark incomplete' : 'Mark completed'}</button>
                </div>
              </div>

              {isOpen && <div className="border-t border-line bg-sunk/40 p-4 sm:p-5">
                {item.contentStatus === 'content-unavailable' ? <p className="text-sm text-amber-600">No answer lines are available in the existing source bank. This question is retained and flagged for academic authoring; no filler has been generated.</p> : <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div><p className="text-sm font-bold text-ink">{marks}-mark supporting lines</p><p className="text-xs text-mute">{expansion.lines.length} source-derived lines available for this selection</p></div>
                    <button type="button" onClick={() => doCopy(expansion.lines.map((line) => line.text).join('\n'), 'All visible answer lines copied')} className="btn-secondary inline-flex items-center gap-2 text-xs"><Copy size={14} />Copy all lines</button>
                  </div>
                  {expansion.status === 'limited' && <p className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-xs leading-5 text-amber-700 dark:text-amber-200">The available source answer contains fewer lines than a full {marks}-mark expansion. The section shows only verified existing material; add no unsupported filler. See the source/review details below.</p>}
                  {item.corePoints.length > 0 && <div className="mt-4 rounded-xl border border-line bg-panel p-3"><h3 className="text-sm font-bold text-ink">Core answer points</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-mute">{item.corePoints.slice(0, marks === 2 ? 2 : 4).map((line) => <li key={line.id}>{line.text}</li>)}</ul></div>}
                  <div className="mt-4 space-y-3">
                    {expansion.categories.map((category) => <section key={category.id} className="rounded-xl border border-line bg-panel">
                      <button type="button" onClick={() => setOpenCategories((value) => ({ ...value, [item.id + category.id]: !value[item.id + category.id] }))} aria-expanded={openCategories[item.id + category.id] !== false} className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left">
                        <span className="text-sm font-bold text-ink">{category.title}</span><span className="flex items-center gap-2 text-xs text-mute">{category.lines.length} lines {openCategories[item.id + category.id] === false ? <ChevronDown size={15} /> : <ChevronUp size={15} />}</span>
                      </button>
                      {openCategories[item.id + category.id] !== false && <ul className="space-y-2 px-3 pb-3">
                        {category.lines.map((line) => <li key={line.id} className="flex items-start gap-2 rounded-lg bg-sunk/70 p-3">
                          <p className="min-w-0 flex-1 text-sm leading-6 text-ink">{line.text}</p>
                          <div className="flex shrink-0 items-center gap-1"><button type="button" onClick={() => toggleMap('bookmarks', item.id + '::' + line.id)} aria-pressed={!!local.bookmarks[item.id + '::' + line.id]} aria-label={local.bookmarks[item.id + '::' + line.id] ? 'Remove sentence bookmark' : 'Bookmark sentence'} className="rounded-lg p-2 text-mute hover:bg-brand/10 hover:text-brand"><Bookmark size={15} fill={local.bookmarks[item.id + '::' + line.id] ? 'currentColor' : 'none'} /></button><button type="button" onClick={() => doCopy(line.text, 'Sentence copied')} aria-label="Copy sentence" className="rounded-lg p-2 text-mute hover:bg-brand/10 hover:text-brand"><Copy size={15} /></button></div>
                        </li>)}
                      </ul>}
                    </section>)}
                  </div>
                  {expansion.paragraphs.length > 0 && <section className="mt-4 rounded-xl border border-brand/20 bg-brand/5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-bold text-ink">Ready-to-write paragraphs</h3><button type="button" onClick={() => doCopy(expansion.paragraphs.join('\n\n'), 'Ready-to-write paragraphs copied')} className="btn-secondary inline-flex items-center gap-2 text-xs"><Copy size={13} />Copy paragraphs</button></div>
                    {expansion.paragraphs.map((paragraph, index) => <p key={index} className="mt-3 text-sm leading-7 text-ink">{paragraph}</p>)}
                  </section>}
                  {item.diagramRefs.length > 0 && <div className="mt-4 rounded-xl border border-line bg-panel p-3 text-sm"><p className="font-semibold text-ink">Mapped diagram support: {item.diagramRefs.join(', ')}</p><button type="button" onClick={() => go('/visual-structural-answers')} className="mt-2 text-brand underline underline-offset-4">Open Visual Structural Answers to review the mapped diagram and structure</button></div>}
                </>}
                <div className="mt-4 rounded-xl border border-line bg-panel p-3 text-xs leading-5 text-mute">
                  <div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-ink">Academic source and review</strong><SourceStatus item={item} /></div>
                  <p className="mt-1">{item.sourceTitle}</p>
                  <p>Paper question: {item.questionRef || 'Not recorded'} · Original marks: {item.originalMarks ?? 'Not recorded'}</p><p>Question-text check: {item.sourceVerificationStatus.replace(/-/g, ' ')} · Answer review: {item.reviewStatus.replace(/-/g, ' ')}</p>
                  {item.notesPageRefs.length > 0 && <p>Notes PDF viewer pages: {item.notesPageRefs.join(', ')}</p>}
                  {item.sourceSupportStatus === 'gap' && <p className="mt-1 text-amber-600 dark:text-amber-300">This topic is not explained in the body of the supplied notes. The existing answer is supplementary and must not be attributed to the notes.</p>}
                  {item.sourceSupportStatus === 'partial' && <p className="mt-1">The supplied notes provide partial coverage; supplementary detail is not presented as notes-derived.</p>}
                  {item.isSupplementary && <p className="mt-1">This is a supplementary 21CV654 model-paper record, not a BCV755B university-paper question.</p>}
                  {item.repeatGroup && <p className="mt-1">Repeated source wording is preserved as a separate original question record.</p>}
                  {item.reviewReason && <p className="mt-1">{item.reviewReason}</p>}
                </div>
              </div>}
            </article>
          );
        })}
        {!filtered.length && <div className="rounded-2xl border border-dashed border-line p-8 text-center"><BookOpenText className="mx-auto text-mute" size={28} /><p className="mt-2 font-semibold text-ink">No matching questions</p><p className="mt-1 text-sm text-mute">Try another search term or topic filter.</p></div>}
      </section>
      {feedback && <div role="status" aria-live="polite" className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-semibold text-ink shadow-lift">{feedback}</div>}
    </main>
  );
}
