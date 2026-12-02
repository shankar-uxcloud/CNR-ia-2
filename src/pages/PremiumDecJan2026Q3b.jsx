import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CloudRain, Droplets, Gauge, Landmark, MapPin, Mountain, Route, ShieldCheck, Sparkles, Sprout, Waves, Zap } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';
import './PremiumDecJan2026Q3b.css';

const objectives = [
  { title:'Irrigation', icon:Sprout, cue:'Agriculture · Crops', detail:'Transferred water can supplement irrigation in water-deficit agricultural regions. A more dependable supply may support crop production, multiple cropping where suitable, and reduce dependence on uncertain local rainfall.' },
  { title:'Drinking water', icon:Droplets, cue:'Domestic · Public supply', detail:'Inter-basin links may provide an additional source for villages, towns and cities facing seasonal or recurring shortages. Water must be treated and distributed according to drinking-water standards.' },
  { title:'Hydropower', icon:Zap, cue:'Energy · Reservoirs', detail:'Where project design and elevation differences permit, reservoirs, canals or transfer infrastructure may be integrated with hydropower generation. Power generation is site-specific and is not automatic for every link.' },
  { title:'Drought mitigation', icon:CloudRain, cue:'Storage · Dry periods', detail:'Water stored during periods of availability may be transferred to deficit regions during dry periods. This can reduce drought stress when actual surplus, storage, operating rules and ecological-flow needs allow.' }
];

const basinExamples = [
  { type:'Comparatively surplus basins', tone:'surplus', icon:Waves, basins:['Mahanadi','Godavari'], note:'The supplied notes identify these as examples of basins with comparatively greater water availability.' },
  { type:'Water-deficit basins', tone:'deficit', icon:Mountain, basins:['Krishna','Pennar','Cauvery','Vaigai'], note:'The supplied notes identify these as examples of basins experiencing water deficits.' }
];

function BasinTransferDiagram(){
  return <section className="ibwt-diagram-panel" aria-labelledby="ibwt-transfer-diagram-title">
    <div className="ibwt-panel-head"><div><span className="ibwt-eyebrow">STUDY FIGURE 1 · CORE CONCEPT</span><h2 id="ibwt-transfer-diagram-title">From a surplus basin to a deficit basin</h2><p>A simplified learning schematic of the transfer concept — not a geographic map or a proposed engineering alignment.</p></div><span className="ibwt-diagram-tag"><Sparkles size={14}/> FLOW MAP</span></div>
    <div className="ibwt-flow-map">
      <article className="ibwt-basin-node surplus"><Waves size={26}/><span>DONOR BASIN</span><strong>Water surplus</strong><small>Mahanadi · Godavari</small></article>
      <div className="ibwt-transfer-path"><div className="ibwt-path-line"><i/><i/><i/></div><div className="ibwt-path-core"><Route size={22}/><strong>Planned transfer</strong><small>Dam / barrage → canal, tunnel or pipeline</small></div><ArrowRight className="ibwt-path-arrow" size={25}/></div>
      <article className="ibwt-basin-node deficit"><MapPin size={26}/><span>RECEIVING BASIN</span><strong>Water deficit</strong><small>Krishna · Pennar · Cauvery · Vaigai</small></article>
    </div>
    <div className="ibwt-diagram-foot"><ShieldCheck size={17}/> Transfer is considered only after hydrological assessment, ecological-flow requirements and downstream needs are evaluated.</div>
  </section>;
}

function ObjectiveDiagram(){
  return <section className="ibwt-diagram-panel" aria-labelledby="ibwt-objectives-diagram-title">
    <div className="ibwt-panel-head"><div><span className="ibwt-eyebrow">STUDY FIGURE 2 · OBJECTIVES</span><h2 id="ibwt-objectives-diagram-title">Four intended benefits of IBWT</h2><p>Remember the four objectives in the supplied evaluation scheme.</p></div></div>
    <div className="ibwt-objective-map">
      <div className="ibwt-objective-core"><Droplets size={28}/><strong>INTER-BASIN<br/>WATER TRANSFER</strong><small>Planned water reallocation</small></div>
      <div className="ibwt-objective-grid">{objectives.map((item,index)=>{const Icon=item.icon;return <article className={'ibwt-objective-card objective-'+(index+1)} key={item.title}><span>{String(index+1).padStart(2,'0')}</span><Icon size={23}/><strong>{item.title}</strong><small>{item.cue}</small></article>;})}</div>
    </div>
  </section>;
}

function ObjectiveCards(){
  return <div className="ibwt-objective-cards">{objectives.map((item,index)=>{const Icon=item.icon;return <article className="ibwt-objective-detail" key={item.title}><div className="ibwt-card-top"><span>{String(index+1).padStart(2,'0')}</span><Icon size={21}/></div><h3>{item.title}</h3><p>{item.detail}</p><small>{item.cue}</small></article>;})}</div>;
}

export default function PremiumDecJan2026Q3b(){
  return <main className="premium-landform-page ibwt-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-q3a"><ArrowLeft size={16}/> Back to Premium Q3(a) · Global Water Resources</a>
    <header className="landform-hero ibwt-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q3(b) · Understand how water is transferred between river basins and why it matters in India.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 3(b)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Droplets size={15}/> Module 2 · Water</span></div>
      </div>
      <div className="ibwt-hero-orbit"><span>SURPLUS</span><ArrowRight size={22}/><span>DEFICIT</span><small>WATER TRANSFER</small></div>
    </header>

    <nav className="landform-question-nav" aria-label="Premium solved questions">
      <span>PREMIUM QUESTION NAVIGATION</span>
      <a href="#/premium-dec-jan-2026-solved">Q1(a) · Land importance <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q1b">Q1(b) · Conservation of landforms <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q2b">Q2(b) · Deforestation <ArrowLeft size={14}/></a>
      <a href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water resources <ArrowLeft size={14}/></a>
      <a className="active" href="#/premium-dec-jan-2026-q3b">Q3(b) · Inter-basin water transfer <CheckCircle2 size={14}/></a>
      <a href="#/premium-dec-jan-2026-q4a">Q4(a) · Water deficit &amp; surplus basins <ArrowLeft size={14}/></a>
    </nav>

    <section className="landform-question-card"><span>ORIGINAL VTU QUESTION · 3(b) · 10 MARKS</span><h2>Explain briefly inter-basin water transfer and its importance in India.</h2><div><span>December 2025 / January 2026</span><span>Module 2 — Water</span><span>10 Marks</span></div></section>

    <section className="ibwt-official">
      <div className="ibwt-section-label">PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER</div>
      <h2>Inter-basin water transfer and its importance in India</h2>
      <p className="ibwt-intro">Inter-basin water transfer (IBWT) is the planned movement of water from a river basin with comparatively surplus water to another basin facing water deficit. It is carried out through suitable hydraulic structures such as dams, reservoirs, canals, tunnels or pipelines to reduce regional differences in water availability.</p>
      <div className="ibwt-mark-grid">
        <article><span>02 MARKS</span><strong>Concept</strong><p>Transfer water from a water-supply basin to a water-deficit basin.</p></article>
        <article><span>04 MARKS</span><strong>Objectives</strong><p>Irrigation · Drinking water · Hydropower · Drought mitigation.</p></article>
        <article><span>04 MARKS</span><strong>Importance in India</strong><p>Identify comparatively surplus and deficit basins and explain their relevance.</p></article>
      </div>
      <section className="ibwt-exam-section concept">
        <div className="ibwt-exam-heading"><span>01</span><div><h3>Concept of inter-basin water transfer</h3><small>2 marks</small></div></div>
        <p>It is a planned water-management method in which water is diverted from a river basin having comparatively greater availability to another river basin experiencing shortage. The transfer may use dams, barrages, reservoirs, canals, tunnels or pipelines. Its purpose is to address spatial and seasonal imbalance in water resources.</p>
      </section>
      <section className="ibwt-exam-section objectives">
        <div className="ibwt-exam-heading"><span>02</span><div><h3>Objectives of inter-basin water transfer</h3><small>4 marks · four scheme points</small></div></div>
        <ol>{objectives.map((item,index)=><li key={item.title}><strong>{item.title}:</strong> {item.detail}</li>)}</ol>
      </section>
      <section className="ibwt-exam-section importance">
        <div className="ibwt-exam-heading"><span>03</span><div><h3>Importance of IBWT in India</h3><small>4 marks · surplus and deficit water basins</small></div></div>
        <p>Water availability in India is uneven across regions and seasons. The supplied BCV755B notes identify the following examples of comparatively surplus and water-deficit basins:</p>
        <div className="ibwt-basin-grid">{basinExamples.map((group)=>{const Icon=group.icon;return <article className={'ibwt-basin-card '+group.tone} key={group.type}><Icon size={22}/><h4>{group.type}</h4><div>{group.basins.map(b=><span key={b}>{b}</span>)}</div><p>{group.note}</p></article>;})}</div>
        <p>The contrast explains the importance of planned inter-basin links: water may be conveyed from a comparatively surplus region towards a deficit region to support irrigation, domestic supply and drought mitigation. A cited example in the notes is the proposed <strong>Godavari (Inchampalli)–Krishna (Pulichintala) link</strong>, illustrating the idea of transferring water between neighbouring river basins.</p>
        <p className="ibwt-caution">“Surplus” is not unlimited or permanent. Any transfer must be supported by basin-specific hydrological studies, ecological-flow requirements, downstream needs and agreements between concerned states.</p>
      </section>
      <div className="ibwt-official-conclusion"><strong>Conclusion:</strong> Inter-basin water transfer is a planned approach to reduce regional water imbalance. In India, it can support irrigation, drinking-water supply, hydropower and drought mitigation when based on scientific assessment and sustainable water management.</div>
    </section>

    <section className="ibwt-premium-study">
      <div className="ibwt-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</div>
      <h2>See the idea. Remember the four objectives. Connect it to India.</h2>
      <p className="ibwt-study-lead">The same answer, reorganised into visual learning blocks. This section is separate from the scheme-aligned examination answer above.</p>
      <div className="ibwt-concept-card"><div><span>CORE IDEA</span><h3>Surplus basin <ArrowRight size={18}/> Deficit basin</h3><p>Transfer only the assessed quantity through a planned link, while protecting the donor basin and downstream users.</p></div><div className="ibwt-concept-badge"><Droplets size={25}/><strong>IBWT</strong></div></div>
      <div className="ibwt-objective-cards-wrap"><h3>Four objectives · 4 marks</h3><ObjectiveCards/></div>
      <div className="ibwt-india-block"><div><span>INDIA CONNECTION</span><h3>Why basin imbalance matters</h3><p>Compare the examples in the notes: Mahanadi and Godavari are identified as comparatively surplus; Krishna, Pennar, Cauvery and Vaigai are identified as deficit basins.</p></div><div className="ibwt-mini-link"><span>GODAVARI</span><ArrowRight size={18}/><span>KRISHNA</span><small>Inchampalli → Pulichintala · proposed link described in notes</small></div></div>
    </section>

    <BasinTransferDiagram/>
    <ObjectiveDiagram/>

    <section className="ibwt-revision">
      <div className="ibwt-section-label">QUICK REVISION · 30-SECOND RECALL</div>
      <h2>Remember IBWT with “C–O–I”</h2>
      <div className="ibwt-revision-grid"><article><strong>C</strong><h3>Concept</h3><p>Surplus basin → deficit basin</p><small>2 marks</small></article><article><strong>O</strong><h3>Objectives</h3><p>Irrigation · Drinking · Hydropower · Drought mitigation</p><small>4 marks</small></article><article><strong>I</strong><h3>India</h3><p>Mahanadi/Godavari → Krishna/Pennar/Cauvery/Vaigai</p><small>4 marks</small></article></div>
    </section>

    <section className="ibwt-exam-tips">
      <div className="ibwt-section-label">VTU EXAM-WRITING TIPS</div>
      <h2>How to present this for 10 marks</h2>
      <ol><li>Start with the definition and write “surplus basin → deficit basin” clearly.</li><li>Use the exact 2 + 4 + 4 mark structure from the supplied scheme.</li><li>Explain all four objectives separately with one or two lines each.</li><li>For India, name both groups of basins and explain the Godavari–Krishna link example.</li><li>Draw the transfer-flow diagram with donor basin, transfer link and receiving basin.</li><li>Conclude with scientific assessment and sustainable water management.</li></ol>
    </section>

    <section className="ibwt-sources">
      <div className="ibwt-section-label">SOURCE REFERENCES &amp; ACADEMIC ACCURACY</div>
      <h2>References used for this answer</h2>
      <ul>
        <li><strong>VTU Scheme of Evaluation, Q3(b), viewer/source page 3:</strong> concept (2 marks), objectives (4 marks) and importance in India with surplus/deficit basins (4 marks), as supplied in the scheme transcription.</li>
        <li><strong>BCV755B Full Notes, Module 2, PDF pages 17–18/57:</strong> examples of water-surplus and water-deficit basins and the NWDA estimates transcribed in the existing answer.</li>
        <li><strong>BCV755B Full Notes, PDF page 19/57:</strong> proposed Godavari (Inchampalli)–Krishna (Pulichintala) link and National River Linking Project.</li>
        <li><strong>BCV755B Full Notes, PDF page 20/57:</strong> environmental, displacement, financial and inter-state issues to consider.</li>
        <li><strong>Figure numbers:</strong> the notes do not assign a numbered figure specifically to this IBWT schematic; each diagram is original and is not a numbered PDF figure. Both are original study schematics (Study Figures 1 and 2), not copied official figures.</li>
      </ul>
      <div className="ibwt-source-note"><strong>Academic note:</strong> The scheme's 2 + 4 + 4 allocation is followed exactly. Basin labels and the Godavari–Krishna example are retained from the existing repository answer based on the supplied notes. No claim is made that every proposed transfer is feasible or environmentally acceptable without project-specific assessment.</div>
    </section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
