import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Factory, HeartPulse, Leaf, MapPinned, ShieldCheck, Sparkles, Wind, Zap } from 'lucide-react';
import './PremiumDecJan2026Q6b.css';

const limits = [
  { pollutant:'Sulphur dioxide (SO₂)', symbol:'SO₂', unit:'µg/m³', period:'Annual / 24 hours', general:'50 / 80', sensitive:'20 / 80', tone:'cyan' },
  { pollutant:'Nitrogen dioxide (NO₂)', symbol:'NO₂', unit:'µg/m³', period:'Annual / 24 hours', general:'40 / 80', sensitive:'30 / 80', tone:'violet' },
  { pollutant:'Particulate matter (PM₁₀)', symbol:'PM₁₀', unit:'µg/m³', period:'Annual / 24 hours', general:'60 / 100', sensitive:'60 / 100', tone:'emerald' },
  { pollutant:'Fine particulate matter (PM₂.₅)', symbol:'PM₂.₅', unit:'µg/m³', period:'Annual / 24 hours', general:'40 / 60', sensitive:'40 / 60', tone:'pink' },
  { pollutant:'Ozone (O₃)', symbol:'O₃', unit:'µg/m³', period:'8 hours / 1 hour', general:'100 / 180', sensitive:'100 / 180', tone:'amber' },
  { pollutant:'Lead (Pb)', symbol:'Pb', unit:'µg/m³', period:'Annual / 24 hours', general:'0.50 / 1.0', sensitive:'0.50 / 1.0', tone:'violet' },
  { pollutant:'Carbon monoxide (CO)', symbol:'CO', unit:'mg/m³', period:'8 hours / 1 hour', general:'2 / 4', sensitive:'2 / 4', tone:'cyan' },
  { pollutant:'Ammonia (NH₃)', symbol:'NH₃', unit:'µg/m³', period:'Annual / 24 hours', general:'100 / 400', sensitive:'100 / 400', tone:'emerald' },
  { pollutant:'Benzene (C₆H₆)', symbol:'C₆H₆', unit:'µg/m³', period:'Annual', general:'5', sensitive:'5', tone:'pink' },
  { pollutant:'Benzo(a)pyrene (BaP)', symbol:'BaP', unit:'ng/m³', period:'Annual', general:'1', sensitive:'1', tone:'amber' },
  { pollutant:'Arsenic (As)', symbol:'As', unit:'ng/m³', period:'Annual', general:'6', sensitive:'6', tone:'violet' },
  { pollutant:'Nickel (Ni)', symbol:'Ni', unit:'ng/m³', period:'Annual', general:'20', sensitive:'20', tone:'cyan' },
];

function StandardsTable() {
  return <div className="p6b-table-wrap"><table className="p6b-table"><caption>Revised Indian NAAQS · CPCB notification dated 18 November 2009</caption><thead><tr><th>Pollutant</th><th>Averaging period</th><th>Industrial, residential, rural &amp; other areas</th><th>Ecologically sensitive areas</th></tr></thead><tbody>{limits.map((item)=><tr key={item.symbol}><th scope="row"><span className="p6b-symbol">{item.symbol}</span><span>{item.pollutant}</span><small>{item.unit}</small></th><td>{item.period}</td><td><strong>{item.general}</strong></td><td><strong>{item.sensitive}</strong></td></tr>)}</tbody></table></div>;
}

function SettingFlow() {
  const steps = [
    ['01','Review existing standards','Assess the earlier limits and identify the need for revision.'],
    ['02','Scientific and health evidence','Consider pollutant effects, exposure and available scientific evidence.'],
    ['03','Expert technical review','CPCB undertook the review with technical input from IIT Kanpur.'],
    ['04','Notify revised limits','The revised NAAQS were notified on 18 November 2009 under the Air Act framework.'],
    ['05','Monitor and review','Ambient-air monitoring and new evidence inform future evaluation of standards.'],
  ];
  return <div className="p6b-setting-flow">{steps.map(([n,title,detail],i)=><article key={n} className="p6b-flow-step"><span>{n}</span><div><h4>{title}</h4><p>{detail}</p></div>{i!==steps.length-1&&<b aria-hidden="true">↓</b>}</article>)}</div>;
}

function StandardsConceptMap(){
  return <section className="p6b-panel p6b-concept" aria-labelledby="p6b-map-title"><div className="p6b-kicker">ORIGINAL STUDY FIGURE 1 · CONCEPT MAP</div><h2 id="p6b-map-title">From standard-setting to cleaner ambient air</h2><p className="p6b-muted">The standards connect scientific review, measurable limits, monitoring and public-health protection.</p>
    <div className="p6b-map-root"><Wind/><strong>NAAQS</strong><span>National Ambient Air Quality Standards</span></div>
    <div className="p6b-map-connect" aria-hidden="true">↓</div>
    <div className="p6b-map-branches">
      <article className="cyan"><HeartPulse/><b>Protect health</b><span>Reduce exposure to harmful pollutant concentrations</span></article>
      <article className="violet"><MapPinned/><b>Guide monitoring</b><span>Compare measured ambient air with notified limits</span></article>
      <article className="emerald"><Factory/><b>Support control action</b><span>Identify pollution concerns and guide mitigation planning</span></article>
      <article className="pink"><Leaf/><b>Protect environment</b><span>Improve air quality and environmental well-being</span></article>
    </div>
    <div className="p6b-map-outcome"><ShieldCheck/><strong>Healthier air · informed decisions · environmental protection</strong></div>
    <p className="p6b-figure-note">Original study schematic prepared for revision. It is not an official CPCB diagram or a reproduced figure from the supplied notes.</p>
  </section>;
}

export default function PremiumDecJan2026Q6b(){
  return <main className="p6b-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="p6b-back" href="#/premium-dec-jan-2026-q6a"><ArrowLeft size={16}/> Back to Premium Q6(a) · Ozone depletion</a>
    <header className="p6b-hero"><div className="p6b-hero-glow" aria-hidden="true"/><div className="p6b-hero-content">
      <div className="p6b-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
      <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q6(b) · National Ambient Air Quality Standards (NAAQS)</h2>
      <div className="p6b-meta"><span><BookOpen/> Question 6(b)</span><span><CheckCircle2/> 10 marks</span><span><Wind/> Module 3 · Air</span></div>
    </div><div className="p6b-score"><strong>06 <small>MARKS</small></strong><i/><strong>04 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div></header>
    <nav className="p6b-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q5b">Q5(b) · Human-health effects</a><a href="#/premium-dec-jan-2026-q6a">Q6(a) · Ozone depletion</a><a className="active" href="#/premium-dec-jan-2026-q6b" aria-current="page">Q6(b) · NAAQS</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>

    <section className="p6b-question"><span>ORIGINAL VTU QUESTION · 6(b) · 10 MARKS</span><h2>Explain brief about National Ambient Air quality Standards.</h2><div><span>December 2025 / January 2026</span><span>Module 3 — Air</span><span>10 Marks</span></div></section>

    <section className="p6b-panel p6b-official" aria-labelledby="p6b-official-title">
      <div className="p6b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div><h2 id="p6b-official-title">National Ambient Air Quality Standards</h2>
      <p className="p6b-lead"><strong>Definition:</strong> National Ambient Air Quality Standards (NAAQS) are notified limits for the concentration of specified pollutants in the surrounding outdoor air (ambient air), measured over stated averaging periods. They provide a common benchmark for assessing ambient-air quality and protecting public health and the environment.</p>
      <div className="p6b-mark-split"><article><b>06 MARKS</b><span>Brief information on setting NAAQS, its role and revision of standards</span></article><article><b>04 MARKS</b><span>Pollutant parameters and their acceptable concentration limits</span></article></div>
      <section className="p6b-official-group"><h3><span>01</span> Setting of NAAQS, role and revision <b>06 marks</b></h3>
        <p>In India, the Central Pollution Control Board (CPCB) is empowered under Section 16(2)(h) of the Air (Prevention and Control of Pollution) Act, 1981 to lay down standards for the quality of air. NAAQS specify acceptable concentrations of pollutants in ambient air; they are not emission limits for an individual chimney or vehicle.</p>
        <ol>
          <li><strong>Review of earlier standards:</strong> Existing standards are examined in light of scientific knowledge, public-health concerns and the need to cover important pollutants.</li>
          <li><strong>Scientific and technical assessment:</strong> Pollutant characteristics, exposure and health/environmental effects are considered when evaluating suitable ambient concentration limits and averaging periods.</li>
          <li><strong>Expert review:</strong> The CPCB review of the earlier standards and inclusion of new parameters was undertaken in association with the Indian Institute of Technology (IIT), Kanpur.</li>
          <li><strong>Notification of revised standards:</strong> The revised Indian NAAQS were notified on 18 November 2009, superseding the earlier notifications of 11 April 1994 and 14 October 1998.</li>
          <li><strong>Role in air-quality management:</strong> NAAQS provide reference limits for ambient-air monitoring, comparison of measured concentrations, identification of pollution concerns and planning of pollution-control measures.</li>
          <li><strong>Revision of standards:</strong> Standards may be reviewed when scientific evidence, health-risk understanding, pollutant profiles, monitoring capability or environmental conditions change. Revision can update limits, averaging periods or the pollutants covered. The 2009 revision expanded the schedule to 12 pollutants.</li>
        </ol>
        <p className="p6b-note"><strong>Accuracy note:</strong> The supplied evaluation scheme does not provide a more detailed step-by-step standard-setting procedure or a sub-mark split within these 6 marks. The explanation above adds context from official CPCB / Government of India material; it does not claim an unpublished VTU marking breakdown.</p>
      </section>
      <section className="p6b-official-group p6b-parameters"><h3><span>02</span> Parameters and acceptable limits <b>04 marks</b></h3>
        <p>The 2009 Indian NAAQS specify limits for 12 pollutants. The values below are shown as <strong>general areas / ecologically sensitive areas</strong>. Where two averaging periods are shown, values follow the order stated in the period column.</p>
        <StandardsTable/>
        <p className="p6b-note"><strong>How to read the table:</strong> SO₂ annual values are 50 / 20 µg/m³ for general / sensitive areas; its 24-hour value is 80 µg/m³ in both. For pollutants with two averaging periods, the paired limits in each area column correspond to those periods in the same order.</p><p className="p6b-note"><strong>Compliance convention:</strong> The annual arithmetic mean is based on at least 104 measurements in a year at a site, taken twice a week at uniform intervals. Applicable 24-hour, 8-hour or 1-hour values are to be met 98% of the time in a year; exceedance is permitted on 2% of occasions, but not on two consecutive days of monitoring.</p>
      </section>
      <p className="p6b-conclusion"><strong>Conclusion:</strong> NAAQS provide scientifically reviewed ambient-air concentration limits for important pollutants. They support air-quality monitoring, comparison and pollution-control planning, helping protect human health and the environment.</p>
    </section>

    <section className="p6b-panel p6b-visual" aria-labelledby="p6b-visual-title"><div className="p6b-kicker">PART B · SEPARATE PREMIUM NEON VISUAL STUDY ANSWER</div><h2 id="p6b-visual-title">Understand NAAQS as a living air-quality framework</h2><p className="p6b-muted">Explore the setting process, the purpose of standards and the pollutant groups, then connect them in the concept map.</p>
      <div className="p6b-visual-cards">
        <article className="cyan"><span>01 · WHY</span><HeartPulse/><h3>Health protection</h3><p>Ambient limits help assess pollutant exposure and support decisions intended to reduce risks to people, especially sensitive groups.</p></article>
        <article className="violet"><span>02 · WHAT</span><Wind/><h3>Measurable benchmarks</h3><p>Pollutant-specific limits are paired with averaging periods so measured ambient concentrations can be assessed consistently.</p></article>
        <article className="emerald"><span>03 · HOW</span><MapPinned/><h3>Monitoring and action</h3><p>Monitoring data can be compared with NAAQS to identify concerns, prioritise locations and guide air-pollution management.</p></article>
        <article className="pink"><span>04 · WHEN</span><Zap/><h3>Review and revision</h3><p>Standards are reviewed as evidence, pollutant patterns and monitoring knowledge develop; India's revised schedule was notified in 2009.</p></article>
      </div>
      <section className="p6b-panel p6b-setting"><div className="p6b-kicker">VISUAL PROCESS · STANDARD SETTING</div><h3>How the framework is developed and used</h3><SettingFlow/></section>
      <div className="p6b-pollutant-groups"><article><b>PARTICULATES</b><strong>PM₁₀ · PM₂.₅</strong><span>Particles suspended in ambient air</span></article><article><b>GASES</b><strong>SO₂ · NO₂ · O₃ · CO · NH₃</strong><span>Gaseous pollutant indicators</span></article><article><b>TOXIC TRACE POLLUTANTS</b><strong>Pb · Benzene · BaP · As · Ni</strong><span>Metals and organic pollutants</span></article></div>
      <StandardsConceptMap/>
    </section>

    <section className="p6b-panel p6b-revision"><div className="p6b-kicker">QUICK REVISION · MEMORY CUES</div><h2>Remember: S – R – P</h2><div className="p6b-memory"><article><b>S</b><strong>Setting</strong><span>CPCB · Air Act 1981 · scientific review · IIT Kanpur · notified 18 Nov 2009</span></article><article><b>R</b><strong>Role and revision</strong><span>Ambient benchmark · monitoring · comparison · control planning · periodic review</span></article><article><b>P</b><strong>Pollutants</strong><span>SO₂ · NO₂ · PM₂.₅ · PM₁₀ · CO · O₃ · Pb · NH₃ + four others</span></article></div><div className="p6b-fast-facts"><span><b>12</b> pollutants in the 2009 schedule</span><span><b>2009</b> revised standards notification</span><span><b>98%</b> compliance rule for short-term averages</span></div></section>

    <section className="p6b-panel p6b-tips"><div className="p6b-kicker">VTU EXAM-WRITING TIPS</div><h2>How to present this 10-mark answer</h2><ol><li>Begin with the definition of NAAQS and distinguish ambient-air limits from source emission limits.</li><li>For the first 6 marks, explain CPCB's role, the Air Act basis, review, notification, purpose and revision.</li><li>For the remaining 4 marks, write the pollutant names, units, averaging periods and acceptable limits in a compact table.</li><li>Prioritise the eight pollutants explicitly named in the supplied scheme, then add the other four notified pollutants if time permits.</li><li>Remember that SO₂ and NO₂ have different annual limits for ecologically sensitive areas; most other listed limits are the same across the two area categories.</li><li>End with one sentence connecting standards to monitoring, pollution control and health protection.</li></ol></section>

    <section className="p6b-panel p6b-sources"><div className="p6b-kicker">SOURCE REFERENCES &amp; ACADEMIC ACCURACY</div><h2>References and scope notes</h2><ul>
      <li><strong>User-supplied VTU Scheme of Evaluation, Q6(b):</strong> NAAQS setting, role and revision — 6 marks; pollutant parameters and acceptable limits — 4 marks. The original wording and total of 10 marks are preserved.</li>
      <li><strong>BCV755B Full Notes:</strong> the pasted source excerpt available with this task ends in Module 1 and does not include the Module 3 NAAQS pages. Therefore, no Module 3 PDF page or figure number is claimed for this answer.</li>
      <li><strong>Central Pollution Control Board (CPCB), Revised NAAQS notification dated 18 November 2009:</strong> official pollutant schedule, averaging periods and concentration limits. <a href="https://cpcb.nic.in/displaypdf.php?id=bWFudWFsLW1vbml0b3JpbmcvQVFJX05BTVBfUmVwX1NlcHRlbWJlcjIwMTYucGRm#page=8" target="_blank" rel="noreferrer">View CPCB standards table</a>.</li>
      <li><strong>Press Information Bureau, Ministry of Environment and Forests, 18 November 2009:</strong> notification history and CPCB/IIT Kanpur review context. <a href="https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&amp;reg=48&amp;relid=54189" target="_blank" rel="noreferrer">View Government of India release</a>.</li>
      <li><strong>Study Figures 1 and 2:</strong> original learning schematics, not official CPCB or VTU figures.</li>
    </ul><p className="p6b-note"><strong>Academic accuracy:</strong> Limits are transcribed from the 2009 Indian NAAQS schedule. Paired values are annual / 24-hour for SO₂, NO₂, PM₁₀, PM₂.₅, Pb and NH₃; 8-hour / 1-hour for O₃ and CO. The supplied evaluation scheme does not specify the required area category, so both categories are shown. The complete full-notes PDF pages were not included in the pasted source excerpt.</p></section>
    <footer className="p6b-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
