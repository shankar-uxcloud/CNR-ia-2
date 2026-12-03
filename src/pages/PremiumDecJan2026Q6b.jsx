import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, FileText, Gauge, Leaf, MapPin, RefreshCw, ShieldCheck, Sparkles, Wind, Zap } from 'lucide-react';
import './PremiumDecJan2026Q6b.css';

const standards = [
  { pollutant: 'Sulphur dioxide', symbol: 'SO₂', unit: 'µg/m³', limits: 'Annual 50 · 24 h 80', eco: 'Annual 20 · 24 h 80', note: 'Annual limit is lower in notified ecologically sensitive areas.' },
  { pollutant: 'Nitrogen dioxide', symbol: 'NO₂', unit: 'µg/m³', limits: 'Annual 40 · 24 h 80', eco: 'Annual 30 · 24 h 80', note: 'Annual limit is lower in notified ecologically sensitive areas.' },
  { pollutant: 'Particulate matter (≤10 µm)', symbol: 'PM₁₀', unit: 'µg/m³', limits: 'Annual 60 · 24 h 100', eco: 'Annual 60 · 24 h 100' },
  { pollutant: 'Fine particulate matter (≤2.5 µm)', symbol: 'PM₂.₅', unit: 'µg/m³', limits: 'Annual 40 · 24 h 60', eco: 'Annual 40 · 24 h 60' },
  { pollutant: 'Ozone', symbol: 'O₃', unit: 'µg/m³', limits: '8 h 100 · 1 h 180', eco: '8 h 100 · 1 h 180' },
  { pollutant: 'Lead', symbol: 'Pb', unit: 'µg/m³', limits: 'Annual 0.50 · 24 h 1.0', eco: 'Annual 0.50 · 24 h 1.0' },
  { pollutant: 'Carbon monoxide', symbol: 'CO', unit: 'mg/m³', limits: '8 h 2 · 1 h 4', eco: '8 h 2 · 1 h 4' },
  { pollutant: 'Ammonia', symbol: 'NH₃', unit: 'µg/m³', limits: 'Annual 100 · 24 h 400', eco: 'Annual 100 · 24 h 400' },
  { pollutant: 'Benzene', symbol: 'C₆H₆', unit: 'µg/m³', limits: 'Annual 5', eco: 'Annual 5' },
  { pollutant: 'Benzo(a)pyrene (particulate phase)', symbol: 'BaP', unit: 'ng/m³', limits: 'Annual 1', eco: 'Annual 1' },
  { pollutant: 'Arsenic', symbol: 'As', unit: 'ng/m³', limits: 'Annual 6', eco: 'Annual 6' },
  { pollutant: 'Nickel', symbol: 'Ni', unit: 'ng/m³', limits: 'Annual 20', eco: 'Annual 20' },
];

function NaaqStandardsTable({ compact = false }) {
  return <div className={`p6b-table-wrap ${compact ? 'compact' : ''}`}>
    <table className="p6b-table">
      <caption>Revised Indian National Ambient Air Quality Standards — 2009</caption>
      <thead><tr><th scope="col">Pollutant</th><th scope="col">Industrial, residential, rural &amp; other areas</th><th scope="col">Notified ecologically sensitive areas</th></tr></thead>
      <tbody>{standards.map((item) => <tr key={item.symbol}>
        <th scope="row"><strong>{item.symbol}</strong><span>{item.pollutant}</span><small>{item.unit}</small></th>
        <td>{item.limits}</td><td>{item.eco}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

function SettingFlow() {
  return <section className="p6b-panel" aria-labelledby="p6b-setting-title">
    <div className="p6b-section-head"><span className="p6b-kicker">ORIGINAL STUDY FIGURE 1 · STANDARD-SETTING LOGIC</span><h2 id="p6b-setting-title">How ambient-air standards are established and used</h2><p>A study flow of the evidence-to-action process behind ambient-air standards.</p></div>
    <div className="p6b-flow">
      <div><span>01</span><b>Identify pollutants</b><small>Recognise important ambient pollutants and their sources.</small></div>
      <i aria-hidden="true">↓</i>
      <div><span>02</span><b>Review evidence</b><small>Consider health, ecological and exposure evidence and sensitive groups.</small></div>
      <i aria-hidden="true">↓</i>
      <div><span>03</span><b>Specify limits</b><small>Set concentration values, averaging periods and measurement requirements.</small></div>
      <i aria-hidden="true">↓</i>
      <div><span>04</span><b>Notify and monitor</b><small>Notify standards and compare measured ambient air with the limits.</small></div>
      <i aria-hidden="true">↓</i>
      <div><span>05</span><b>Review and revise</b><small>Update standards when new evidence, monitoring data and policy needs justify revision.</small></div>
    </div>
    <p className="p6b-figure-note">This is an original explanatory study schematic, not a verbatim statutory procedure or an official CPCB diagram.</p>
  </section>;
}

function CompliancePanel() {
  return <section className="p6b-panel" aria-labelledby="p6b-compliance-title">
    <div className="p6b-section-head"><span className="p6b-kicker">ORIGINAL STUDY FIGURE 2 · COMPLIANCE</span><h2 id="p6b-compliance-title">How monitoring results are assessed</h2></div>
    <div className="p6b-compliance">
      <div><Gauge/><b>Ambient monitoring</b><small>Measure pollutant concentrations at monitoring sites.</small></div>
      <span aria-hidden="true">→</span>
      <div><ClipboardCheck/><b>Compare with NAAQS</b><small>Use the matching pollutant and averaging period.</small></div>
      <span aria-hidden="true">→</span>
      <div><ShieldCheck/><b>Take action</b><small>Investigate exceedances and strengthen pollution control.</small></div>
    </div>
  </section>;
}

export default function PremiumDecJan2026Q6b() {
  return <main className="p6b-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="p6b-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 Solved</a>
    <header className="p6b-hero">
      <div className="p6b-hero-glow" aria-hidden="true"/>
      <div className="p6b-hero-content">
        <div className="p6b-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <h2>Q6(b) · National Ambient Air Quality Standards</h2>
        <div className="p6b-meta"><span><BookOpen/> Question 6(b)</span><span><CheckCircle2/> 10 marks</span><span><Wind/> Module 3 · Air</span></div>
      </div>
      <div className="p6b-score"><strong>06 <small>MARKS</small></strong><i/><strong>04 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div>
    </header>

    <nav className="p6b-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q6a">Q6(a) · Ozone depletion</a><a className="active" href="#/premium-dec-jan-2026-q6b" aria-current="page">Q6(b) · NAAQS</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>

    <section className="p6b-question">
      <span>ORIGINAL QUESTION · 6(b) · 10 MARKS</span>
      <h2>Explain brief about National Ambient Air quality Standards.</h2>
      <div><span>December 2025 / January 2026</span><span>Module 3 — Air</span><span>10 Marks</span></div>
    </section>

    <section className="p6b-intro"><div><Wind/><span>INTRODUCTION</span></div><p>Ambient air is the outdoor air surrounding people, communities and ecosystems. National Ambient Air Quality Standards (NAAQS) prescribe permissible concentrations of specified pollutants in ambient air over stated averaging periods. They provide a common benchmark for assessing outdoor air quality and protecting health and the environment.</p></section>

    <section className="p6b-answer" aria-labelledby="p6b-part-a-title">
      <div className="p6b-answer-title"><span className="p6b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="p6b-part-a-title">1. NAAQS — setting, role and revision <b>06 marks</b></h2><p>The supplied scheme groups these points into 6 marks and does not specify a further sub-mark split.</p></div>
      <article className="p6b-definition"><span>DEFINITION</span><h3>National Ambient Air Quality Standards</h3><p>NAAQS are notified concentration limits for selected pollutants in outdoor air, expressed with specified averaging periods such as annual, 24-hour, 8-hour or 1-hour averages. In India, the Central Pollution Control Board (CPCB) notified the revised standards on 18 November 2009 under the Air (Prevention and Control of Pollution) Act, 1981.</p></article>
      <div className="p6b-text-grid">
        <article><span>01 · SETTING THE STANDARDS</span><h3>How NAAQS are set</h3><ul><li>Identify pollutants that are important for ambient-air quality and public exposure.</li><li>Review scientific evidence on effects on human health, sensitive groups, vegetation, ecosystems and property.</li><li>Specify pollutant-wise concentration limits and suitable averaging periods.</li><li>Consider monitoring methods, data quality and the need for comparable measurements across locations.</li><li>Notify the standards and use monitoring results to assess ambient air quality and guide pollution-control action.</li></ul></article>
        <article><span>02 · ROLE OF NAAQS</span><h3>Importance and functions</h3><ul><li><b>Health protection:</b> establish ambient-air benchmarks to reduce exposure to harmful pollutants, including for sensitive groups.</li><li><b>Environmental protection:</b> provide limits intended to protect vegetation, ecosystems and property.</li><li><b>Uniform assessment:</b> provide a common national yardstick for comparing air quality between locations.</li><li><b>Monitoring:</b> guide the design and assessment of ambient-air monitoring programmes.</li><li><b>Pollution management:</b> help authorities identify exceedances, plan control measures and review progress.</li></ul></article>
      </div>
      <article className="p6b-revision"><div><RefreshCw/><span>REVISION OF STANDARDS</span></div><p>India’s earlier national standards were notified in 1994. The revised NAAQS were notified on <strong>18 November 2009</strong>, superseding the earlier notifications. The revised schedule covers <strong>12 pollutants</strong> and specifies pollutant-wise averaging periods and concentration limits. Revision is important because scientific understanding, exposure information, monitoring capability and environmental priorities can change over time.</p><div className="p6b-timeline"><span><b>1994</b> Earlier national standards</span><i aria-hidden="true">→</i><span><b>18 Nov 2009</b> Revised 12-pollutant NAAQS notified</span></div></article>
      <div className="p6b-mark-tip"><Zap/><span><strong>Scoring focus — 6 marks:</strong> Explain what NAAQS are, how evidence and averaging periods inform standard setting, their health/environmental and monitoring roles, and the 1994-to-2009 revision.</span></div>
    </section>

    <section className="p6b-answer p6b-limits-answer" aria-labelledby="p6b-limits-title">
      <div className="p6b-answer-title"><span className="p6b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="p6b-limits-title">2. Parameters and acceptable limits <b>04 marks</b></h2><p>The 2009 schedule covers 12 pollutants. Values below are concentrations in ambient air; the averaging period and unit are part of each standard.</p></div>
      <NaaqStandardsTable/>
      <div className="p6b-note"><b>How to read the limits:</b> The first column of values applies to industrial, residential, rural and other areas. The second applies to ecologically sensitive areas notified by the Central Government. The annual SO₂ and NO₂ limits differ between these area categories; the other listed limits are the same.</div>
      <div className="p6b-note"><b>Compliance rules:</b> An annual standard is the annual arithmetic mean of at least 104 measurements at a site, taken twice a week at uniform 24-hour intervals. Applicable 24-hour, 8-hour or 1-hour values are to be complied with 98% of the time in a year. They may exceed the limit for 2% of the time, but not on two consecutive monitoring days.</div>
      <div className="p6b-mark-tip"><Zap/><span><strong>Scoring focus — 4 marks:</strong> Name all 12 pollutants and write the correct concentration, unit and averaging period. Do not omit the 1-hour / 8-hour standards for O₃ and CO.</span></div>
    </section>

    <section className="p6b-premium" aria-labelledby="p6b-part-b-title">
      <div className="p6b-section-head"><span className="p6b-kicker">PART B · SEPARATE PREMIUM NEON STUDY ANSWER</span><h2 id="p6b-part-b-title">NAAQS: the national air-quality rulebook</h2><p>Understand the purpose, remember the twelve parameters and connect standards with real-world monitoring.</p></div>
      <div className="p6b-neon-grid">
        <article className="cyan"><span>01 · WHY</span><h3>Protect what matters</h3><p>Set ambient-air benchmarks to protect people, sensitive groups, vegetation, ecosystems and property.</p></article>
        <article className="violet"><span>02 · WHAT</span><h3>12 pollutants</h3><p>Four familiar groups: gases (SO₂, NO₂, O₃, CO, NH₃), particles (PM₁₀, PM₂.₅), metals (Pb, As, Ni) and organic compounds (benzene, BaP).</p></article>
        <article className="emerald"><span>03 · HOW</span><h3>Compare like with like</h3><p>Use the correct pollutant, unit, location category and averaging period before deciding whether a measured value meets the standard.</p></article>
        <article className="pink"><span>04 · THEN</span><h3>Review and act</h3><p>Monitoring identifies exceedances. Authorities can investigate sources, strengthen controls and review standards as evidence develops.</p></article>
      </div>
      <SettingFlow/>
      <CompliancePanel/>
      <div className="p6b-memory"><span>MEMORY CUE · 12 POLLUTANTS</span><p><b>SO–NO–PM–O–Pb–CO–NH–B–BaP–As–Ni</b></p><small>SO₂ · NO₂ · PM₁₀ · PM₂.₅ · O₃ · Pb · CO · NH₃ · Benzene · BaP · Arsenic · Nickel</small></div>
      <div className="p6b-revision-strip"><span>FAST REVISION</span><b>1994 → 2009</b><b>12 pollutants</b><b>Annual / 24 h / 8 h / 1 h</b><b>98% compliance rule</b></div>
      <NaaqStandardsTable compact/>
    </section>

    <section className="p6b-conclusion"><span>CONCLUSION</span><p>NAAQS provide nationally notified limits for major ambient-air pollutants. By setting measurable benchmarks, supporting monitoring and guiding pollution-control action, they help protect public health and the environment.</p></section>
    <section className="p6b-exam-tips"><span>EXAM-WRITING TIPS</span><ol><li>Start with the definition and identify CPCB and the 2009 revision.</li><li>Write the setting, role and revision points under separate headings for the 6-mark part.</li><li>For the 4-mark part, use a compact table and retain each averaging period and unit.</li><li>Remember that SO₂ and NO₂ have different annual limits in notified ecologically sensitive areas.</li><li>Finish with the annual sampling and 98% compliance notes if time permits.</li></ol></section>
    <section className="p6b-references"><span>SOURCE REFERENCES &amp; ACADEMIC ACCURACY</span><ul>
      <li>BCV755B Full Notes, Module 3 — Air, PDF viewer page 25: NAAQS introduction and selected pollutant limits, as recorded in the repository’s source audit.</li>
      <li>Central Pollution Control Board, Revised National Ambient Air Quality Standards (notification dated 18 November 2009), reproduced in CPCB NAAQS document, Annexure 2, PDF viewer page 97.</li>
      <li>Ministry of Environment, Forest and Climate Change, National Clean Air Programme report, NAAQS section and Table 2: objectives, pollutant limits and compliance notes.</li>
      <li>The flow diagrams are original study schematics; the pollutant limits are transcribed from the official 2009 schedule.</li>
    </ul><div className="p6b-source-links"><a href="https://cpcb.nic.in/upload/NAAQS_2019.pdf#page=104" target="_blank" rel="noreferrer"><FileText size={15}/> CPCB NAAQS document · Annexure 2</a><a href="https://moef.gov.in/uploads/2019/05/NCAP_Report.pdf#page=24" target="_blank" rel="noreferrer"><FileText size={15}/> MoEFCC National Clean Air Programme report</a></div></section>
  </main>;
}
