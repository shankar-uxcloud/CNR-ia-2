import { ArrowLeft, ArrowRight, Activity, BookOpen, ClipboardCheck, Droplets, Factory, Flame, Leaf, Recycle, ShieldCheck, Sparkles, Users, Wind } from 'lucide-react';
import './PremiumDecJan2026Q10a.css';

const stages = [
  { n: '01', title: 'Screening', detail: 'Checks whether the proposed project requires a detailed EIA study. Under the 2006 Notification, screening is a stage for Category B projects and activities.' },
  { n: '02', title: 'Scoping', detail: 'Identifies the important environmental issues and sets the Terms of Reference (ToR) for the assessment.' },
  { n: '03', title: 'EIA study & public consultation', detail: 'Studies baseline conditions, predicts likely impacts, examines alternatives and mitigation, and obtains public inputs where the notification requires consultation.' },
  { n: '04', title: 'Appraisal & decision', detail: 'The expert committee evaluates the proposal and recommends grant of prior Environmental Clearance with conditions or rejection, with reasons.' }
];

const importance = [
  { icon: Leaf, title: '1. Protects air quality and public health', detail: 'A thermal power plant may emit particulate matter, sulphur dioxide (SO₂), nitrogen oxides (NOₓ) and other pollutants. EIA predicts the likely emissions and dispersion, identifies nearby settlements and sensitive receptors, and helps plan suitable pollution-control systems and monitoring.' },
  { icon: Droplets, title: '2. Assesses water use and water pollution', detail: 'Thermal stations need water for steam generation, cooling and other plant operations. EIA evaluates water availability, competing local uses, wastewater treatment and the possible effects of heated or contaminated discharges on rivers, lakes and aquatic life.' },
  { icon: Recycle, title: '3. Plans fly-ash and solid-waste management', detail: 'Coal-based plants generate large quantities of fly ash and bottom ash. EIA examines ash collection, safe storage, transport and beneficial utilisation, and assesses the risks of dust, leaching and contamination of soil or groundwater.' },
  { icon: Activity, title: '4. Protects land, soil and biodiversity', detail: 'EIA examines the proposed site, land requirement, drainage, vegetation, wildlife habitats and nearby ecologically sensitive areas. It helps compare alternative sites and layouts and avoid or reduce damage to valuable ecosystems.' },
  { icon: Users, title: '5. Considers people and local communities', detail: 'The assessment identifies effects on nearby residents, livelihoods, traffic, noise and community resources. Public consultation, where applicable, brings local concerns into project planning and helps identify measures such as access management, safety arrangements and rehabilitation or resettlement planning when required.' },
  { icon: ShieldCheck, title: '6. Improves project design, safeguards and compliance', detail: 'EIA compares alternatives, recommends pollution-control and resource-efficiency measures, and prepares an Environmental Management Plan (EMP). Clearance conditions and follow-up monitoring provide a framework to check performance and correct problems during construction and operation.' }
];

function EIAProcessDiagram() {
  return (
    <section className="q10a-panel q10a-process" aria-labelledby="q10a-process-title">
      <div className="q10a-section-head"><span>ORIGINAL STUDY DIAGRAM · 01</span><h2 id="q10a-process-title">How EIA guides a project before approval</h2><p>A simplified learning flow based on the EIA Notification procedure. The exact stages applicable depend on the project category and provisions.</p></div>
      <div className="q10a-process-scroll" role="region" aria-label="Scrollable EIA process diagram" tabIndex="0">
        <svg viewBox="0 0 1040 250" role="img" aria-labelledby="q10a-svg-title q10a-svg-desc">
          <title id="q10a-svg-title">Environmental Impact Assessment process</title>
          <desc id="q10a-svg-desc">The flow proceeds from project proposal to screening, scoping, EIA study and public consultation where applicable, expert appraisal and a regulatory decision, followed by implementation of conditions and monitoring.</desc>
          <defs><linearGradient id="q10a-flow" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#22d3ee"/><stop offset=".55" stopColor="#a78bfa"/><stop offset="1" stopColor="#34d399"/></linearGradient></defs>
          <rect x="12" y="70" width="140" height="82" rx="13" fill="#0b1b32" stroke="#67e8f9" strokeWidth="2"/>
          <text x="82" y="104" textAnchor="middle" fill="#67e8f9" fontSize="14" fontWeight="900">PROJECT</text><text x="82" y="125" textAnchor="middle" fill="#e2e8f0" fontSize="13">PROPOSAL</text>
          {stages.map((stage,index)=>{
            const x=190+index*205;
            const color=['#67e8f9','#c4b5fd','#93c5fd','#6ee7b7'][index];
            return <g key={stage.n}><path d={`M${index===0?152:190+(index-1)*205+150} 111 H${x}`} stroke="url(#q10a-flow)" strokeWidth="3" fill="none"/><rect x={x} y="70" width="150" height="82" rx="13" fill="#0b1b32" stroke={color} strokeWidth="2"/><text x={x+75} y="99" textAnchor="middle" fill={color} fontSize="11" fontWeight="900">{stage.n}</text><text x={x+75} y="124" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800">{stage.title}</text></g>;
          })}
          <path d="M955 111 H1010" stroke="url(#q10a-flow)" strokeWidth="3" fill="none"/>
          <text x="520" y="190" textAnchor="middle" fill="#cbd5e1" fontSize="12">Identify impacts → examine alternatives → plan mitigation → evaluate proposal</text>
          <text x="520" y="225" textAnchor="middle" fill="#94a3b8" fontSize="10">AFTER APPROVAL: IMPLEMENT CONDITIONS · ENVIRONMENTAL MONITORING · COMPLIANCE</text>
        </svg>
      </div>
      <p className="q10a-figure-note">Original educational schematic; not an official government figure. Public consultation is not required for every category or project type, and screening applies to Category B projects under the notification.</p>
    </section>
  );
}

function ThermalImpactMap() {
  const impacts = [
    ['AIR', 'PM · SO₂ · NOₓ · greenhouse gases'],
    ['WATER', 'Cooling demand · effluent · heat'],
    ['ASH & SOIL', 'Fly ash · bottom ash · leaching'],
    ['LAND & LIFE', 'Land take · habitat · communities']
  ];
  return (
    <section className="q10a-panel q10a-impact" aria-labelledby="q10a-impact-title">
      <div className="q10a-section-head"><span>ORIGINAL STUDY DIAGRAM · 02</span><h2 id="q10a-impact-title">Thermal power plant: impact areas assessed by EIA</h2><p>The assessment links each potential impact to prevention, mitigation and monitoring measures.</p></div>
      <div className="q10a-impact-grid">
        {impacts.map(([name,detail],index)=><article key={name}><b>0{index+1}</b><strong>{name}</strong><span>{detail}</span></article>)}
      </div>
      <div className="q10a-impact-outcome"><ClipboardCheck aria-hidden="true"/><span>Impact prediction + alternatives + mitigation + monitoring = better-informed project decision</span></div>
    </section>
  );
}

function ImportanceCards() {
  return <div className="q10a-importance-grid">{importance.map((item,index)=>{const Icon=item.icon;return <article className="q10a-importance-card" key={item.title}><div className="q10a-card-top"><b>{String(index+1).padStart(2,'0')}</b><Icon aria-hidden="true"/></div><h3>{item.title}</h3><p>{item.detail}</p></article>;})}</div>;
}

export default function PremiumDecJan2026Q10a() {
  return (
    <main className="q10a-page">
      <a className="q10a-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 Solved</a>
      <header className="q10a-hero">
        <div className="q10a-glow" aria-hidden="true"/>
        <div className="q10a-hero-copy">
          <div className="q10a-tags"><span>VTU · 2022 SCHEME</span><span>MODULE 05</span><span>DEC / JAN 2026</span></div>
          <p>PREMIUM SOLVED ANSWER · QUESTION 10(a)</p>
          <h1>Environmental <em>Impact Assessment</em></h1>
          <h2>Why EIA is important for projects such as thermal power plants</h2>
          <div className="q10a-meta"><span><BookOpen size={15}/> BCV755B · Conservation of Natural Resources</span><span><Factory size={15}/> Thermal power plant case study</span></div>
        </div>
        <div className="q10a-score"><strong>04</strong><span>EXPLAIN EIA</span><i/><strong>06</strong><span>IMPORTANCE & NEED</span><label>OFFICIAL SCHEME SPLIT · 10 MARKS</label></div>
      </header>

      <nav className="q10a-anchor-nav" aria-label="Question sections">
        <a href="#q10a-question">Question</a><a href="#q10a-official">Official answer</a><a href="#q10a-neon">Neon study</a><a href="#q10a-process">EIA process</a><a href="#q10a-impact">Thermal plant map</a><a href="#q10a-revision">Revision</a><a href="#q10a-sources">Sources</a>
      </nav>

      <section className="q10a-panel q10a-question" id="q10a-question" aria-labelledby="q10a-question-title">
        <span className="q10a-kicker">01 · ORIGINAL VTU QUESTION</span>
        <h2 id="q10a-question-title">Explain the importance of ElA in implementing projects like thermal power plant. 10m</h2>
        <div><span>Question 10(a)</span><span>Module 5</span><span>Maximum marks: 10</span><span>Part B</span></div>
        <p>The supplied wording is preserved, including “ElA”. In the answer, the standard term is Environmental Impact Assessment (EIA).</p>
      </section>

      <section className="q10a-panel q10a-official" id="q10a-official" aria-labelledby="q10a-official-title">
        <div className="q10a-section-head"><span>02 · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="q10a-official-title">EIA and its importance in thermal power projects</h2><p>The supplied evaluation scheme allocates 4 marks to explaining EIA and 6 marks to explaining its importance in projects and why it is needed. No further sub-mark distribution has been supplied.</p></div>
        <div className="q10a-mark-strip"><article><strong>04</strong><span>Explain EIA</span></article><article><strong>06</strong><span>Importance and need</span></article><article><strong>10</strong><span>Total marks</span></article></div>

        <section className="q10a-answer-block definition">
          <div className="q10a-block-title"><span>PART A · EXPLAIN ENVIRONMENTAL IMPACT ASSESSMENT</span><b>4 MARKS</b></div>
          <p><strong>Environmental Impact Assessment (EIA)</strong> is a systematic process of identifying, predicting and evaluating the likely environmental and related social effects of a proposed project before a decision is taken to implement it. It helps the project authority and regulatory body understand possible adverse impacts and plan measures to avoid, minimise or manage them.</p>
          <p>EIA considers the existing environmental condition (baseline), project activities, possible impacts, alternatives, mitigation measures and an Environmental Management Plan (EMP). It is a planning and decision-support process; Environmental Clearance (EC) is the regulatory decision that may follow appraisal. EIA and EC are related, but they are not the same.</p>
          <h3>Main stages under the Indian EIA Notification procedure</h3>
          <ol>
            <li><strong>Screening:</strong> Determines the level of assessment for Category B projects and activities.</li>
            <li><strong>Scoping:</strong> Identifies key issues and fixes the Terms of Reference (ToR) for the EIA study.</li>
            <li><strong>Public consultation:</strong> Obtains concerns and suggestions from affected people and other stakeholders where this stage is applicable.</li>
            <li><strong>Appraisal:</strong> Expert committee evaluates the application, EIA report and other information and recommends grant of prior EC with conditions or rejection.</li>
          </ol>
          <p className="q10a-clarifier">The detailed EIA study commonly includes baseline data collection, impact prediction, analysis of alternatives, mitigation planning and preparation of the EMP. The notification does not apply every procedural stage identically to every project category.</p>
        </section>

        <section className="q10a-answer-block importance">
          <div className="q10a-block-title"><span>PART B · IMPORTANCE AND NEED OF EIA IN PROJECTS SUCH AS THERMAL POWER PLANTS</span><b>6 MARKS</b></div>
          <p>A thermal power plant can affect air, water, land, ecosystems and nearby communities during construction and operation. EIA is important for the following reasons:</p>
          <ol>
            {importance.map(item=><li key={item.title}><strong>{item.title.replace(/^\d+\. /,'')}:</strong> {item.detail}</li>)}
          </ol>
        </section>

        <div className="q10a-conclusion"><strong>Conclusion:</strong> EIA is an essential preventive planning tool for a thermal power project. By identifying impacts in advance, comparing alternatives, involving stakeholders where required and prescribing mitigation and monitoring measures, it supports environmentally responsible development and better-informed clearance decisions.</div>
        <div className="q10a-scheme-note"><ShieldCheck size={18}/><p><strong>Marking-scheme fidelity:</strong> The supplied scheme states “Explaining EIA → 4m” and “Explaining EIA importance in projects and its need → 6m”; the right column gives 10m. The answer follows this exact 4 + 6 structure without inventing marks for individual points.</p></div>
      </section>

      <section className="q10a-neon" id="q10a-neon" aria-labelledby="q10a-neon-title">
        <div className="q10a-section-head"><span>03 · PREMIUM NEON VISUAL STUDY ANSWER</span><h2 id="q10a-neon-title">Understand EIA through the thermal power example</h2><p>Use the process flow to remember how EIA works, then connect the six impact areas to the reasons a thermal power project needs assessment.</p></div>
        <div className="q10a-core"><span>CORE IDEA</span><h3>Predict before building · Prevent where possible · Mitigate where necessary · Monitor after approval</h3><p>EIA brings environmental evidence into project planning instead of waiting for damage to appear after construction or operation.</p></div>
        <div className="q10a-neon-subhead"><span>THE SIX REASONS · 6-MARK ANSWER</span><h3>Why does a thermal power project need EIA?</h3></div>
        <ImportanceCards/>
      </section>

      <div id="q10a-process"><EIAProcessDiagram/></div>
      <ThermalImpactMap/>

      <section className="q10a-panel q10a-revision" id="q10a-revision" aria-labelledby="q10a-revision-title">
        <span className="q10a-kicker">06 · QUICK REVISION / MEMORY CUES</span><h2 id="q10a-revision-title">Remember 4 + 6</h2>
        <div className="q10a-recall-grid">
          <article><b>04</b><strong>Explain EIA</strong><span>Definition · baseline · impacts · alternatives · mitigation · EMP · stages</span></article>
          <article><b>06</b><strong>Importance / need</strong><span>Air · water · ash · land & biodiversity · people · safeguards & monitoring</span></article>
        </div>
        <div className="q10a-revision-note"><strong>Recall chain:</strong> Define EIA → explain its procedure → connect the thermal plant to air, water, ash, land, people and compliance → conclude with sustainable development.</div>
      </section>

      <section className="q10a-panel q10a-tips" aria-labelledby="q10a-tips-title">
        <span className="q10a-kicker">07 · EXAM-WRITING TIPS</span><h2 id="q10a-tips-title">How to present this as a 10-mark answer</h2>
        <ol>
          <li>Reserve roughly 4 marks' worth of answer for a clear definition, purpose and main EIA stages.</li>
          <li>Use a separate heading for “Importance and need of EIA in thermal power projects” for the remaining 6 marks.</li>
          <li>Explain all six impact areas with one thermal-power-specific example each: emissions, cooling water, ash, land, community effects and monitoring.</li>
          <li>Draw the EIA process flow and, if time permits, the four-part thermal plant impact map.</li>
          <li>Underline terms such as baseline data, impact prediction, alternatives, mitigation, EMP, public consultation and monitoring.</li>
          <li>End by linking EIA to prevention, informed decisions and sustainable development.</li>
        </ol>
      </section>

      <section className="q10a-panel q10a-sources" id="q10a-sources" aria-labelledby="q10a-sources-title">
        <span className="q10a-kicker">08 · SOURCE REFERENCES & ACADEMIC ACCURACY</span><h2 id="q10a-sources-title">Official sources and study limitations</h2>
        <ul>
          <li><strong>Government of India, Ministry of Environment and Forests, EIA Notification S.O. 1533(E), 14 September 2006:</strong> paragraphs 2 and 7 describe prior EC requirements and the screening, scoping, public consultation and appraisal procedure. Thermal power plants are included in Schedule item 1(d), subject to the applicable amendments, thresholds and conditions.</li>
          <li><strong>Ministry of Environment, Forest and Climate Change — Environmental Impact Assessment (EIA) overview:</strong> describes EIA as a management tool for optimal use of natural resources and outlines expert appraisal and monitoring of clearance conditions.</li>
          <li><strong>MoEFCC — EIA Guidance Manuals:</strong> the Ministry's official index lists a dedicated Thermal Power Plants guidance manual. The manual's detailed page references were not independently verified for this answer.</li>
          <li><strong>VTU scheme:</strong> the exact 4 + 6 + 10 mark structure is reproduced from the text supplied in this request. The original question-paper PDF and BCV755B Module 5 notes were not attached, so no PDF page numbers or notes-specific claims are invented.</li>
        </ul>
        <div className="q10a-source-links">
          <a href="https://environmentclearance.nic.in/writereaddata/EIA_Notifications/1_SO1533E_14092006.pdf" target="_blank" rel="noreferrer">Official EIA Notification PDF <ArrowRight size={14}/></a>
          <a href="https://moef.gov.in/environmental-impact-assessment-eia?lang=en" target="_blank" rel="noreferrer">MoEFCC EIA overview <ArrowRight size={14}/></a>
          <a href="https://environmentclearance.nic.in/report/User_eia_manuals.aspx" target="_blank" rel="noreferrer">MoEFCC EIA guidance manuals <ArrowRight size={14}/></a>
        </div>
        <div className="q10a-accuracy"><strong>Accuracy note:</strong> The EIA Notification has been amended over time. Whether a particular thermal power project requires a specific study, public consultation or prior EC must be checked against the Schedule and amendments in force, including fuel, capacity, category, location, exemptions and applicable conditions. This page is an exam-study explanation, not a project-specific legal compliance opinion.</div>
      </section>

      <footer className="q10a-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2 · Q10(a)</span><a href="#/premium-dec-jan-2026-solved">Return to solved-answer index <ArrowRight size={15}/></a></footer>
    </main>
  );
}
