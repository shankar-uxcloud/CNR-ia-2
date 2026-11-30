import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, Bookmark, Check, ClipboardList, Copy, ExternalLink, FileText, Search, ShieldCheck } from 'lucide-react';
import HorizontalQuestionNavigator from '../components/HorizontalQuestionNavigator';
import { Blocks, Inline } from '../components/Blocks';
import { useStudy } from '../lib/study';
import UniversalAnswerNavigation from '../components/UniversalAnswerNavigation';
import {
  IA2_METADATA, IA2_QUESTIONS, IA2_QUESTION_GROUPS, IA2_OR_PAIRS,
  IA2_FORMATS, IA2_ANSWER_BANKS, IA2_SOURCE_CATALOG,
  IA2_FULL_NOTES_AVAILABILITY, IA2_ANSWER_VARIANT_COUNT,
} from '../data/internals/ia2/index.js';
import { getIA2ResourceHref } from '../data/internals/ia2/sources.js';
import './IA2.css';

const QUESTION_VIEWER_PAGES = {
  'ia2-q1a': '27–28', 'ia2-q2a': '30–31', 'ia2-q3a': '32–34', 'ia2-q3b': '35–38',
  'ia2-q4a': '39–40', 'ia2-q4b': null, 'ia2-q5a': '47–53', 'ia2-q5b': '47–53',
  'ia2-q6a': '52–54', 'ia2-q6b': '54–57',
};

const coverageDescription = {
  SUPPORTED: 'The repository source audit identifies direct coverage for the core topic.',
  PARTIAL: 'The notes cover the main topic, but some requested detail needs supplementary verification.',
  SUPPLEMENTARY: 'The supplied notes do not sufficiently develop this requested topic; the explanation is supplementary.',
};

function answerText(answer, format) {
  if (!answer) return '';
  if (format === '2') return [answer.text, ...(answer.keyPoints || [])].join('\n');
  return (answer.sections || []).map((section) => [
    section.title,
    ...(section.blocks || []).flatMap((block) => [
      block.text, ...(block.items || []), ...(block.lines || []),
      ...(block.head || []), ...(block.rows || []).flat(),
    ]),
  ].flat().filter(Boolean).join('\n')).join('\n\n');
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Clipboard copy was not available');
}

function CoverageBadge({ status }) {
  return <span className={'ia2-coverage ia2-coverage-' + status.toLowerCase()} title={coverageDescription[status]}>{status}</span>;
}

function SourceReferences({ question }) {
  const source = IA2_SOURCE_CATALOG['module' + question.module];
  const pdfHref = getIA2ResourceHref(source?.pdf);
  const slideHref = getIA2ResourceHref(source?.presentation);
  const topicPages = QUESTION_VIEWER_PAGES[question.id];
  return (
    <section className="ia2-source-panel" aria-label="Academic source references">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="inline-flex items-center gap-2 text-sm"><FileText size={15}/> {source?.label}</strong>
        <CoverageBadge status={question.sourceCoverage}/>
      </div>
      <p className="mt-2 text-xs leading-5 text-mute">Full-notes PDF viewer pages recorded by the repository audit: {source?.fullNotesViewerPages || 'Not mapped'}. Topic-specific viewer pages: {topicPages || 'No direct coverage mapped'}.</p>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold">
        {pdfHref && <a className="ia2-resource-link" href={pdfHref} target="_blank" rel="noreferrer">Open Module {question.module} PDF <ExternalLink size={12}/></a>}
        {slideHref && <a className="ia2-resource-link" href={slideHref} target="_blank" rel="noreferrer">Open module presentation <ExternalLink size={12}/></a>}
      </div>
      {question.sourceCoverage !== 'SUPPORTED' && <p className="mt-3 text-xs leading-5 text-mute">{coverageDescription[question.sourceCoverage]} {source?.coverageNote}</p>}
    </section>
  );
}

function AnswerBody({ answer, format }) {
  if (format === '2') return (
    <div className="ia2-short-answer reading ia2-reading">
      <p><Inline text={answer?.text || 'Answer content is being prepared.'}/></p>
      <ul>{(answer?.keyPoints || []).map((point) => <li key={point}><Inline text={point}/></li>)}</ul>
    </div>
  );
  return (
    <div className={'ia2-long-answer reading ia2-reading ia2-long-answer-' + format}>
      {(answer?.sections || []).map((section) => (
        <section className="ia2-answer-section" key={section.id}>
          <h4>{section.title}</h4>
          <Blocks blocks={section.blocks || []}/>
        </section>
      ))}
    </div>
  );
}

export default function IA2() {
  const { isMarked, toggleBookmark, notify } = useStudy();
  const [tab, setTab] = useState('paper');
  const [format, setFormat] = useState('5');
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [questionFilter, setQuestionFilter] = useState('all');
  const [partFilter, setPartFilter] = useState('all');
  const [coverageFilter, setCoverageFilter] = useState('all');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [copiedId, setCopiedId] = useState('');

  const filteredQuestions = useMemo(() => IA2_QUESTIONS.filter((question) => {
    const answer = IA2_ANSWER_BANKS[format][question.id];
    const text = [question.text, question.topicTags.join(' '), answerText(answer, format)].join(' ').toLowerCase();
    return (moduleFilter === 'all' || String(question.module) === moduleFilter)
      && (questionFilter === 'all' || String(question.questionNo) === questionFilter)
      && (partFilter === 'all' || question.subquestion === partFilter)
      && (coverageFilter === 'all' || question.sourceCoverage === coverageFilter)
      && (!search.trim() || text.includes(search.trim().toLowerCase()));
  }), [format, moduleFilter, questionFilter, partFilter, coverageFilter, search]);

  useEffect(() => {
    if (!selectedQuestion || tab !== 'answers') return;
    const frame = requestAnimationFrame(() => document.getElementById(selectedQuestion)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [selectedQuestion, tab, format, filteredQuestions.length]);

  const showAllFilters = () => {
    setModuleFilter('all'); setQuestionFilter('all'); setPartFilter('all');
    setCoverageFilter('all'); setSearch('');
  };
  const jumpToAnswer = (id) => {
    showAllFilters(); setFormat('5'); setSelectedQuestion(id); setTab('answers');
  };
  const handleNavigator = (item) => {
    showAllFilters(); setFormat('5'); setSelectedQuestion(item.id); setTab('answers');
  };
  const onCopy = async (question) => {
    try {
      await copyText(question.text + '\n\n' + answerText(IA2_ANSWER_BANKS[format][question.id], format));
      setCopiedId(question.id + '-' + format);
      notify('Answer copied to clipboard.');
    } catch { notify('Could not copy this answer in the current browser.', 'error'); }
  };

  const questionsByNumber = (number) => IA2_QUESTIONS.filter((question) => question.questionNo === number);
  const supportedCount = IA2_QUESTIONS.filter((question) => question.sourceCoverage === 'SUPPORTED').length;
  const partialCount = IA2_QUESTIONS.filter((question) => question.sourceCoverage === 'PARTIAL').length;
  const supplementaryCount = IA2_QUESTIONS.filter((question) => question.sourceCoverage === 'SUPPLEMENTARY').length;

  return (
    <main className="ia2-page mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <a href="#/internals" className="ia2-back-link"><ArrowLeft size={15}/> Internal Assessment Centre</a>
      <header className="ia2-hero mt-4">
        <div className="ia2-hero-top">
          <div>
            <p className="eyebrow">BCV755B · VTU 2022 SCHEME · ODD SEMESTER</p>
            <h1>{IA2_METADATA.title}</h1>
            <p className="ia2-subject">{IA2_METADATA.subject}</p>
            <p className="ia2-meta-line">{IA2_METADATA.academicYear} · {IA2_METADATA.yearSemester}</p>
          </div>
          <div className="ia2-date-card"><span>ASSESSMENT DATE</span><strong>{IA2_METADATA.dateLabel}</strong><small>{IA2_METADATA.maximumMarks} Marks · {IA2_METADATA.duration}</small></div>
        </div>
        <div className="ia2-stat-grid">
          <div><span>Full questions</span><strong>06</strong></div>
          <div><span>Original subquestions</span><strong>{IA2_QUESTIONS.length}</strong></div>
          <div><span>Answer variants</span><strong>{IA2_ANSWER_VARIANT_COUNT}</strong></div>
          <div><span>Maximum marks</span><strong>{IA2_METADATA.maximumMarks}</strong></div>
        </div>
        <div className="ia2-hero-actions">
          <button type="button" onClick={() => setTab('paper')} className={tab === 'paper' ? 'is-selected' : ''}><ClipboardList size={16}/> QUESTION PAPER</button>
          <button type="button" onClick={() => setTab('answers')} className={tab === 'answers' ? 'is-selected' : ''}><BookOpenText size={16}/> ANSWER LIBRARY</button>
        </div>
      </header>

      <section className="ia2-overview mt-5" aria-label="Assessment structure">
        <div className="ia2-overview-copy">
          <strong>Question paper structure</strong>
          <p>{IA2_METADATA.instructions} The paper contains three alternative pairs. Choose one full question from each pair to make 25 marks; do not attempt all six full questions as compulsory.</p>
        </div>
        <div className="ia2-pair-list">{IA2_OR_PAIRS.map(([left, right]) => <span key={left}>Q{left} <b>OR</b> Q{right}</span>)}</div>
      </section>

      <section className="ia2-coverage-summary mt-4" aria-label="Source coverage summary">
        <div><CoverageBadge status="SUPPORTED"/><strong>{supportedCount}</strong><span>subquestions</span></div>
        <div><CoverageBadge status="PARTIAL"/><strong>{partialCount}</strong><span>subquestions</span></div>
        <div><CoverageBadge status="SUPPLEMENTARY"/><strong>{supplementaryCount}</strong><span>subquestions</span></div>
      </section>

      {tab === 'paper' ? (
        <section className="mt-7" aria-labelledby="ia2-paper-heading">
          <div className="ia2-section-heading"><div><p className="eyebrow">ORIGINAL PAPER · 04 NOVEMBER 2026</p><h2 id="ia2-paper-heading">Question Paper</h2></div><button type="button" onClick={() => setTab('answers')} className="ia2-primary-btn">Go to answer library <ArrowRight size={15}/></button></div>
          <div className="ia2-paper-instructions"><strong>Instructions:</strong> {IA2_METADATA.instructions}<span>Each subquestion carries 5 marks. Choose one full question from each OR pair.</span></div>
          {[1, 3, 5].map((pairStart) => (
            <div className="ia2-question-pair" key={pairStart}>
              {[pairStart, pairStart + 1].map((number) => (
                <div className="ia2-paper-question" key={number}>
                  <div className="ia2-paper-question-head"><span>QUESTION {number}</span><span>MODULE {questionsByNumber(number)[0]?.module} · {questionsByNumber(number).length * 5} MARKS</span></div>
                  {questionsByNumber(number).map((question) => (
                    <article className="ia2-paper-subquestion" key={question.id}>
                      <div className="ia2-subquestion-label">({question.subquestion}) · {question.originalMarks} MARKS</div>
                      <p>{question.text}</p>
                      <button type="button" onClick={() => jumpToAnswer(question.id)}>View answers <ArrowRight size={14}/></button>
                    </article>
                  ))}
                </div>
              ))}
              <div className="ia2-or-separator" aria-label={'Question ' + pairStart + ' or question ' + (pairStart + 1)}><span>OR</span></div>
            </div>
          ))}
        </section>
      ) : (
        <section className="mt-7" aria-labelledby="ia2-library-heading">
          <div className="ia2-section-heading"><div><p className="eyebrow">{IA2_QUESTIONS.length} ORIGINAL SUBQUESTIONS · {IA2_ANSWER_VARIANT_COUNT} STUDY FORMATS</p><h2 id="ia2-library-heading">Answer Library</h2></div><button type="button" className="ia2-secondary-btn" onClick={() => setTab('paper')}>Back to question paper</button></div>
          <div className="ia2-format-switch" role="group" aria-label="Answer format">
            {IA2_FORMATS.map((item) => <button key={item.id} type="button" aria-pressed={format === item.id} className={format === item.id ? 'is-active' : ''} onClick={() => setFormat(item.id)}><strong>{item.label}</strong><small>{item.marksLabel}</small></button>)}
          </div>
          <div className="ia2-filter-panel">
            <label className="ia2-search"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search question, answer, topic or keyword…"/></label>
            <label>Module<select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)}><option value="all">All modules</option><option value="3">Module 3</option><option value="4">Module 4</option><option value="5">Module 5</option></select></label>
            <label>Question<select value={questionFilter} onChange={(event) => setQuestionFilter(event.target.value)}><option value="all">All questions</option>{[1,2,3,4,5,6].map((n) => <option key={n} value={String(n)}>Q{n}</option>)}</select></label>
            <label>Subquestion<select value={partFilter} onChange={(event) => setPartFilter(event.target.value)}><option value="all">All parts</option><option value="a">Part (a)</option><option value="b">Part (b)</option></select></label>
            <label>Source coverage<select value={coverageFilter} onChange={(event) => setCoverageFilter(event.target.value)}><option value="all">All coverage</option><option value="SUPPORTED">Supported</option><option value="PARTIAL">Partial</option><option value="SUPPLEMENTARY">Supplementary</option></select></label>
            <button type="button" onClick={showAllFilters} className="ia2-clear-btn">Clear filters</button>
          </div>
          <div className="ia2-results-count" aria-live="polite">Showing {filteredQuestions.length} of {IA2_QUESTIONS.length} subquestions · {format}-mark answer format</div>
          <HorizontalQuestionNavigator groups={IA2_QUESTION_GROUPS} title="IA-2 question navigator" description="Jump to any original subquestion. All parts remain available even while filters are active." navigatorId="ia2-question-navigator" hashRoute="/internals/ia-2" onNavigate={handleNavigator} observationKey={format + '-' + filteredQuestions.length + '-' + moduleFilter + '-' + questionFilter + '-' + partFilter + '-' + coverageFilter}/>
          <div className="ia2-answer-list">
            {filteredQuestions.map((question) => {
              const answer = IA2_ANSWER_BANKS[format][question.id];
              const bookmarkId = question.id + '-' + format + 'm';
              const bookmarked = isMarked(bookmarkId);
              return (
                <article className="ia2-answer-card" id={question.id} key={question.id}>
                  <div className="ia2-answer-card-head">
                    <div><span className="ia2-question-code">Q{question.questionNo} ({question.subquestion}) · MODULE {question.module}</span><h3>{question.text}</h3></div>
                    <div className="ia2-answer-card-meta"><span>{format} MARKS</span><CoverageBadge status={question.sourceCoverage}/></div>
                  </div>
                  <div className="ia2-answer-toolbar">
                    <button type="button" onClick={() => { toggleBookmark(bookmarkId); notify(bookmarked ? 'Bookmark removed.' : 'Answer bookmarked.'); }} aria-pressed={bookmarked}><Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'}/>{bookmarked ? 'Saved' : 'Bookmark'}</button>
                    <button type="button" onClick={() => onCopy(question)}><Copy size={15}/>{copiedId === question.id + '-' + format ? <><Check size={14}/> Copied</> : 'Copy answer'}</button>
                    <span>{format === '2' ? 'Quick revision' : format === '5' ? 'Internal examination format' : 'Detailed university preparation'}</span>
                  </div>
                  <UniversalAnswerNavigation contentId={`ia2-reading-${question.id}`} />
                  <div id={`ia2-reading-${question.id}`} className="ia2-answer-content"><AnswerBody answer={answer} format={format}/></div>
                  <SourceReferences question={question}/>
                </article>
              );
            })}
            {!filteredQuestions.length && <div className="ia2-empty"><Search size={24}/><strong>No matching IA-2 subquestions</strong><p>Change the search phrase or clear one of the filters.</p><button type="button" onClick={showAllFilters}>Reset filters</button></div>}
          </div>
        </section>
      )}

      <section className="ia2-source-availability mt-7">
        <div className="flex items-center gap-2"><ShieldCheck size={17}/><strong>Academic source availability</strong></div>
        <p className="mt-2 text-sm leading-6">Module-specific PDFs and presentations are linked from the existing Resource Vault catalogue. Page ranges shown above are viewer-page references recorded in the repository’s source audit, not independently re-extracted from the module-specific PDFs in this implementation.</p>
        <p className="mt-2 text-xs leading-5 text-mute"><strong>{IA2_FULL_NOTES_AVAILABILITY.title}:</strong> {IA2_FULL_NOTES_AVAILABILITY.note}</p>
        {getIA2ResourceHref(IA2_SOURCE_CATALOG.syllabus) && <a className="ia2-resource-link mt-3" href={getIA2ResourceHref(IA2_SOURCE_CATALOG.syllabus)} target="_blank" rel="noreferrer">Open 2026–27 syllabus <ExternalLink size={12}/></a>}
      </section>
    </main>
  );
}
