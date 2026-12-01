import { Printer, ArrowLeft } from 'lucide-react';
import QuestionConceptMap from '../components/QuestionConceptMap';
import { SOLVED_PAPER_ANSWERS, SOLVED_PAPER_META, SOLVED_PAPER_MODULES } from '../data/juneJuly2026Solved';
import './JuneJuly2026Diagrams.css';

const toMapSections = (answer) => answer.sections.map((section, index) => ({
  id: `${answer.id}-branch-${index + 1}`,
  title: section.heading,
  points: section.points,
}));

export default function JuneJuly2026Diagrams() {
  return <main className="jj-page jj-diagram-atlas mx-auto max-w-6xl px-4 pt-5 sm:px-6">
    <header className="jj-hero jj-diagram-atlas-header no-print">
      <p className="jj-hero-kicker">VTU · 2022 SCHEME · STANDALONE REVISION ATLAS</p>
      <div className="jj-hero-main"><div>
        <p className="jj-date">{SOLVED_PAPER_META.title}</p>
        <h1>June / July 2026 Concept Maps</h1>
        <p className="jj-code">{SOLVED_PAPER_META.subject}</p>
        <p className="mt-2 text-sm text-mute">Every subquestion · both OR alternatives · all five modules</p>
      </div><div className="jj-hero-mark"><strong>{SOLVED_PAPER_ANSWERS.length}</strong><small>DIAGRAMS</small></div></div>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className="jj-action" href="#/question-papers/june-july-2026-solved"><ArrowLeft size={15}/> Back to solved paper</a>
        <button type="button" className="jj-action" onClick={() => window.print()}><Printer size={15}/> Print / Save all as PDF</button>
      </div>
    </header>
    <p className="jj-paper-note no-print mt-4">Each answer has its own connected concept map. Download an individual SVG from the map toolbar, expand it for study, or print this complete atlas as a PDF. All branch points are taken from the existing full written answer sections.</p>
    {SOLVED_PAPER_MODULES.map((module) => {
      const answers = SOLVED_PAPER_ANSWERS.filter((answer) => answer.module === module.id);
      return <section className="jj-module-section" key={module.id}>
        <div className="jj-module-heading"><div><span>MODULE {String(module.id).padStart(2,'0')}</span><h2>{module.title}</h2></div><span>{answers.length} diagrams</span></div>
        <div className="jj-diagram-atlas-list">
          {answers.map((answer) => <article className="jj-diagram-atlas-item" key={answer.id}>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
              <div><p className="jj-question-kicker">{answer.question} · MODULE {answer.module}</p><h3 className="text-base font-extrabold">{answer.wording}</h3></div>
              <span className="jj-marks">{answer.marks} MARKS</span>
            </div>
            <QuestionConceptMap question={answer.wording} intro={answer.intro} sections={toMapSections(answer)}/>
            <p className="jj-source"><strong>Academic basis:</strong> {answer.source}</p>
          </article>)}
        </div>
      </section>;
    })}
  </main>;
}
