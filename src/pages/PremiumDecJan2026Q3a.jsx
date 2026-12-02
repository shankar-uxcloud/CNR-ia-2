import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CloudRain, Droplets, Factory, Fish, Globe2, Mountain, Waves, AlertTriangle, Sparkles, ShieldCheck, Snowflake, Trees } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';
import './PremiumDecJan2026Q3a.css';

const distribution = [
  { title:'Oceans and seas (saline water)', value:'≈ 97%', detail:'According to the supplied evaluation scheme, approximately 97% of the Earth’s total water is saline and occurs mainly in oceans and seas. It is not directly suitable for drinking or most irrigation uses without desalination.', tone:'salt' },
  { title:'Freshwater', value:'≈ 3%', detail:'The scheme records approximately 3% of the Earth’s total water as freshwater. Most of this limited share is stored in glaciers and groundwater; only a very small proportion is present in accessible surface sources.', tone:'fresh' }
];

const freshwater = [
  { title:'Glaciers and ice caps', value:'68.7% of freshwater', icon:Snowflake, detail:'Glaciers and ice caps store the largest share of the world’s freshwater in frozen form. This is an important long-term freshwater reserve, but it is not readily available for everyday direct use.' },
  { title:'Groundwater', value:'30.1% of freshwater', icon:Mountain, detail:'Groundwater is stored below the Earth’s surface in soil pore spaces and fractures of rock formations. It is an important source for drinking, agriculture and industry. It can be depleted by over-extraction and contaminated by human activities.' },
  { title:'Lakes', value:'Part of 1.2% surface freshwater', icon:Waves, detail:'Lakes are standing surface-water bodies and form part of the small accessible freshwater share. They provide water for people and ecosystems and support aquatic habitats.' },
  { title:'Rivers', value:'Part of 1.2% surface freshwater', icon:Droplets, detail:'Rivers are flowing surface-water systems that supply freshwater for domestic needs, agriculture and industry and support aquatic ecosystems. The notes group rivers and lakes (along with swamps) within the 1.2% surface-freshwater share.' }
];

const issues = [
  { title:'Freshwater scarcity', icon:AlertTriangle, detail:'Only a small proportion of Earth’s water is freshwater, and much of it is locked in ice or stored underground. Uneven distribution, growing demand and overuse can create water stress and shortages. The notes emphasise that the readily accessible freshwater share is extremely small.' },
  { title:'Water pollution', icon:Factory, detail:'Domestic sewage, industrial effluents, agricultural chemicals and urban runoff can contaminate rivers, lakes and groundwater. Pollution reduces the quantity of safe usable water, harms aquatic ecosystems and can make water unsuitable for drinking, irrigation or industry.' },
  { title:'Climate change', icon:CloudRain, detail:'Rising temperatures, changing precipitation patterns, glacier melting, droughts and floods affect the timing, location and reliability of freshwater supplies. Some regions experience intense rainfall and floods, while others face prolonged droughts, increasing pressure on water resources.' }
];

function ExamSection({ title, items, markLabel }) {
  return <section className="landform-exam-list water-exam-list" aria-label={title}>
    <div className="landform-exam-list-heading"><h3>{title}</h3><span>{markLabel}</span></div>
    <ol>{items.map((x) => <li key={x.title}><strong>{x.title}:</strong> {x.detail}</li>)}</ol>
  </section>;
}

function WaterDistributionDiagram() {
  return <section className="landform-diagram-panel water-diagram-panel" aria-labelledby="water-distribution-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">EARTH'S TOTAL WATER · FIGURE 1</span><h2 id="water-distribution-title">Where is Earth's water?</h2><p>The scheme’s rounded split, followed by the detailed freshwater distribution from the notes.</p></div><span className="landform-diagram-tag"><Sparkles size={14}/> VISUAL MAP</span></div>
    <div className="water-total-map" role="img" aria-label="Scheme approximation: 97 percent saline water and 3 percent freshwater. Notes provide precise values of 97.5 percent saline and 2.5 percent freshwater.">
      <div className="water-total-row">
        <div className="water-orb saline"><Waves size={24}/><strong>≈97%</strong><span>SALINE WATER</span><small>Oceans & seas</small></div>
        <div className="water-orb fresh"><Droplets size={24}/><strong>≈3%</strong><span>FRESHWATER</span><small>Glaciers · groundwater · surface water</small></div>
      </div>
      <div className="water-precision-note">Full Notes precision: 97.5% saline water · 2.5% freshwater</div>
      <div className="water-flow-down"><i/><span>FRESHWATER DISTRIBUTION · PDF PAGE 15</span><i/></div>
      <div className="water-store-grid">{freshwater.map((x, i) => { const Icon = x.icon; return <article className={`water-store s${i + 1}`} key={x.title}><Icon size={22}/><strong>{x.value}</strong><b>{x.title}</b><small>{x.detail}</small></article>; })}</div>
      <p className="water-surface-note">Surface freshwater (rivers, lakes and swamps) accounts for 1.2% of freshwater in the notes; the 1.2% is a combined share, not a separate percentage for each river or lake.</p>
    </div>
    <p className="landform-diagram-caption">Figure 1 is an original study schematic based on BCV755B Full Notes, PDF pages 14–15. It is not a numbered PDF figure.</p>
  </section>;
}

function WaterIssuesDiagram() {
  return <section className="landform-diagram-panel water-diagram-panel" aria-labelledby="water-issues-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">GLOBAL CHALLENGES · FIGURE 2</span><h2 id="water-issues-title">Three pressures on freshwater security</h2><p>Scarcity, pollution and climate change affect the amount and quality of usable water.</p></div></div>
    <div className="water-issues-map">
      <div className="water-issues-core"><Globe2 size={27}/><strong>GLOBAL FRESHWATER<br/>SECURITY</strong></div>
      <div className="water-issue-connectors"><i/><i/><i/></div>
      <div className="water-issue-grid">{issues.map((x, i) => { const Icon = x.icon; return <article className={`water-issue i${i + 1}`} key={x.title}><Icon size={22}/><h3>{x.title}</h3><p>{x.detail}</p></article>; })}</div>
      <div className="water-protect"><ShieldCheck size={18}/> Conservation · pollution prevention · sustainable water management</div>
    </div>
    <p className="landform-diagram-caption">Figure 2 is an original learning schematic, not a numbered figure reproduced from the notes.</p>
  </section>;
}

export default function PremiumDecJan2026Q3a() {
  return <main className="premium-landform-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-q2a"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 solved questions</a>
    <header className="landform-hero water-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q3(a) · Understand global water distribution, the major freshwater stores and the challenges affecting freshwater security.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 3(a)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Droplets size={15}/> Module 2 · Water</span></div>
      </div>
      <div className="landform-score"><div><strong>97%</strong><span>OCEANS</span></div><i/><div><strong>3%</strong><span>FRESH</span></div><small>SCHEME APPROXIMATION</small></div>
    </header>

    <nav className="landform-question-nav" aria-label="Premium solved questions">
      <span>PREMIUM QUESTION NAVIGATION</span>
      <a href="#/premium-dec-jan-2026-solved">Q1(a) · Land importance <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q1b">Q1(b) · Conservation of landforms <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health <ArrowLeft size={14}/></a>
      <a className="active" href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water resources <CheckCircle2 size={14}/></a>
    </nav>

    <section className="landform-question-card"><span>ORIGINAL VTU QUESTION · 3(a) · 10 MARKS</span><h2>Discuss briefly on global water resource.</h2><div><span>December 2025 / January 2026</span><span>Module 2 — Water</span><span>10 Marks</span></div></section>

    <section className="landform-official-intro">
      <span className="landform-section-label">PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER</span>
      <h2>Global water resources</h2>
      <p>Water is an essential natural resource required for life, ecosystems and human activities. Earth contains a very large quantity of water, but most of it is saline. Only a small proportion is freshwater, and much of that is stored in glaciers and underground. Therefore, the amount of readily accessible freshwater is limited.</p>
      <div className="landform-scheme-strip"><span>DISTRIBUTION <b>3 MARKS</b></span><span>FRESHWATER TYPES <b>3 MARKS</b></span><span>GLOBAL ISSUES <b>4 MARKS</b></span></div>
    </section>

    <ExamSection title="1. Global water distribution" markLabel="3 MARKS · SCHEME" items={[
      { title:'Oceans (saline water)', detail:'According to the supplied VTU scheme, approximately 97% of the Earth’s water is present in oceans. This water is saline and cannot be used directly for drinking or most agricultural purposes without desalination.' },
      { title:'Freshwater', detail:'Only about 3% of the Earth’s water is freshwater. This limited freshwater is distributed among glaciers, groundwater and surface-water bodies such as lakes and rivers. Only a small fraction is readily accessible.' }
    ]} />

    <ExamSection title="2. Freshwater resources" markLabel="3 MARKS · SCHEME" items={freshwater} />

    <ExamSection title="3. Issues faced by global water resources" markLabel="4 MARKS · SCHEME" items={issues} />

    <section className="landform-official-conclusion"><span>CONCLUSION · PART A</span><p>Although the Earth has abundant water, freshwater forms only a small share of the total and readily accessible freshwater is extremely limited. Glaciers, groundwater, lakes and rivers are important freshwater stores. Scarcity, pollution and climate change threaten water availability and quality; therefore, conservation and sustainable water-resource management are essential.</p></section>

    <section className="landform-visual-intro"><span className="landform-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2>Remember the big picture: 97% OCEANS · 3% FRESHWATER</h2><p>Explore the water-distribution map, four freshwater resource cards and global challenge map. This visual learning section is separate from the formal examination answer above.</p></section>

    <div className="landform-panel water-panel">
      <div className="landform-panel-head"><div><span className="landform-eyebrow">EARTH'S WATER · SCHEME DISTRIBUTION</span><h2>Most water is saline; little is freshwater</h2></div><span className="landform-marks">97 / 3</span></div>
      <div className="water-ratio-cards">
        <article><Waves size={23}/><strong>≈97%</strong><h3>Oceans · saline water</h3><p>The supplied evaluation scheme uses approximately 97% for oceans and saline water.</p></article>
        <article><Droplets size={23}/><strong>≈3%</strong><h3>Freshwater</h3><p>The scheme records approximately 3% as freshwater, but only a small part is readily accessible.</p></article>
      </div>
      <p className="water-precision-note">More precise values in BCV755B Full Notes: 97.5% saline water and 2.5% freshwater (PDF pages 14–15).</p>
    </div>

    <div className="landform-panel water-panel">
      <div className="landform-panel-head"><div><span className="landform-eyebrow">FOUR FRESHWATER TYPES · WHERE IS IT STORED?</span><h2>Freshwater resources</h2></div><span className="landform-marks">ICE · GROUND · LAKES · RIVERS</span></div>
      <div className="landform-points">{freshwater.map((x, i) => { const Icon = x.icon; return <article className="landform-point" key={x.title}><div className="landform-point-meta"><span>{String(i + 1).padStart(2, '0')}</span><Icon size={20}/></div><h3>{x.title}</h3><p>{x.detail}</p></article>; })}</div>
    </div>

    <WaterDistributionDiagram/>
    <WaterIssuesDiagram/>

    <section className="landform-memory water-memory"><span className="landform-eyebrow">QUICK REVISION · MEMORY CUES</span><h2>97–3 | 68.7–30.1–1.2 | S–P–C</h2><div className="landform-memory-grid">
      <div><b>Global water distribution</b><p><strong>≈97%</strong> oceans · <strong>≈3%</strong> freshwater (scheme figures)</p><p>Full Notes detail: <strong>97.5%</strong> saline · <strong>2.5%</strong> freshwater; freshwater: <strong>68.7%</strong> glaciers/ice caps · <strong>30.1%</strong> groundwater · <strong>1.2%</strong> surface freshwater.</p></div>
      <div><b>Global issues · S P C</b><p><strong>S</strong>carcity · <strong>P</strong>ollution · <strong>C</strong>limate change</p></div>
    </div></section>

    <section className="landform-exam-tips"><h2><BookOpen size={18}/> VTU exam-writing tips</h2><ul>
      <li>Begin with a short introduction explaining why freshwater is limited despite the large total volume of water on Earth.</li>
      <li>For the 3-mark distribution section, write the scheme figures first: approximately 97% oceans and 3% freshwater. You may add the notes’ precise values (97.5% and 2.5%) in brackets.</li>
      <li>For the 3-mark freshwater section, explain glaciers, groundwater, lakes and rivers. Mention that lakes and rivers are part of the 1.2% surface-freshwater share in the notes.</li>
      <li>For the 4-mark issues section, explain scarcity, pollution and climate change with one or two effects each.</li>
      <li>Draw Figure 1 for water distribution and Figure 2 for the three global issues. Both are original study schematics; do not assign them a PDF figure number.</li>
    </ul></section>

    <section className="landform-sources"><h2>Source references & academic accuracy</h2><ul>
      <li><strong>Repository scheme transcription, Dec/Jan 2026 Q3(a), mapped source PDF page 3:</strong> global water distribution — oceans approximately 97%, freshwater approximately 3%; freshwater resources — glaciers, groundwater, lakes and rivers; global issues — scarcity, pollution and climate change. The supplied evaluation allocation is 3 + 3 + 4 = 10 marks.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 2, PDF page 14:</strong> introduces global water resources and gives saline water as approximately 97.5% of the planet’s total water. The page contains the printed diagram titled “Distribution of Water on Earth”; no numbered figure label is visible.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 2, PDF page 15:</strong> gives freshwater as 2.5% of total water; glaciers and ice caps 68.7%, groundwater 30.1%, and surface freshwater 1.2%. The text identifies rivers, lakes and swamps as surface freshwater.</li>
      <li><strong>Water pollution support — BCV755B Full Notes.pdf, Module 2, PDF pages 17 and 20–22:</strong> industrial effluents and water-quality concerns (p.17); groundwater vulnerability and seawater ingress into coastal freshwater aquifers (pp.20–22). Domestic sewage, agricultural chemicals and urban runoff are concise academic elaborations of common pollution sources, not quoted as a list from the global-water paragraph.</li>
      <li><strong>Climate-change support — BCV755B Full Notes.pdf, Module 5, PDF pages 47–51:</strong> melting glaciers, changing precipitation patterns, droughts, floods and impacts on freshwater systems and water scarcity. These Module 5 explanations support the scheme’s climate-change issue.</li>
      <li><strong>Numerical distinction:</strong> the evaluation-scheme transcription rounds the global split to approximately 97% oceans and 3% freshwater. The Full Notes give more precise values of 97.5% saline water and 2.5% freshwater. Part A preserves the scheme figures; the visual/source explanation also shows the precise note values without treating them as identical.</li>
      <li><strong>Figure guidance:</strong> the “Distribution of Water on Earth” diagram appears on PDF page 14 without a visible numbered figure label. Figures 1 and 2 on this page are original study schematics, not reproduced or numbered official figures.</li>
    </ul><div className="landform-source-alert"><strong>Academic accuracy:</strong> The supplied scheme gives a verified section allocation of 3 + 3 + 4 marks. No extra per-subpoint marks have been invented. The 1.2% surface-water figure is the combined share for rivers, lakes and swamps, not 1.2% for each source individually.</div></section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
