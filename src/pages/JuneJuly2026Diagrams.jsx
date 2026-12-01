import { Printer, ArrowLeft } from 'lucide-react';
import { SOLVED_PAPER_ANSWERS, SOLVED_PAPER_META, SOLVED_PAPER_MODULES } from '../data/juneJuly2026Solved';
import ConceptMap from '../components/ConceptMap';
import '../components/ConceptMap.css';
import './JuneJuly2026.css';

export default function JuneJuly2026Diagrams() {
  return <main className="jj-page cnr-diagram-collection mx-auto max-w-6xl px-4 pt-5 sm:px-6">
    <header className="jj-hero">
      <p className="jj-hero-kicker">VTU · 2022 SCHEME · STANDALONE REVISION ATLAS</p>
      <div className="jj-hero-main"><div>
        <p className="jj-date">{SOLVED_PAPER_META.title}</p>
        <h1>All Question Concept Maps</h1>
        <p className="jj-code">{SOLVED_PAPER_META.subject}</p>
        <p className="mt-2 text-sm text-mute">Every subquestion · both OR alternatives · all five modules</p>
      </div><div className="jj-hero-mark"><strong>24</strong><small>DIAGRAMS</small></div></div>
      <div className="mt-4 flex flex-wrap gap-2">
        <a className="jj-action" href="#/question-papers/june-july-2026-solved"><ArrowLeft size={15}/> Back to solved paper</a>
        <button type="button" className="jj-action" onClick={() => window.print()}><Printer size={15}/> Print / Save all as PDF</button>
      </div>
    </header>
    <p className="jj-paper-note mt-4">Each diagram is a separate vector SVG. Use its Download SVG control to save an individual diagram, or print this complete atlas and choose Save as PDF. The dark, colour-coded layout is retained for screen study; print settings may be adjusted for paper use.</p>
    {SOLVED_PAPER_MODULES.map((module) => <section className="jj-module-section" key={module.id}>
      <div className="jj-module-heading"><div><span>MODULE {String(module.id).padStart(2,'0')}</span><h2>{module.title}</h2></div>
        <span>{SOLVED_PAPER_ANSWERS.filter((answer) => answer.module === module.id).length} diagrams</span>
      </div>
      {SOLVED_PAPER_ANSWERS.filter((answer) => answer.module === module.id).map((answer) => <ConceptMap key={answer.id} answer={answer} standalone/>)}
    </section>)}
  </main>;
}
