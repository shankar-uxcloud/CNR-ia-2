import { ArrowLeft, ArrowRight, BookOpen, Brain, HeartPulse, Eye, Activity, Sparkles, Wind, Zap, ShieldCheck } from 'lucide-react';
import './PremiumDecJan2026Q5b.css';

const effects = [
  {
    id: 'respiratory', number: '01', title: 'Respiratory system', tone: 'cyan', icon: Wind,
    summary: 'The lungs and airways receive polluted air first.',
    points: [
      ['Asthma', 'Air pollutants can irritate and inflame the airways, trigger asthma attacks and worsen existing asthma.'],
      ['Bronchitis', 'Repeated exposure to smoke, gases and fine particles can irritate the bronchial tubes and aggravate bronchitis.'],
      ['Lung infections', 'Pollution can impair the respiratory tract’s natural defence mechanisms and increase susceptibility to respiratory infections.'],
      ['Reduced lung function', 'Long-term exposure can reduce lung function and affect normal breathing, particularly in developing lungs.'],
    ],
  },
  {
    id: 'cardiovascular', number: '02', title: 'Cardiovascular effects', tone: 'rose', icon: HeartPulse,
    summary: 'Air pollution is also associated with effects on the heart and blood vessels.',
    points: [
      ['Heart and blood-vessel stress', 'Fine particulate pollution can contribute to inflammation and oxidative stress, affecting vascular function.'],
      ['Heart disease and stroke', 'Exposure to polluted air is associated with increased cardiovascular risk, including heart disease and stroke.'],
      ['Acute events', 'High-pollution episodes may aggravate existing heart conditions and can trigger acute events in susceptible people.'],
    ],
  },
  {
    id: 'neurological', number: '03', title: 'Neurological effects', tone: 'violet', icon: Brain,
    summary: 'Some pollutants can affect the nervous system and brain health.',
    points: [
      ['Brain and nervous-system effects', 'Certain air pollutants and toxic components of particulate matter are associated with neurological harm.'],
      ['Development and cognition', 'Exposure during early life may affect brain development and cognitive function, especially in children.'],
      ['Headache and discomfort', 'Polluted environments can also be associated with headaches and general discomfort during exposure.'],
    ],
  },
  {
    id: 'other', number: '04', title: 'Other health effects', tone: 'amber', icon: Eye,
    summary: 'Irritation and allergic responses can affect exposed body surfaces.',
    points: [
      ['Eyes', 'Smoke and irritating gases can cause burning, redness, watering and irritation of the eyes.'],
      ['Nose and throat', 'Pollutants can irritate the nasal passages and throat, causing sneezing, soreness and discomfort.'],
      ['Skin allergies', 'Contact with airborne particles and pollutants can aggravate skin irritation and allergic responses in susceptible people.'],
    ],
  },
  {
    id: 'long-term', number: '05', title: 'Long-term consequences', tone: 'emerald', icon: Activity,
    summary: 'Repeated or prolonged exposure can create a lasting public-health burden.',
    points: [
      ['Cancer', 'Long-term exposure to certain air pollutants, including carcinogenic components of polluted air, increases cancer risk, particularly lung cancer.'],
      ['Reduced life expectancy', 'Chronic exposure contributes to premature deaths and can shorten life expectancy through respiratory and cardiovascular disease.'],
      ['Increased hospital admissions', 'Pollution-related worsening of asthma, respiratory infections and heart or lung disease increases the need for hospital care.'],
    ],
  },
];

function HealthImpactDiagram() {
  return (
    <section className="p5b-diagram" aria-labelledby="p5b-diagram-title">
      <div className="p5b-kicker">VISUAL STUDY FIGURE 1 · ORIGINAL CONCEPT MAP</div>
      <h2 id="p5b-diagram-title">How air pollution affects human health</h2>
      <p className="p5b-muted">A single exposure pathway branches into the health-effect groups listed in the evaluation scheme.</p>
      <div className="p5b-svg-wrap">
        <svg viewBox="0 0 920 520" role="img" aria-labelledby="p5b-svg-title p5b-svg-desc">
          <title id="p5b-svg-title">Air pollution and human health concept map</title>
          <desc id="p5b-svg-desc">Air pollutants enter the body through exposure and are linked to respiratory, cardiovascular, neurological, other health effects and long-term consequences.</desc>
          <defs>
            <linearGradient id="p5bCore" x1="0" x2="1"><stop offset="0" stopColor="#0891b2"/><stop offset="1" stopColor="#6366f1"/></linearGradient>
            <filter id="p5bGlow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          </defs>
          <path d="M460 92 V145 M460 145 H125 V190 M460 145 H345 V190 M460 145 H575 V190 M460 145 H795 V190 M460 145 V365" fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeDasharray="7 7" opacity=".8"/>
          <rect x="310" y="22" width="300" height="70" rx="18" fill="#102a43" stroke="url(#p5bCore)" strokeWidth="2" filter="url(#p5bGlow)"/>
          <text x="460" y="52" textAnchor="middle" fill="#a5f3fc" fontSize="17" fontWeight="800">AIR POLLUTANTS</text>
          <text x="460" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="12">Gases · smoke · particulate matter</text>
          <rect x="335" y="112" width="250" height="52" rx="14" fill="#172554" stroke="#818cf8" strokeWidth="1.5"/>
          <text x="460" y="134" textAnchor="middle" fill="#c4b5fd" fontSize="14" fontWeight="800">HUMAN EXPOSURE</text>
          <text x="460" y="151" textAnchor="middle" fill="#e2e8f0" fontSize="11">Inhalation · contact</text>
          {[
            {x:25,c:'#22d3ee',title:'RESPIRATORY',a:'Asthma · bronchitis',b:'Lung infections · reduced function'},
            {x:245,c:'#fb7185',title:'CARDIOVASCULAR',a:'Heart and vessel effects',b:'Heart disease · stroke'},
            {x:465,c:'#a78bfa',title:'NEUROLOGICAL',a:'Nervous-system effects',b:'Brain development · cognition'},
            {x:685,c:'#fbbf24',title:'OTHER EFFECTS',a:'Eye · nose · throat irritation',b:'Skin allergies'},
          ].map((n) => (
            <g key={n.title}>
              <rect x={n.x} y="190" width="210" height="125" rx="15" fill="#0b1b2d" stroke={n.c} strokeWidth="1.8"/>
              <circle cx={n.x+18} cy="211" r="4" fill={n.c}/>
              <text x={n.x+105} y="236" textAnchor="middle" fill={n.c} fontSize="13" fontWeight="800">{n.title}</text>
              <text x={n.x+105} y="263" textAnchor="middle" fill="#e2e8f0" fontSize="11">{n.a}</text>
              <text x={n.x+105} y="283" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">{n.b}</text>
            </g>
          ))}
          <rect x="250" y="365" width="420" height="112" rx="18" fill="#102a25" stroke="#34d399" strokeWidth="2" filter="url(#p5bGlow)"/>
          <text x="460" y="393" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800">LONG-TERM CONSEQUENCES</text>
          <text x="460" y="423" textAnchor="middle" fill="#ecfdf5" fontSize="13">Cancer risk · reduced life expectancy</text>
          <text x="460" y="447" textAnchor="middle" fill="#ecfdf5" fontSize="13">Increased hospital admissions</text>
          <text x="460" y="498" textAnchor="middle" fill="#94a3b8" fontSize="10">Conceptual study schematic · not a sourced medical illustration</text>
        </svg>
      </div>
      <p className="p5b-diagram-note">The diagram groups the scheme’s listed effects. It is an original learning schematic, not an official VTU figure or a clinical causal model.</p>
    </section>
  );
}

function EffectCard({ item }) {
  const Icon = item.icon;
  return (
    <article className={`p5b-effect-card ${item.tone}`}>
      <div className="p5b-card-head">
        <span className="p5b-number">{item.number}</span>
        <span className="p5b-card-icon"><Icon aria-hidden="true"/></span>
        <div><h3>{item.title}</h3><p>{item.summary}</p></div>
      </div>
      <div className="p5b-card-points">
        {item.points.map(([title, detail]) => (
          <div className="p5b-point" key={title}><h4>{title}</h4><p>{detail}</p></div>
        ))}
      </div>
    </article>
  );
}

export default function PremiumDecJan2026Q5b() {
  return (
    <main className="p5b-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
      <a className="p5b-back" href="#/premium-dec-jan-2026-q5a"><ArrowLeft size={16}/> Previous · Premium Q5(a)</a>
      <header className="p5b-hero">
        <div className="p5b-hero-orb" aria-hidden="true"/>
        <div className="p5b-kicker"><Sparkles size={14}/> PREMIUM SOLVED SERIES · VTU 2022 SCHEME</div>
        <p className="p5b-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <h2>Q5(b) · Effects of air pollution on human health</h2>
        <div className="p5b-meta"><span><BookOpen/> Question 5(b)</span><span><ShieldCheck/> 10 marks</span><span><Wind/> Module 3 · Air</span></div>
      </header>

      <nav className="p5b-nav" aria-label="Premium question navigation">
        <a href="#/premium-dec-jan-2026-q5a">Q5(a) · Sources and classification</a>
        <a className="active" aria-current="page" href="#/premium-dec-jan-2026-q5b">Q5(b) · Human-health effects</a>
        <a href="#/premium-dec-jan-2026-solved">Premium solved series home</a>
      </nav>

      <section className="p5b-question" aria-labelledby="p5b-question-title">
        <div className="p5b-kicker">ORIGINAL VTU QUESTION · 5(b) · 10 MARKS</div>
        <h2 id="p5b-question-title">Explain the effects of air pollution on human health.</h2>
        <div className="p5b-question-meta"><span>December 2025 / January 2026</span><span>Module 3 — Air</span><span>10 Marks</span></div>
      </section>

      <section className="p5b-official" aria-labelledby="p5b-official-title">
        <div className="p5b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div>
        <h2 id="p5b-official-title">Effects of air pollution on human health</h2>
        <div className="p5b-scheme-note"><strong>Evaluation coverage · 10 marks</strong><span>Listing and explaining the five health-effect groups below. The supplied scheme does not state a verified sub-mark split for Q5(b).</span></div>
        <p className="p5b-intro"><strong>Introduction:</strong> Air pollution is the presence of harmful gases, smoke and particulate matter in the atmosphere at concentrations that can adversely affect human health. When people are exposed to polluted air, pollutants can irritate the respiratory tract and are associated with effects on other body systems. The nature and severity of effects depend on the pollutant and the level and duration of exposure.</p>

        <section className="p5b-official-group">
          <h3><span>1.</span> Effects on the respiratory system</h3>
          <p>The respiratory system is directly exposed when polluted air is inhaled. Air pollutants irritate and inflame the airways and can affect normal lung function.</p>
          <ul>
            <li><strong>Asthma:</strong> Pollutants can trigger asthma attacks and worsen existing asthma by irritating and narrowing the airways.</li>
            <li><strong>Bronchitis:</strong> Repeated exposure to smoke, gases and fine particles can inflame the bronchial tubes and aggravate bronchitis.</li>
            <li><strong>Lung infections:</strong> Pollution can weaken the respiratory tract’s defence mechanisms, increasing susceptibility to lung and other respiratory infections.</li>
            <li><strong>Reduced lung functioning:</strong> Prolonged exposure can impair normal lung function and make breathing less efficient.</li>
          </ul>
        </section>

        <section className="p5b-official-group rose">
          <h3><span>2.</span> Cardiovascular effects</h3>
          <p>Air pollution also affects the cardiovascular system, which consists of the heart and blood vessels. Fine particulate matter can contribute to inflammation and oxidative stress and is associated with impaired blood-vessel function. Exposure is linked with increased risk of heart disease and stroke, and severe pollution episodes can aggravate existing cardiovascular illness.</p>
        </section>

        <section className="p5b-official-group violet">
          <h3><span>3.</span> Neurological effects</h3>
          <p>Some air pollutants and fine particles are associated with effects on the nervous system. Exposure, particularly during early development, may affect brain development and cognitive function. These effects make children and other vulnerable groups important considerations in air-pollution control.</p>
        </section>

        <section className="p5b-official-group amber">
          <h3><span>4.</span> Other health effects</h3>
          <ul>
            <li><strong>Eye irritation:</strong> Smoke and irritating gases can cause redness, watering, burning and discomfort in the eyes.</li>
            <li><strong>Nose and throat irritation:</strong> Pollutants can irritate the nasal passages and throat, causing sneezing, soreness and discomfort.</li>
            <li><strong>Skin allergies:</strong> Airborne particles and pollutants can irritate the skin and aggravate allergic responses in susceptible individuals.</li>
          </ul>
        </section>

        <section className="p5b-official-group emerald">
          <h3><span>5.</span> Long-term consequences</h3>
          <ul>
            <li><strong>Cancer:</strong> Long-term exposure to certain carcinogenic air pollutants increases the risk of cancer, particularly lung cancer.</li>
            <li><strong>Reduced life expectancy:</strong> Chronic exposure contributes to premature mortality from respiratory and cardiovascular diseases and can shorten life expectancy.</li>
            <li><strong>Increased hospital admissions:</strong> Pollution can worsen asthma, respiratory infections and heart or lung diseases, increasing the need for hospital treatment.</li>
          </ul>
        </section>

        <p className="p5b-conclusion"><strong>Conclusion:</strong> Air pollution affects the respiratory, cardiovascular and nervous systems and can also cause eye, nose, throat and skin irritation. Prolonged exposure increases the risk of cancer, reduces life expectancy and adds to hospital admissions. Therefore, controlling air pollution is essential for protecting public health.</p>
      </section>

      <section className="p5b-visual" aria-labelledby="p5b-visual-title">
        <div className="p5b-kicker">PART B · PREMIUM NEON VISUAL STUDY ANSWER</div>
        <h2 id="p5b-visual-title">One polluted atmosphere. Five groups of health effects.</h2>
        <p className="p5b-muted">Explore each system separately, then use the concept map to connect the complete answer.</p>
        <div className="p5b-effect-grid">{effects.map((item) => <EffectCard item={item} key={item.id}/>)}</div>
        <HealthImpactDiagram/>
      </section>

      <section className="p5b-revision" aria-labelledby="p5b-revision-title">
        <div className="p5b-kicker">QUICK REVISION · MEMORY CUE</div>
        <h2 id="p5b-revision-title">Remember R – C – N – O – L</h2>
        <div className="p5b-memory-grid">
          <div><b>R</b><strong>Respiratory</strong><span>Asthma · bronchitis · infections · reduced lung function</span></div>
          <div><b>C</b><strong>Cardiovascular</strong><span>Heart and blood-vessel effects · heart disease · stroke</span></div>
          <div><b>N</b><strong>Neurological</strong><span>Nervous system · brain development · cognition</span></div>
          <div><b>O</b><strong>Other effects</strong><span>Eyes · nose · throat · skin allergies</span></div>
          <div><b>L</b><strong>Long-term</strong><span>Cancer · reduced life expectancy · hospital admissions</span></div>
        </div>
      </section>

      <section className="p5b-tips" aria-labelledby="p5b-tips-title">
        <div className="p5b-kicker">VTU EXAM-WRITING TIPS</div>
        <h2 id="p5b-tips-title">How to present this 10-mark answer</h2>
        <ol>
          <li>Write the original question heading and begin with a concise definition/introduction.</li>
          <li>Use five clearly numbered headings: respiratory, cardiovascular, neurological, other effects and long-term consequences.</li>
          <li>Under respiratory effects, explicitly list asthma, bronchitis, lung infections and reduced lung functioning.</li>
          <li>Do not omit eye, nose and throat irritation or skin allergies under other effects.</li>
          <li>Finish with cancer, reduced life expectancy and increased hospital admissions.</li>
          <li>Explain each listed point in one or two clear sentences; do not replace explanation with a list alone.</li>
        </ol>
      </section>

      <section className="p5b-sources" aria-labelledby="p5b-sources-title">
        <div className="p5b-kicker">SOURCE REFERENCES &amp; ACADEMIC ACCURACY</div>
        <h2 id="p5b-sources-title">References and scope notes</h2>
        <ul>
          <li><strong>Original BCV755B Dec. 2025 / Jan. 2026 question paper, PDF viewer page 1:</strong> Q5(b) is recorded in the repository question data as “Explain the effects of air pollution on human health.”</li>
          <li><strong>VTU Scheme of Evaluation, Q5(b):</strong> the supplied scheme lists respiratory effects (asthma, bronchitis, lung infections and reduced lung functioning), cardiovascular effects, neurological effects, eye/nose/throat irritation, skin allergies, and long-term consequences (cancer, reduced life expectancy and increased hospital admissions). The repository evaluation data records this as 10 marks. No unsupported sub-mark allocation is added.</li>
          <li><strong>BCV755B Full Notes, Module 3, PDF viewer pages 25–26:</strong> the repository’s source map identifies these pages for the human-health effects discussion. Page references use PDF viewer pagination; no printed page or figure number is inferred.</li>
          <li><strong>Study Figure 1:</strong> original concept map created for this answer. It is not an official VTU figure or a reproduced figure from the notes.</li>
        </ul>
        <p><strong>Academic accuracy note:</strong> The answer follows the supplied Q5(b) assessment categories. Explanatory detail clarifies each category; no numerical health-risk estimates, official figure numbers or unverified page references are claimed.</p>
      </section>

      <footer className="p5b-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
    </main>
  );
}
