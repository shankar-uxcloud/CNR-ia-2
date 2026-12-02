import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FlaskConical, Leaf, Mountain, Recycle, Sprout, Sparkles, Waves, Wind, Bug, ShieldCheck } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';
import './PremiumDecJan2026Q2a.css';

const indicators = [
  { title:'Soil organic matter', icon:Leaf, detail:'Organic matter is the decomposed plant and animal material present in soil. It improves aggregation and water-holding capacity, supplies nutrients as it decomposes and provides food for soil organisms. Its amount is a useful indicator of soil fertility and biological activity.' },
  { title:'Soil pH', icon:FlaskConical, detail:'Soil pH indicates whether soil is acidic, neutral or alkaline. It influences nutrient solubility and availability to plants. A suitable pH range helps roots absorb nutrients; strongly acidic or alkaline conditions can restrict nutrient uptake.' },
  { title:'Nutrient levels', icon:Sprout, detail:'The availability and balance of essential plant nutrients—particularly nitrogen (N), phosphorus (P) and potassium (K)—indicate the chemical fertility of soil. A healthy soil supplies nutrients in balanced amounts without harmful excesses.' },
  { title:'Soil structure', icon:Mountain, detail:'Soil structure refers to the arrangement of soil particles into aggregates. A stable, crumbly structure supports root penetration, aeration, water infiltration and resistance to erosion. Bulk density and porosity help describe the physical condition of soil.' },
  { title:'Biological activity', icon:Bug, detail:'The diversity and activity of bacteria, fungi, earthworms and other soil organisms indicate biological health. These organisms decompose organic residues, recycle nutrients and help improve soil structure. Their activity is supported by adequate organic matter.' }
];

const strategies = [
  { title:'Conservation tillage', icon:Waves, detail:'Reduce the intensity and frequency of soil disturbance and retain crop residues on the soil surface. This helps protect topsoil, reduce erosion and conserve soil moisture. It can also help maintain soil structure and organic matter.' },
  { title:'Cover cropping', icon:Sprout, detail:'Grow suitable cover crops during periods when the main crop is absent or between crop rows. Their leaves protect the soil from raindrop impact, while roots hold soil particles, improve infiltration and add plant residues to the soil.' },
  { title:'Organic amendments', icon:Recycle, detail:'Apply suitable organic materials such as compost, farmyard manure and crop residues. These additions replenish organic matter, improve aggregation and water-holding capacity, provide nutrients gradually and support beneficial microorganisms.' },
  { title:'Agroforestry', icon:Leaf, detail:'Integrate trees and shrubs with crops or livestock systems. Tree roots help bind soil, while leaf litter adds organic matter. Agroforestry can reduce erosion, improve soil health and biodiversity, and support crop productivity.' }
];

function ExamList({ title, points, label }) {
  return <section className="landform-exam-list soil-exam-list" aria-label={title}>
    <div className="landform-exam-list-heading"><h3>{title}</h3><span>{label}</span></div>
    <ol>{points.map((point) => <li key={point.title}><strong>{point.title}:</strong> {point.detail}</li>)}</ol>
  </section>;
}

function SoilHealthDiagram() {
  const groups = [
    { title:'PHYSICAL', color:'physical', items:['Soil structure','Bulk density','Porosity','Water infiltration'] },
    { title:'CHEMICAL', color:'chemical', items:['Soil pH','Nutrient levels (NPK)','Contaminants','Nutrient balance'] },
    { title:'BIOLOGICAL', color:'biological', items:['Organic matter','Bacteria & fungi','Earthworms & insects','Biological activity'] }
  ];
  return <section className="landform-diagram-panel soil-diagram-panel" aria-labelledby="soil-diagram-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">ORIGINAL STUDY SCHEMATIC · FIGURE 1</span><h2 id="soil-diagram-title">The three dimensions of soil health</h2><p>Soil health is understood by reading its physical, chemical and biological condition together.</p></div><span className="landform-diagram-tag"><Sparkles size={14}/> VISUAL MAP</span></div>
    <div className="soil-health-map" role="img" aria-label="Soil health assessed through physical, chemical and biological indicators, leading to fertile, productive and resilient soil.">
      <div className="soil-map-core"><Mountain size={25}/><div><span>THE LIVING RESOURCE</span><strong>SOIL HEALTH</strong><small>Capacity to sustain plants, animals and humans</small></div></div>
      <div className="soil-map-stems"><i/><i/><i/></div>
      <div className="soil-map-groups">{groups.map((group) => <div className={`soil-map-group ${group.color}`} key={group.title}><h3>{group.title}</h3>{group.items.map(item=><span key={item}>{item}</span>)}</div>)}</div>
      <div className="soil-map-down"><i/></div>
      <div className="soil-map-outcome"><ShieldCheck size={22}/><div><strong>HEALTHY, RESILIENT SOIL</strong><span>Good structure · Balanced nutrients · Active soil life · Sustainable productivity</span></div></div>
    </div>
    <p className="landform-diagram-caption">Figure 1 is an original learning schematic based on the soil-health indicator categories in the BCV755B notes. It is not a reproduced or numbered PDF figure.</p>
  </section>;
}

function SoilImprovementMap() {
  return <section className="landform-diagram-panel soil-diagram-panel" aria-labelledby="soil-strategy-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">ORIGINAL STUDY SCHEMATIC · FIGURE 2</span><h2 id="soil-strategy-title">Four actions to improve soil health</h2><p>Protect the soil surface, replenish organic matter and build a diverse farming system.</p></div></div>
    <div className="soil-strategy-flow">
      <div><span>01</span><Wind size={20}/><strong>Conservation tillage</strong><small>Less disturbance · residue cover</small></div>
      <div><span>02</span><Sprout size={20}/><strong>Cover cropping</strong><small>Living cover · root protection</small></div>
      <div><span>03</span><Recycle size={20}/><strong>Organic amendments</strong><small>Compost · manure · residues</small></div>
      <div><span>04</span><Leaf size={20}/><strong>Agroforestry</strong><small>Trees · crops · organic inputs</small></div>
    </div>
    <div className="soil-strategy-result"><CheckCircle2 size={19}/> Soil protection + organic matter + biological activity + long-term productivity</div>
    <p className="landform-diagram-caption">Figure 2 is an original study schematic of the four improvement strategies listed in the supplied scheme transcription.</p>
  </section>;
}

export default function PremiumDecJan2026Q2a() {
  return <main className="premium-landform-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-q1b"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 · Q1(b)</a>
    <header className="landform-hero soil-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q2(a) · Understand the five indicators of soil health and four practical strategies to improve it.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 2(a)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Mountain size={15}/> Module 1 · Land & Soil</span></div>
      </div>
      <div className="landform-score"><div><strong>05</strong><span>INDICATORS</span></div><i/><div><strong>04</strong><span>STRATEGIES</span></div><small>STUDY STRUCTURE · 10 MARKS</small></div>
    </header>

    <nav className="landform-question-nav" aria-label="Premium solved questions"><span>PREMIUM QUESTION NAVIGATION</span><a href="#/premium-dec-jan-2026-solved">Q1(a) · Land importance <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q1b">Q1(b) · Conservation of landforms <ArrowLeft size={14}/></a><a className="active" href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health indicators & improvement <CheckCircle2 size={14}/></a></nav><a href="#/premium-dec-jan-2026-q2b">Q2(b) · Deforestation causes &amp; impacts <ArrowRight size={14}/></a><a href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water resources <ArrowRight size={14}/></a>

    <section className="landform-question-card"><span>ORIGINAL VTU QUESTION · 2(a) · 10 MARKS</span><h2>Explain the indicators of soil health and discuss the strategies to improve soil health.</h2><div><span>December 2025 / January 2026</span><span>Module 1 — Land & Soil</span><span>10 Marks</span></div></section>

    <section className="landform-official-intro"><span className="landform-section-label">PART A · SCHEME-ALIGNED EXAMINATION ANSWER</span><h2>Examination answer — indicators and improvement strategies</h2><p>Soil health, also known as soil quality, is the continued capacity of soil to function as a vital living ecosystem that sustains plants, animals and humans. It depends on the physical, chemical and biological characteristics of soil.</p><div className="landform-scheme-strip"><span>INDICATORS <b>5 ITEMS</b></span><span>IMPROVEMENT STRATEGIES <b>4 ITEMS</b></span></div></section>

    <ExamList title="1. Indicators of soil health" points={indicators} label="5 INDICATORS"/>
    <ExamList title="2. Strategies to improve soil health" points={strategies} label="4 STRATEGIES"/>
    <section className="landform-official-conclusion"><span>CONCLUSION · PART A</span><p>Soil health is assessed through physical, chemical and biological indicators. Conservation tillage, cover cropping, organic amendments and agroforestry help protect soil, restore organic matter and maintain soil productivity for the long term.</p></section>

    <section className="landform-visual-intro"><span className="landform-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2>Think in three dimensions: PHYSICAL + CHEMICAL + BIOLOGICAL</h2><p>Part B turns the same concepts into visual cards and diagrams for understanding and quick recall. Part A remains the formal examination answer.</p></section>
    <div className="landform-panel landform-objectives"><div className="landform-panel-head"><div><span className="landform-eyebrow">FIVE INDICATORS · WHAT TO CHECK?</span><h2>Indicators of soil health</h2></div><span className="landform-marks">5 CONCEPTS</span></div><div className="landform-points">{indicators.map((point,index)=>{const Icon=point.icon;return <article className="landform-point" key={point.title}><div className="landform-point-meta"><span>{String(index+1).padStart(2,'0')}</span><Icon size={20}/></div><h3>{point.title}</h3><p>{point.detail}</p></article>})}</div></div>
    <div className="landform-panel landform-strategies"><div className="landform-panel-head"><div><span className="landform-eyebrow">FOUR ACTIONS · HOW TO IMPROVE?</span><h2>Strategies to improve soil health</h2></div><span className="landform-marks">4 CONCEPTS</span></div><div className="landform-points">{strategies.map((point,index)=>{const Icon=point.icon;return <article className="landform-point" key={point.title}><div className="landform-point-meta"><span>{String(index+1).padStart(2,'0')}</span><Icon size={20}/></div><h3>{point.title}</h3><p>{point.detail}</p></article>})}</div></div>
    <SoilHealthDiagram/>
    <SoilImprovementMap/>

    <section className="landform-memory"><span className="landform-eyebrow">QUICK REVISION · MEMORY CUES</span><h2>Remember: 5 indicators + 4 strategies</h2><div className="landform-memory-grid"><div><b>Indicators · O P N S B</b><p><strong>O</strong>rganic matter · soil <strong>P</strong>H · <strong>N</strong>utrient levels · soil <strong>S</strong>tructure · <strong>B</strong>iological activity</p></div><div><b>Strategies · C C O A</b><p><strong>C</strong>onservation tillage · <strong>C</strong>over cropping · <strong>O</strong>rganic amendments · <strong>A</strong>groforestry</p></div></div></section>

    <section className="landform-exam-tips"><h2><BookOpen size={18}/> VTU exam-writing tips</h2><ul><li>Begin with the definition of soil health given in the BCV755B notes.</li><li>Explain the five scheme indicators: soil organic matter, soil pH, nutrient levels, soil structure and biological activity.</li><li>Explain all four listed improvement strategies with their practical effects on soil.</li><li>Draw Figure 1 to classify soil-health indicators and Figure 2 to show the four improvement strategies.</li><li>Underline key terms such as aggregation, pH, NPK, microorganisms, conservation tillage and organic amendments.</li></ul></section>

    <section className="landform-sources"><h2>Source references & academic accuracy</h2><ul>
      <li><strong>VTU Scheme of Evaluation transcription for Dec/Jan 2026, Q2(a):</strong> the existing repository's scheme map lists five indicators (soil organic matter, soil pH, nutrient levels, soil structure and biological activity) and four strategies (conservation tillage, cover cropping, organic amendments and agroforestry). Its mapped scheme source is PDF page 3; the original scheme image itself was not independently reopened in this implementation.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF page 10:</strong> definition of soil health and physical, chemical and biological indicators, including structure/aggregation, bulk density, porosity, infiltration, pH, NPK, contaminants, microorganisms, earthworms and organic matter.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF pages 11–13:</strong> soil degradation and loss of organic matter (p.11); need for soil conservation and sustainable land-use planning (p.12); integrated watershed management and agroforestry (p.13).</li>
      <li><strong>Coverage note:</strong> the Full Notes explicitly detail the indicator categories but do not separately provide a subsection for all four scheme strategies. Agroforestry is directly described on PDF page 13; conservation tillage, cover cropping and organic amendments are concise academic explanations of the scheme headings, not falsely quoted from those pages.</li>
    </ul><div className="landform-source-alert"><strong>Figure guidance:</strong> No compulsory numbered figure for Q2(a) was identified in the notes. Figures 1 and 2 are original study schematics, not reproduced PDF figures.</div></section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
