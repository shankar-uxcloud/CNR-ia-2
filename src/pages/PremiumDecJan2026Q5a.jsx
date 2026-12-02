import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Factory, CarFront, Building2, Flame, CloudLightning, Sparkles, Wind, Sun, Leaf, Zap } from 'lucide-react';
import './PremiumDecJan2026Q5a.css';

const sourceGroups = [
  { number: '01', title: 'Mobile sources', subtitle: 'Moving emission sources', icon: CarFront, tone: 'cyan', examples: 'Cars · buses · trucks · two-wheelers', detail: 'Vehicles release carbon monoxide (CO), nitrogen oxides (NOₓ), hydrocarbons and particulate matter through fuel combustion and exhaust emissions.' },
  { number: '02', title: 'Stationary sources', subtitle: 'Fixed-point emission sources', icon: Factory, tone: 'violet', examples: 'Factories · industries · power plants', detail: 'Factories, industrial boilers and thermal power plants emit sulphur dioxide (SO₂), nitrogen oxides (NOₓ), carbon monoxide and particulate matter/fly ash, mainly through industrial processes and fossil-fuel combustion.' },
  { number: '03', title: 'Area sources', subtitle: 'Many dispersed sources over an area', icon: Building2, tone: 'pink', examples: 'Livestock · cities · farming · oil & gas', detail: 'Livestock release methane; cities contain many dispersed emission activities; farming can release ammonia and smoke from crop-residue burning; oil and gas operations can release hydrocarbons and volatile organic compounds (VOCs).' },
  { number: '04', title: 'Natural sources', subtitle: 'Naturally occurring emission sources', icon: Flame, tone: 'amber', examples: 'Volcanoes · wildfires · lightning', detail: 'Volcanoes release SO₂, H₂S and ash. Wildfires release smoke, CO, NOₓ and hydrocarbons. Lightning produces nitrogen oxides in the atmosphere. Natural dust storms and biological decay also contribute pollutants.' },
];

function SourceDiagram() {
  return <section className="p5a-panel p5a-diagram-panel">
    <div className="p5a-section-head"><span className="p5a-kicker">VISUAL STUDY FIGURE 1</span><h2>Where does air pollution come from?</h2><p>Four source groups release pollutants into the atmosphere.</p></div>
    <div className="p5a-source-map">
      <div className="p5a-atmosphere"><Wind/><strong>ATMOSPHERE</strong><small>Air pollutants enter and mix in the air</small></div>
      <div className="p5a-source-grid">
        {sourceGroups.map(({number,title,icon:Icon,tone,examples}) => <div className={`p5a-source-node ${tone}`} key={number}><span>{number}</span><Icon/><b>{title}</b><small>{examples}</small></div>)}
      </div>
      <div className="p5a-map-arrow">↓ EMISSIONS FROM THE FOUR SOURCE GROUPS ↓</div>
      <div className="p5a-pollutant-cloud"><span>CO</span><span>SO₂</span><span>NOₓ</span><span>PM</span><span>VOCs</span><span>CH₄</span></div>
    </div>
    <p className="p5a-figure-note">Original study schematic prepared for this answer. It is not a numbered figure reproduced from BCV755B Full Notes.pdf.</p>
  </section>;
}

function ClassificationDiagram() {
  return <section className="p5a-panel p5a-class-diagram">
    <div className="p5a-section-head"><span className="p5a-kicker">VISUAL STUDY FIGURE 2</span><h2>Classification based on formation</h2><p>Remember the key difference: emitted directly versus formed in the atmosphere.</p></div>
    <div className="p5a-class-root"><CloudLightning/><strong>AIR POLLUTANTS</strong><small>Classified by their origin / formation</small></div>
    <div className="p5a-class-branches">
      <article className="p5a-class-card primary"><span>01 · PRIMARY</span><h3>Emitted directly</h3><p>Released directly from a source into the atmosphere.</p><div className="p5a-examples"><b>CO</b><b>CO₂</b><b>SO₂</b><b>NOₓ</b><b>PM</b></div></article>
      <article className="p5a-class-card secondary"><span>02 · SECONDARY</span><h3>Formed in air</h3><p>Produced by atmospheric chemical reactions involving primary pollutants.</p><div className="p5a-examples"><b>O₃</b><b>Photochemical smog</b><b>H₂SO₄ / HNO₃</b></div></article>
    </div>
    <div className="p5a-reaction"><Sun/><span>NOₓ + VOCs</span><ArrowRight/><strong>Sunlight-driven reactions</strong><ArrowRight/><b>Ground-level O₃</b></div>
    <p className="p5a-figure-note">The ozone pathway is a simplified learning representation of the example described on PDF page 24.</p>
  </section>;
}

export default function PremiumDecJan2026Q5a() {
  return <main className="p5a-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="p5a-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 Solved</a>
    <header className="p5a-hero">
      <div className="p5a-hero-glow"/>
      <div className="p5a-hero-content"><div className="p5a-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
      <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q5(a) · Sources and classification of air pollution</h2>
      <div className="p5a-meta"><span><BookOpen/> Question 5(a)</span><span><CheckCircle2/> 10 marks</span><span><Wind/> Module 3 · Air</span></div></div>
      <div className="p5a-score"><strong>06 <small>MARKS</small></strong><i/><strong>04 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div>
    </header>
    <nav className="p5a-nav"><a href="#/premium-dec-jan-2026-q4b">Q4(b) · Seawater ingress</a><a className="active" href="#/premium-dec-jan-2026-q5a">Q5(a) · Air pollution</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>
    <section className="p5a-question"><span>ORIGINAL QUESTION · 5(a) · 10 MARKS</span><h2>Explain the sources and classification of air pollution.</h2><div><span>December 2025 / January 2026</span><span>Module 3 — Air</span><span>10 Marks</span></div></section>
    <section className="p5a-intro"><div><Leaf/><span>INTRODUCTION</span></div><p>Air pollution is the contamination of the atmosphere by unwanted or harmful substances called air pollutants. These pollutants enter the atmosphere from natural processes and human activities. Based on their source, emissions are grouped into mobile, stationary, area and natural sources. Based on their formation, air pollutants are classified as primary and secondary pollutants.</p></section>

    <section className="p5a-answer">
      <div className="p5a-answer-title"><span className="p5a-kicker">PART 01 · SCHEME-OF-EVALUATION ANSWER</span><h2>1. Sources of air pollution <b>06 marks</b></h2><p>Explain all four source categories with suitable examples, as listed in the supplied VTU evaluation scheme.</p></div>
      <div className="p5a-source-list">{sourceGroups.map(({number,title,subtitle,icon:Icon,tone,examples,detail})=><article className={`p5a-source-detail ${tone}`} key={number}><div className="p5a-detail-icon"><Icon/></div><div><div className="p5a-detail-heading"><span>{number}</span><h3>{title}</h3></div><small>{subtitle}</small><p>{detail}</p><b className="p5a-example-line">Examples: {examples}</b></div></article>)}</div>
      <div className="p5a-mark-tip"><Zap/><span><strong>Scoring cue — 6 marks:</strong> Write all four headings clearly and explain each with the examples specified in the scheme: vehicles; factories and power plants; livestock, cities, farming, oil and gas; volcanoes, wildfires and lightning.</span></div>
    </section>

    <section className="p5a-answer p5a-class-answer">
      <div className="p5a-answer-title"><span className="p5a-kicker">PART 02 · SCHEME-OF-EVALUATION ANSWER</span><h2>2. Classification of air pollutants <b>04 marks</b></h2><p>Based on their origin or formation, air pollutants are classified into two main types.</p></div>
      <article className="p5a-definition primary"><span>A · PRIMARY POLLUTANTS</span><h3>Pollutants emitted directly into the atmosphere</h3><p>Primary pollutants are substances released directly into the atmosphere from an identifiable source. They do not need to be formed by chemical reactions in the atmosphere before being emitted.</p><ul><li><strong>Carbon monoxide (CO):</strong> produced by incomplete combustion of fuels, especially in vehicle engines.</li><li><strong>Carbon dioxide (CO₂):</strong> released during the combustion of fossil fuels.</li><li><strong>Sulphur dioxide (SO₂):</strong> emitted by burning sulphur-containing coal and industrial processes.</li><li><strong>Nitrogen oxides (NOₓ):</strong> emitted by vehicles, power plants and other high-temperature combustion processes.</li><li><strong>Particulate matter (PM):</strong> dust, smoke, soot and ash released from combustion and industrial activities.</li></ul></article>
      <article className="p5a-definition secondary"><span>B · SECONDARY POLLUTANTS</span><h3>Pollutants formed by reactions in the atmosphere</h3><p>Secondary pollutants are not emitted directly from a source. They are formed in the atmosphere by chemical reactions between primary pollutants and other atmospheric components, often in the presence of sunlight.</p><ul><li><strong>Ground-level ozone (O₃):</strong> formed when nitrogen oxides (NOₓ) react with volatile organic compounds (VOCs) in the presence of sunlight.</li><li><strong>Photochemical smog:</strong> develops through sunlight-driven reactions involving NOₓ and hydrocarbons/VOCs.</li><li><strong>Sulphuric and nitric acids:</strong> formed through atmospheric reactions involving SO₂ and NOₓ; they contribute to acid deposition.</li></ul></article>
      <div className="p5a-compare"><h3>Difference between primary and secondary pollutants</h3><div><strong>Primary pollutants</strong><span>Emitted directly from a source.</span><strong>Secondary pollutants</strong><span>Formed in the atmosphere by chemical reactions.</span><strong>Examples</strong><span>CO, CO₂, SO₂, NOₓ and particulate matter.</span><strong>Examples</strong><span>Ground-level O₃, photochemical smog and sulphuric/nitric acids.</span></div></div>
      <div className="p5a-mark-tip"><Zap/><span><strong>Scoring cue — 4 marks:</strong> Define both types accurately and provide clear examples for each. Emphasise “directly emitted” versus “formed by atmospheric reactions”.</span></div>
    </section>

    <SourceDiagram/>
    <ClassificationDiagram/>
    <section className="p5a-conclusion"><span className="p5a-kicker">EXAM-READY CONCLUSION</span><h2>Identify the source. Understand how the pollutant forms.</h2><p>Air pollution arises from mobile, stationary, area and natural sources. Based on formation, pollutants are classified as primary pollutants, which are emitted directly, and secondary pollutants, which form through atmospheric chemical reactions. Understanding these sources and categories is essential for monitoring and controlling air pollution.</p></section>
    <section className="p5a-references"><h2>PDF references and figure guidance</h2><ul><li><strong>BCV755B Full Notes.pdf, Module 3, PDF page 24 (of 57):</strong> “Sources and Classification of Air Pollutants”; natural and anthropogenic sources; examples of volcanoes, forest fires, industrial processes, vehicles and thermal power plants; primary and secondary pollutants; ozone formation from NOₓ and VOCs in sunlight.</li><li><strong>BCV755B Full Notes.pdf, PDF page 25 (of 57):</strong> continuation of pollutant classification by state of matter (not required by this question’s supplied 6+4 marking split).</li><li><strong>VTU Scheme &amp; Solutions for BCV755B, Dec. 2025–Jan. 2026, Q5(a):</strong> use the supplied evaluation breakdown: sources with examples — 6 marks; primary and secondary pollutants with examples — 4 marks.</li></ul><div className="p5a-reference-note"><strong>Figures:</strong> The inspected notes pages 24–25 do not provide a numbered figure specifically for this question. The two neon diagrams above are original study schematics (Study Figures 1 and 2), not copied or officially numbered PDF figures.</div></section>
    <footer className="p5a-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/premium-dec-jan-2026-solved">Return to solved series <ArrowRight size={15}/></a></footer>
  </main>;
}
