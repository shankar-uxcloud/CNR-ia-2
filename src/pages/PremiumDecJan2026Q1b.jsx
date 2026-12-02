import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Compass, Globe2, Handshake, Landmark, Leaf, Mountain, Scale, ShieldCheck, Sparkles, Sprout, Users, Recycle } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';

const objectives = [
  { title: 'Preservation of biodiversity', icon: Leaf, detail: 'Conserving mountains, valleys, plains, wetlands and coastal landforms protects the habitats and ecological niches associated with them. It helps maintain the variety of plant, animal and microbial life and the relationships among species.' },
  { title: 'Sustainable land use', icon: Sprout, detail: 'Land should be used according to its capability and ecological limits. Appropriate planning, controlled development and soil- and water-conservation practices help prevent overuse, erosion and long-term degradation.' },
  { title: 'Protection of ecosystem services', icon: Recycle, detail: 'Healthy landforms and their ecosystems support services such as water regulation, soil formation, nutrient cycling, carbon storage and habitat provision. Conservation maintains these benefits for people and nature.' },
  { title: 'Mitigation of climate change', icon: Globe2, detail: 'Protecting forests, vegetation, soils and other carbon-rich landscapes helps retain stored carbon and avoids emissions caused by land degradation or destructive land-use change. Restoration can also increase carbon uptake.' },
  { title: 'Cultural & historical preservation', icon: Landmark, detail: 'Distinctive landscapes may contain sacred places, archaeological remains, historic routes and locations connected with community identity. Conservation safeguards these natural and cultural values for future generations.' }
];

const strategies = [
  { title: 'Sustainable land management', icon: Sprout, detail: 'Plan land use according to land capability; prevent soil erosion and degradation; maintain vegetation; and integrate soil, water and ecosystem management. Measures in the notes include terracing, contour ploughing, afforestation/reforestation and watershed management.' },
  { title: 'Habitat restoration', icon: Leaf, detail: 'Repair degraded ecosystems by restoring native vegetation, rehabilitating damaged slopes and riverbanks, reconnecting fragmented habitats and allowing natural ecological processes to recover. Restoration should use locally suitable native species.' },
  { title: 'Community engagement', icon: Users, detail: 'Involve local and indigenous communities in identifying important landscapes, planning conservation activities, monitoring changes and managing resources. Awareness, participation and recognition of local knowledge improve long-term stewardship.' },
  { title: 'Policy & legal framework', icon: Scale, detail: 'Establish and enforce land-use plans, environmental safeguards, zoning rules and laws that prevent destructive encroachment, unregulated extraction and damaging development. Clear responsibilities and monitoring support compliance.' },
  { title: 'Making protected area', icon: ShieldCheck, detail: 'Designate ecologically or geologically important areas as national parks, nature reserves, conservation reserves or other suitable protected areas. Define boundaries, prepare management plans and regulate activities that threaten their values.' },
  { title: 'International co-operation', icon: Globe2, detail: 'Countries and organisations can share scientific knowledge, technology, funding and best practices to conserve transboundary landscapes and address shared challenges such as biodiversity loss, desertification and climate change.' }
];

function PointGrid({ title, eyebrow, points, tone, marks }) {
  return <section className={`landform-panel landform-${tone}`} aria-labelledby={`landform-${tone}-title`}>
    <div className="landform-panel-head">
      <div><span className="landform-eyebrow">{eyebrow}</span><h2 id={`landform-${tone}-title`}>{title}</h2></div>
      <span className="landform-marks">{marks}</span>
    </div>
    <div className="landform-points">
      {points.map((point, index) => {
        const Icon = point.icon;
        return <article className="landform-point" key={point.title}>
          <div className="landform-point-meta"><span>{String(index + 1).padStart(2, '0')}</span><Icon size={20} aria-hidden="true"/></div>
          <h3>{point.title}</h3>
          <p>{point.detail}</p>
        </article>;
      })}
    </div>
  </section>;
}

function ExamList({ title, points, marks }) {
  return <section className="landform-exam-list" aria-label={title}>
    <div className="landform-exam-list-heading"><h3>{title}</h3><span>{marks}</span></div>
    <ol>
      {points.map((point) => <li key={point.title}><strong>{point.title}:</strong> {point.detail}</li>)}
    </ol>
  </section>;
}

function LandformStrategyDiagram() {
  return <section className="landform-diagram-panel" aria-labelledby="landform-diagram-title">
    <div className="landform-panel-head">
      <div><span className="landform-eyebrow">ORIGINAL STUDY SCHEMATIC · FIGURE 1</span><h2 id="landform-diagram-title">From conservation goals to action</h2><p>Two complementary tracks protect landforms and the values they support.</p></div>
      <span className="landform-diagram-tag"><Sparkles size={14}/> VISUAL MAP</span>
    </div>
    <div className="landform-map" role="img" aria-label="Landform conservation connects five objectives to six strategies and leads to resilient landscapes, biodiversity protection and sustainable use.">
      <div className="landform-map-root"><Mountain size={25}/><div><span>THE RESOURCE TO CONSERVE</span><strong>LANDFORMS</strong><small>Mountains · Valleys · Plains · Coastal dunes</small></div></div>
      <div className="landform-map-connect"><span></span><span></span></div>
      <div className="landform-map-columns">
        <div className="landform-map-column goals">
          <div className="landform-map-column-title"><span>01</span><div><strong>OBJECTIVES</strong><small>WHY conserve?</small></div></div>
          {['Preserve biodiversity','Sustainable land use','Protect ecosystem services','Mitigate climate change','Preserve cultural & historical value'].map((label, i) => <div className="landform-map-node" key={label}><b>{i + 1}</b>{label}</div>)}
        </div>
        <div className="landform-map-column actions">
          <div className="landform-map-column-title"><span>02</span><div><strong>STRATEGIES</strong><small>HOW to conserve?</small></div></div>
          {['Sustainable land management','Habitat restoration','Community engagement','Policy & legal framework','Protected areas','International co-operation'].map((label, i) => <div className="landform-map-node" key={label}><b>{i + 1}</b>{label}</div>)}
        </div>
      </div>
      <div className="landform-map-connect landform-map-down"><span></span></div>
      <div className="landform-map-outcome"><ShieldCheck size={22}/><div><strong>CONSERVATION OUTCOME</strong><span>Resilient landforms · Biodiversity protection · Sustained ecosystem services · Heritage safeguarded</span></div></div>
    </div>
    <p className="landform-diagram-caption">Figure 1 is an original learning diagram prepared from the six objective and six strategy headings in the supplied evaluation scheme. It is not a reproduced or numbered figure from the notes.</p>
  </section>;
}

export default function PremiumDecJan2026Q1b() {
  return <main className="premium-landform-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 · Q1(a)</a>
    <header className="landform-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q1(b) · Understand the objectives, then connect each conservation strategy to practical action.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 1(b)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Mountain size={15}/> Module 1 · Land</span></div>
      </div>
      <div className="landform-score"><div><strong>05</strong><span>OBJECTIVES</span></div><i/><div><strong>05</strong><span>STRATEGIES</span></div><small>OFFICIAL SCHEME SPLIT · 10 MARKS</small></div>
    </header>

    <nav className="landform-question-nav" aria-label="Premium solved questions"><span>PREMIUM QUESTION NAVIGATION</span><a href="#/premium-dec-jan-2026-solved">Q1(a) · Ecological & economic importance <ArrowLeft size={14}/></a><a className="active" href="#/premium-dec-jan-2026-q1b">Q1(b) · Conservation of landforms <CheckCircle2 size={14}/></a><a href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health indicators & improvement <ArrowRight size={14}/></a><a href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water resources <ArrowRight size={14}/></a></nav>

    <section className="landform-question-card">
      <span>ORIGINAL VTU QUESTION · 1(b) · 10 MARKS</span>
      <h2>What are the objectives of conservation of land forms? Explain the strategies to conserve land forms.</h2>
      <div><span>December 2025 / January 2026</span><span>Module 1 — Land</span><span>10 Marks</span></div>
    </section>

    <section className="landform-official-intro">
      <span className="landform-section-label">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span>
      <h2>Examination answer — follow the prescribed 5 + 5 structure</h2>
      <p>Landforms are natural features of the Earth's surface, such as mountains, valleys, plains and coastal dunes. Their conservation means protecting these features and the ecosystems, services and cultural values associated with them from degradation and damaging land use.</p>
      <div className="landform-scheme-strip"><span>OBJECTIVES <b>5 MARKS</b></span><span>STRATEGIES <b>5 MARKS</b></span></div>
    </section>

    <ExamList title="1. Objectives of conservation of landforms" points={objectives} marks="5 MARKS"/>
    <ExamList title="2. Strategies to conserve landforms" points={strategies} marks="5 MARKS"/>

    <section className="landform-official-conclusion"><span>CONCLUSION · PART A</span><p>Thus, conservation of landforms aims to preserve biodiversity, promote sustainable land use, protect ecosystem services, mitigate climate change and safeguard cultural and historical values. These objectives can be achieved through sustainable land management, habitat restoration, community participation, effective laws, protected areas and international co-operation.</p></section>

    <section className="landform-visual-intro"><span className="landform-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2>Remember the logic: WHY + HOW = CONSERVATION</h2><p>The same scheme points are reorganised into a visual learning path. Part B is a study aid; Part A above remains the examination answer.</p></section>
    <PointGrid title="Objectives · WHY conserve landforms?" eyebrow="FIVE CONSERVATION GOALS" points={objectives} tone="objectives" marks="5 SCHEME POINTS"/>
    <PointGrid title="Strategies · HOW to conserve landforms?" eyebrow="SIX CONSERVATION ACTIONS" points={strategies} tone="strategies" marks="6 SCHEME POINTS"/>
    <LandformStrategyDiagram/>

    <section className="landform-memory">
      <span className="landform-eyebrow">QUICK REVISION · MEMORY CUES</span>
      <h2>Five objectives. Six strategies.</h2>
      <div className="landform-memory-grid">
        <div><b>Objectives · P S E C C</b><p><strong>P</strong>reserve biodiversity · <strong>S</strong>ustainable land use · <strong>E</strong>cosystem services · <strong>C</strong>limate mitigation · <strong>C</strong>ultural & historical preservation</p></div>
        <div><b>Strategies · S H C P P I</b><p><strong>S</strong>ustainable management · <strong>H</strong>abitat restoration · <strong>C</strong>ommunity engagement · <strong>P</strong>olicy & legal framework · <strong>P</strong>rotected areas · <strong>I</strong>nternational co-operation</p></div>
      </div>
    </section>

    <section className="landform-exam-tips"><h2><BookOpen size={18}/> VTU exam-writing tips</h2><ul><li>Write the answer under two main headings exactly as in the scheme: Objectives (5 marks) and Strategies (5 marks).</li><li>List and briefly explain all five objectives and all six strategies. The scheme gives marks to each complete section; it does not state an individual mark for every bullet.</li><li>Underline the key terms and add one practical phrase or example to clarify each point.</li><li>Draw the original Figure 1 concept map if time permits; label it clearly as a conservation strategy map.</li></ul></section>

    <section className="landform-sources"><h2>Source references & academic accuracy</h2><ul>
      <li><strong>Supplied VTU Scheme of Evaluation for Dec/Jan 2026, Q1(b):</strong> objectives (5 marks) and strategies (5 marks), with the exact five and six headings reproduced above. The scheme text was supplied in the request; its PDF page number was not available for independent verification.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1 — “Conservation of Landforms”, PDF page 3:</strong> definition/examples of landforms and the notes' three broad conservation strategy groups: soil erosion control, river and coastal protection, and watershed management.</li>
      <li><strong>Coverage note:</strong> The notes' page 3 does not separately explain all five objectives or all six strategy headings in the supplied scheme. The scheme controls the answer structure. Explanations for habitat restoration, community engagement, policy/legal framework, protected areas and international co-operation are concise academic elaborations of the supplied scheme headings, not claims quoted from that notes page.</li>
    </ul><div className="landform-source-alert"><strong>Figure guidance:</strong> No compulsory source figure or official figure number was identified for Q1(b). Figure 1 is an original study schematic, not a source-PDF figure.</div></section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
