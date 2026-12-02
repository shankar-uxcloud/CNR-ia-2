import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CloudRain, Droplets, Factory, Globe2, Mountain, Snowflake, Sparkles, ThermometerSun, Waves, Wind } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';
import './PremiumDecJan2026Q3a.css';

const freshwater = [
  { title:'Glaciers and ice caps', share:'68.7%', icon:Snowflake, detail:'The largest share of freshwater is stored in frozen form in polar ice caps and mountain glaciers. It is not readily available for direct daily use, although melting ice contributes to river flow. Rapid glacier loss can affect long-term water availability.' },
  { title:'Groundwater', share:'30.1%', icon:Mountain, detail:'Groundwater is stored below the Earth’s surface in soil pores and fractures of rocks, especially in aquifers. It is replenished when rainwater infiltrates into the ground and is widely used for drinking, irrigation and industry.' },
  { title:'Lakes', share:'Part of 1.2%', icon:Waves, detail:'Lakes are inland bodies of standing surface water. They store freshwater, support aquatic ecosystems and provide water for domestic use, irrigation, fisheries and recreation.' },
  { title:'Rivers', share:'Part of 1.2%', icon:Droplets, detail:'Rivers are flowing surface-water bodies supplied by rainfall, runoff, springs and glacier melt. They are important sources for drinking water, agriculture, industry, transport and aquatic habitats.' }
];

const issues = [
  { title:'Water scarcity', icon:Droplets, color:'scarcity', detail:'Only a small fraction of Earth’s total water is readily available freshwater. Much freshwater is locked in glaciers or stored underground. Uneven geographical and seasonal distribution, growing demand, drought and over-extraction create shortages for people, agriculture and ecosystems.' },
  { title:'Water pollution', icon:Factory, color:'pollution', detail:'Domestic sewage, industrial effluents and agricultural runoff introduce contaminants into rivers, lakes and oceans. Pollution reduces the amount of safe usable water, harms aquatic organisms and can create oxygen-depleted “dead zones”.' },
  { title:'Climate change', icon:ThermometerSun, color:'climate', detail:'Rising temperatures accelerate glacier and ice-cap melting and alter the hydrological cycle. Changes in precipitation patterns can bring intense rainfall and flooding in some regions, while others experience prolonged droughts. These changes make freshwater supply less reliable.' }
];

function WaterDistributionDiagram() {
  return <section className="water-diagram-card" aria-labelledby="water-distribution-figure">
    <div className="water-figure-heading"><div><span>ORIGINAL STUDY SCHEMATIC · FIGURE 1</span><h2 id="water-distribution-figure">Earth’s water distribution</h2><p>First compare total water, then examine how the small freshwater share is stored.</p></div><Globe2 size={25}/></div>
    <div className="water-total">
      <div className="water-total-label"><span>OCEANS / SALINE WATER</span><strong>97%</strong></div>
      <div className="water-track"><div className="water-saline" style={{width:'97%'}}/><div className="water-fresh" style={{width:'3%'}}/></div>
      <div className="water-total-legend"><span><i className="saline-dot"/> 97% Oceans</span><span><i className="fresh-dot"/> 3% Freshwater</span></div>
    </div>
    <div className="water-fresh-breakdown">
      <div className="water-fresh-title"><strong>Freshwater storage</strong><span>Percentages of freshwater · BCV755B notes</span></div>
      <div className="water-storage-bar"><div className="storage-ice" style={{width:'68.7%'}}>68.7%</div><div className="storage-ground" style={{width:'30.1%'}}>30.1%</div><div className="storage-surface" style={{width:'1.2%'}}/></div>
      <div className="water-storage-legend"><span><i className="ice-dot"/> Glaciers & ice caps · 68.7%</span><span><i className="ground-dot"/> Groundwater · 30.1%</span><span><i className="surface-dot"/> Surface water · 1.2%</span></div>
    </div>
    <p className="water-figure-note">The 97% / 3% split follows the supplied evaluation scheme. The freshwater-storage percentages follow the Full Notes PDF and are a separate breakdown of freshwater only.</p>
  </section>;
}

function WaterIssuesDiagram() {
  return <section className="water-diagram-card" aria-labelledby="water-issues-figure">
    <div className="water-figure-heading"><div><span>GLOBAL CHALLENGES · FIGURE 2</span><h2 id="water-issues-figure">Three pressures on freshwater</h2><p>Each issue reduces either the quantity or the quality of usable water.</p></div><CloudRain size={25}/></div>
    <div className="water-issues-flow">
      <div className="water-issues-core"><Waves size={24}/><strong>FRESHWATER RESOURCE</strong><span>Limited · unevenly distributed · essential</span></div>
      <div className="water-issues-branches">{issues.map((issue,index)=>{const Icon=issue.icon;return <article className={`water-issue-node ${issue.color}`} key={issue.title}><span>0{index+1}</span><Icon size={20}/><strong>{issue.title}</strong><small>{index===0?'Quantity pressure':index===1?'Quality degradation':'Changing availability'}</small></article>})}</div>
      <div className="water-issues-result"><Wind size={18}/> Reduced safe water availability · ecosystem stress · risks to health and livelihoods</div>
    </div>
    <p className="water-figure-note">Figure 2 is an original study schematic summarising the three issues named in the scheme.</p>
  </section>;
}

export default function PremiumDecJan2026Q3a() {
  return <main className="premium-landform-page water-premium-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-q2b"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 · Q2(b)</a>
    <header className="landform-hero water-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q3(a) · Understand where the world’s water is stored, the main freshwater sources and the global pressures on water availability.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 3(a)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Waves size={15}/> Module 2 · Water</span></div>
      </div>
      <div className="water-score"><div><strong>03</strong><span>DISTRIBUTION</span></div><i/><div><strong>03</strong><span>FRESHWATER</span></div><i/><div><strong>04</strong><span>ISSUES</span></div><small>OFFICIAL SCHEME SPLIT · 10 MARKS</small></div>
    </header>

    <nav className="landform-question-nav water-question-nav" aria-label="Premium solved questions"><span>PREMIUM QUESTION NAVIGATION</span><a href="#/premium-dec-jan-2026-solved">Q1(a) · Land importance <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q1b">Q1(b) · Landforms <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q2b">Q2(b) · Deforestation <ArrowLeft size={14}/></a><a className="active" href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water <CheckCircle2 size={14}/></a></nav>

    <section className="landform-question-card water-question-card"><span>ORIGINAL VTU QUESTION · 3(a) · 10 MARKS</span><h2>Discuss briefly on global water resource.</h2><div><span>December 2025 / January 2026</span><span>Module 2 — Water</span><span>10 Marks</span></div></section>

    <section className="landform-official-intro water-official-intro"><span className="landform-section-label">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2>Global water resources</h2><p>Water is an essential natural resource required for human survival, agriculture, industry and the functioning of ecosystems. Although the Earth contains a huge volume of water, most of it is saline ocean water. Only a small proportion is freshwater, and much of that is stored in glaciers and underground. Therefore, the quantity of readily accessible freshwater is limited and must be used carefully.</p><div className="water-mark-grid"><div><strong>3 marks</strong><span>Water distribution</span></div><div><strong>3 marks</strong><span>Freshwater types</span></div><div><strong>4 marks</strong><span>Global issues</span></div></div></section>

    <section className="water-answer-section"><div className="water-answer-heading"><span>01 · 3 MARKS</span><h2>Global water distribution</h2></div><p>As stated in the supplied VTU scheme, the Earth’s water is broadly divided into:</p><ol><li><strong>Oceans – approximately 97%:</strong> About 97% of the Earth’s water is present in oceans and seas as saline water. Due to its high salt content, it cannot be used directly for ordinary drinking and most irrigation purposes without desalination.</li><li><strong>Freshwater – approximately 3%:</strong> Only about 3% of the Earth’s total water is freshwater. This small share is stored mainly in glaciers and ice caps, groundwater and a very small quantity of surface water such as lakes and rivers.</li></ol><div className="water-exam-note"><strong>Scheme figure to write:</strong> 97% oceans + 3% freshwater = 100% of global water. Use these rounded figures in the examination because they are the values supplied in the question’s evaluation scheme.</div></section>

    <section className="water-answer-section"><div className="water-answer-heading"><span>02 · 3 MARKS</span><h2>Freshwater resources</h2></div><p>The scheme identifies four freshwater resources. Their characteristics and importance are:</p><div className="water-source-list">{freshwater.map((item,index)=>{const Icon=item.icon;return <article key={item.title}><div className="water-source-icon"><Icon size={21}/></div><div><div className="water-source-meta"><strong>{index+1}. {item.title}</strong><span>{item.share}</span></div><p>{item.detail}</p></div></article>})}</div><p className="water-exam-note"><strong>Remember:</strong> Lakes and rivers form part of the small surface-freshwater fraction. The notes group surface freshwater as rivers, lakes and swamps.</p></section>

    <section className="water-answer-section"><div className="water-answer-heading"><span>03 · 4 MARKS</span><h2>Major global issues related to water</h2></div><p>The major issues facing global water resources are scarcity, pollution and climate change.</p><div className="water-issue-answer-list">{issues.map((issue,index)=>{const Icon=issue.icon;return <article className={issue.color} key={issue.title}><div><span>0{index+1}</span><Icon size={20}/></div><h3>{issue.title}</h3><p>{issue.detail}</p></article>})}</div></section>

    <section className="landform-official-conclusion water-conclusion"><span>CONCLUSION · PART A</span><p>Although water is abundant on Earth, only a small percentage is freshwater and the readily accessible portion is extremely limited. Glaciers, groundwater, lakes and rivers are important freshwater resources. Scarcity, pollution and climate change threaten their quantity and quality; hence, conservation and sustainable management are essential.</p></section>

    <section className="landform-visual-intro water-visual-intro"><span className="landform-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2>Think: 97 / 3 → 4 freshwater sources → 3 global issues</h2><p>Use the visual breakdowns to remember the scale of freshwater availability and the three major pressures identified in the scheme.</p></section>

    <WaterDistributionDiagram/>
    <section className="water-visual-sources"><span className="landform-eyebrow">FOUR FRESHWATER SOURCES</span><h2>Where is the freshwater stored?</h2><div>{freshwater.map((item,index)=>{const Icon=item.icon;return <article key={item.title}><span>0{index+1}</span><Icon size={22}/><h3>{item.title}</h3><b>{item.share}</b><p>{item.detail}</p></article>})}</div></section>
    <WaterIssuesDiagram/>
    <section className="landform-memory water-memory"><span className="landform-eyebrow">QUICK REVISION · MEMORY CUES</span><h2>Remember the answer in three steps</h2><div className="water-memory-grid"><article><b>97 : 3</b><p>Oceans / saline water : freshwater — scheme figures</p></article><article><b>G G L R</b><p>Glaciers · Groundwater · Lakes · Rivers</p></article><article><b>S P C</b><p>Scarcity · Pollution · Climate change</p></article></div></section>

    <section className="landform-exam-tips water-exam-tips"><h2><BookOpen size={18}/> VTU exam-writing tips</h2><ul><li>Write the exact scheme distribution first: 97% oceans and 3% freshwater.</li><li>Explain all four freshwater resources separately: glaciers, groundwater, lakes and rivers.</li><li>Reserve the largest portion of the answer for the three issues because the scheme allocates 4 marks to them.</li><li>Draw Figure 1 as a simple 97:3 water-distribution bar and show the freshwater storage breakdown below it.</li><li>Draw Figure 2 to connect scarcity, pollution and climate change with reduced safe freshwater availability.</li><li>Use the freshwater percentages from the notes only as supporting detail; distinguish them from percentages of total global water.</li></ul></section>

    <section className="landform-sources water-sources"><h2>Source references & academic accuracy</h2><ul>
      <li><strong>VTU Scheme &amp; Solutions — Dec/Jan 2026, Q3(a), scheme transcription source page 3:</strong> distribution (oceans 97%, freshwater 3%) — 3 marks; freshwater resources (glaciers, groundwater, lakes, rivers) — 3 marks; global issues (scarcity, pollution, climate change) — 4 marks.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 2: Water, PDF pages 14–15:</strong> global water resource description; saline water approximately 97.5%, freshwater approximately 2.5%; freshwater distribution — glaciers and ice caps 68.7%, groundwater 30.1%, surface freshwater 1.2% (including rivers, lakes and swamps).</li>
      <li><strong>BCV755B Full Notes.pdf, PDF page 35:</strong> water pollution by industrial waste, sewage and agricultural runoff affecting rivers and oceans.</li>
      <li><strong>BCV755B Full Notes.pdf, PDF page 48:</strong> climate-related changes in precipitation patterns, with some regions experiencing intense rainfall and flooding and others prolonged droughts.</li>
      <li><strong>Accuracy note:</strong> the scheme’s 97% / 3% is retained in Part A. The notes use the more precise approximate split 97.5% / 2.5%. These are different rounded presentations of the global distribution; do not mix the totals with the percentages that describe freshwater storage.</li>
      <li><strong>Figure guidance:</strong> The scheme checklist does not specify a compulsory numbered PDF figure. Figures 1 and 2 are original study schematics, not copied or officially numbered PDF figures.</li>
    </ul></section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
