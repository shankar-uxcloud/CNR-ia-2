import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Compass, Leaf, Landmark, Sparkles, Sprout, Trees, Waves, Wind } from 'lucide-react';
import './PremiumDecJan2026.css';

const ecological = [
  {
    title: 'Habitat for biodiversity',
    icon: Trees,
    detail: 'Land provides natural habitats for plants, animals and microorganisms. Forests, grasslands, wetlands and other terrestrial ecosystems offer food, shelter and breeding spaces for different species.',
    cue: 'Habitats · Flora · Fauna'
  },
  {
    title: 'Nutrient cycling',
    icon: Sprout,
    detail: 'Dead plants and animals decompose on land. Decomposers return essential nutrients to the soil, where they become available again for plant growth and ecosystem productivity.',
    cue: 'Decomposition · Nutrient return'
  },
  {
    title: 'Water regulation',
    icon: Waves,
    detail: 'Land and healthy soil allow rainwater to infiltrate and recharge groundwater. Vegetation and soil also slow surface runoff, helping reduce floods and maintain water availability.',
    cue: 'Infiltration · Groundwater · Runoff'
  },
  {
    title: 'Carbon sequestration',
    icon: Wind,
    detail: 'Forests, vegetation and soils absorb and store carbon. This removes carbon dioxide from the atmosphere and helps regulate climate and mitigate global warming.',
    cue: 'Carbon storage · Climate regulation'
  },
  {
    title: 'Erosion control',
    icon: Compass,
    detail: 'Plant cover and roots bind soil particles and reduce their removal by wind and flowing water. This protects topsoil, maintains land stability and helps conserve soil fertility.',
    cue: 'Root binding · Soil protection'
  },
  {
    title: 'Biodiversity support',
    icon: Leaf,
    detail: 'Different land ecosystems support interconnected food webs and ecological interactions. A variety of habitats helps species survive and contributes to ecosystem balance and resilience.',
    cue: 'Food webs · Ecosystem balance'
  },
  {
    title: 'Plant growth',
    icon: Sprout,
    detail: 'Land provides the physical space and soil environment needed by plants. Soil supplies anchorage, water and nutrients, allowing vegetation to grow and sustain terrestrial food chains.',
    cue: 'Anchorage · Water · Nutrients'
  }
];

const economic = [
  {
    title: 'Agricultural productivity',
    icon: Sprout,
    detail: 'Fertile land is the foundation of crop cultivation and livestock-related activities. Productive land supports agricultural output and supplies raw materials for agro-based industries.',
    cue: 'Crop production · Raw materials'
  },
  {
    title: 'Food security',
    icon: BookOpen,
    detail: 'Agricultural land supports a dependable supply of food for the population. Conserving productive land helps maintain long-term food availability and reduces pressure on limited resources.',
    cue: 'Food supply · Long-term production'
  },
  {
    title: 'Livelihoods and rural economies',
    icon: Landmark,
    detail: 'Farming, forestry, grazing and other land-based activities provide employment and income to farmers, labourers and rural communities, strengthening local economies.',
    cue: 'Employment · Income · Rural support'
  },
  {
    title: 'Ecosystem services',
    icon: Trees,
    detail: 'Land-based ecosystems provide economically valuable services such as pollination, water regulation, soil fertility, water purification and carbon storage. These services support production and human well-being.',
    cue: 'Pollination · Water · Soil fertility'
  },
  {
    title: 'Carbon markets',
    icon: Wind,
    detail: 'Forests and other land ecosystems store carbon. Verified conservation and carbon-sequestration activities can contribute to carbon-credit mechanisms and create economic incentives for protecting ecosystems.',
    cue: 'Carbon storage · Carbon credits'
  },
  {
    title: 'Land value and real estate',
    icon: Landmark,
    detail: 'Land is a valuable economic asset used for houses, commercial buildings, industries, roads and public infrastructure. Its location, access and permitted use influence its real-estate value.',
    cue: 'Property · Infrastructure · Development'
  }
];

function MarkSection({ title, markLabel, tone, items }) {
  return (
    <section className={`premium-answer-panel premium-${tone}`}>
      <div className="premium-panel-heading">
        <div>
          <span className="premium-kicker">{tone === 'eco' ? 'ECOLOGICAL VALUE' : 'ECONOMIC VALUE'}</span>
          <h2>{title}</h2>
        </div>
        <span className="premium-mark-pill">{markLabel}</span>
      </div>
      <div className="premium-points-grid">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <article className="premium-point" key={item.title}>
              <div className="premium-point-top">
                <span className="premium-point-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="premium-point-icon"><Icon size={18} aria-hidden="true" /></span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <span className="premium-memory-cue">{item.cue}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function LandImportanceDiagram() {
  return (
    <section className="premium-diagram-panel" aria-labelledby="premium-diagram-title">
      <div className="premium-diagram-heading">
        <div>
          <span className="premium-kicker">VISUAL REVISION · STUDY FIGURE 1</span>
          <h2 id="premium-diagram-title">One resource. Two dimensions of value.</h2>
          <p>Trace how land sustains natural systems and human economies.</p>
        </div>
        <span className="premium-live-orbit"><Sparkles size={15} /> CONCEPT MAP</span>
      </div>
      <div className="premium-map">
        <svg className="premium-map-lines" viewBox="0 0 1000 450" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="premium-eco-line" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#22d3ee"/><stop offset="1" stopColor="#34d399"/></linearGradient>
            <linearGradient id="premium-econ-line" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c084fc"/><stop offset="1" stopColor="#fb7185"/></linearGradient>
          </defs>
          <path d="M500 70 V110 H250 V165 M500 110 H750 V165" fill="none" stroke="url(#premium-eco-line)" strokeWidth="3" strokeLinecap="round"/>
          <path d="M250 165 V205 M750 165 V205" fill="none" stroke="url(#premium-econ-line)" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="500" cy="110" r="6" fill="#67e8f9"/><circle cx="250" cy="165" r="5" fill="#34d399"/><circle cx="750" cy="165" r="5" fill="#c084fc"/>
        </svg>
        <div className="premium-map-root">
          <span>FINITE NATURAL RESOURCE</span>
          <strong>LAND</strong>
          <small>Foundation for ecosystems and human activity</small>
        </div>
        <div className="premium-map-branches">
          <div className="premium-map-branch eco">
            <span className="premium-branch-label">01 · ECOLOGICAL</span>
            <strong>Maintains life-support systems</strong>
            <div className="premium-map-chips">
              {['Biodiversity habitat', 'Nutrient cycling', 'Water regulation', 'Carbon storage', 'Erosion control', 'Plant growth'].map(x => <span key={x}>{x}</span>)}
            </div>
          </div>
          <div className="premium-map-branch econ">
            <span className="premium-branch-label">02 · ECONOMIC</span>
            <strong>Supports livelihoods and development</strong>
            <div className="premium-map-chips">
              {['Agriculture', 'Food security', 'Rural livelihoods', 'Ecosystem services', 'Carbon markets', 'Real estate'].map(x => <span key={x}>{x}</span>)}
            </div>
          </div>
        </div>
        <div className="premium-map-outcome">
          <span>SUSTAINABLE LAND MANAGEMENT</span>
          <ArrowRight size={17} aria-hidden="true" />
          <strong>Ecological balance + long-term prosperity</strong>
        </div>
      </div>
      <p className="premium-diagram-note">Original study schematic based on the Q1(a) evaluation-scheme headings. It is not a numbered figure reproduced from the source PDF.</p>
    </section>
  );
}

export default function PremiumDecJan2026() {
  return (
    <main className="premium-decjan-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
      <a href="#/dec-jan-2026" className="premium-back-link"><ArrowLeft size={16}/> Back to original Dec/Jan 2026 paper</a>
      <header className="premium-hero">
        <div className="premium-hero-orb premium-orb-one" aria-hidden="true" />
        <div className="premium-hero-orb premium-orb-two" aria-hidden="true" />
        <div className="premium-hero-content">
          <div className="premium-hero-tags"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
          <p className="premium-hero-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
          <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
          <p className="premium-hero-subtitle">A visual-first, exam-ready study experience for the December 2025 / January 2026 question paper.</p>
          <div className="premium-hero-meta">
            <span><BookOpen size={15}/> Question 1(a)</span>
            <span><CheckCircle2 size={15}/> 10 marks</span>
            <span><Leaf size={15}/> Module 1 · Land</span>
          </div>
        </div>
        <div className="premium-hero-score" aria-label="Evaluation scheme split: 5 marks ecological and 5 marks economic">
          <div><strong>05</strong><span>ECOLOGICAL</span></div>
          <i aria-hidden="true" />
          <div><strong>05</strong><span>ECONOMIC</span></div>
          <small>SCHEME SPLIT · 10 MARKS</small>
        </div>
      </header>

      <nav className="mt-5 grid gap-2 rounded-2xl border border-cyan-400/20 bg-slate-950/5 p-4 sm:grid-cols-2" aria-label="Premium solved questions">
        <a href="#/premium-dec-jan-2026-solved" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q1(a) · Ecological &amp; economic importance <span aria-hidden="true">✓</span></a>
        <a href="#/premium-dec-jan-2026-q1b" className="rounded-xl border border-violet-400/30 bg-violet-400/5 px-3 py-3 text-sm font-bold text-violet-700">Q1(b) · Conservation of landforms <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q2a" className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-3 py-3 text-sm font-bold text-emerald-700">Q2(a) · Soil health indicators &amp; improvement <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q2b" className="rounded-xl border border-rose-400/30 bg-rose-400/5 px-3 py-3 text-sm font-bold text-rose-700">Q2(b) · Deforestation causes &amp; impacts <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q3a" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q3(a) · Global water resources <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q4a" className="rounded-xl border border-violet-400/30 bg-violet-400/5 px-3 py-3 text-sm font-bold text-violet-700">Q4(a) · Water deficit &amp; surplus basins <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q4b" className="rounded-xl border border-sky-400/30 bg-sky-400/5 px-3 py-3 text-sm font-bold text-sky-700">Q4(b) · Seawater ingress <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q3b" className="rounded-xl border border-sky-400/30 bg-sky-400/5 px-3 py-3 text-sm font-bold text-sky-700">Q3(b) · Inter-basin water transfer <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q5a" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q5(a) · Sources &amp; classification of air pollution <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q5b" className="rounded-xl border border-rose-400/30 bg-rose-400/5 px-3 py-3 text-sm font-bold text-rose-700">Q5(b) · Human-health effects <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q6a" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q6(a) · Ozone depletion &amp; impacts <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q6b" className="rounded-xl border border-violet-400/30 bg-violet-400/5 px-3 py-3 text-sm font-bold text-violet-700">Q6(b) · National Ambient Air Quality Standards <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q7a" className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-3 py-3 text-sm font-bold text-emerald-700">Q7(a) · Biodiversity: definition &amp; importance <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q7b" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q7(b) · Habitat loss &amp; biodiversity conservation <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q9a" className="rounded-xl border border-violet-400/30 bg-violet-400/5 px-3 py-3 text-sm font-bold text-violet-700">Q9(a) · Global warming — causes &amp; effects <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q9b" className="rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-3 py-3 text-sm font-bold text-cyan-700">Q9(b) · EIA projects requiring clearance <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q10a" className="rounded-xl border border-violet-400/30 bg-violet-400/5 px-3 py-3 text-sm font-bold text-violet-700">Q10(a) · Importance of EIA in thermal power projects <span aria-hidden="true">→</span></a>
        <a href="#/premium-dec-jan-2026-q10b" className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-3 py-3 text-sm font-bold text-emerald-700">Q10(b) · Global efforts in biodiversity conservation <span aria-hidden="true">→</span></a>
      </nav>
      <section className="premium-question-card">
        <span className="premium-question-label">ORIGINAL QUESTION · 1(a)</span>
        <h2>Discuss the ecological and economic importance of land as a natural resource.</h2>
        <div className="premium-question-footer"><span>December 2025 / January 2026</span><span>Module 1 — Land</span><span>10 Marks</span></div>
      </section>

      <section className="premium-intro-card">
        <div className="premium-intro-icon"><Landmark size={22}/></div>
        <div>
          <span className="premium-kicker">INTRODUCTION</span>
          <p>Land is a finite and indispensable natural resource. It is more than physical space: it supports terrestrial ecosystems and provides the foundation for human activities. Its value can be understood through its ecological and economic importance. Since the total land area is fixed on a human timescale, its sustainable use and conservation are essential.</p>
        </div>
      </section>


      <section className="premium-scheme-answer" aria-labelledby="premium-scheme-title">
        <div className="premium-scheme-heading">
          <span className="premium-kicker">PART 01 · OFFICIAL MARKING STRUCTURE</span>
          <h2 id="premium-scheme-title">Scheme of Evaluation Answer</h2>
          <p>This is the detailed written answer organised exactly around the supplied scheme split. Prepare five clear points under each heading and explain each point in the examination.</p>
          <div className="premium-scheme-total"><strong>10 MARKS</strong><span>5 marks ecological importance</span><span>5 marks economic importance</span></div>
        </div>
        <div className="premium-scheme-columns">
          <section className="premium-scheme-group eco">
            <div className="premium-scheme-group-title"><span>01</span><div><h3>Ecological importance of land</h3><small>5 marks · Five key points</small></div></div>
            <ol>
              <li><strong>Habitat for biodiversity</strong><p>Land provides habitats for plants, animals and microorganisms. Forests, grasslands and other terrestrial ecosystems provide food, shelter and breeding places for different species.</p></li>
              <li><strong>Nutrient cycling</strong><p>Dead plants and animals decompose on land. Decomposers return nutrients to the soil, where plants absorb and reuse them for growth.</p></li>
              <li><strong>Water regulation</strong><p>Land and healthy soil allow rainwater to infiltrate and recharge groundwater. Vegetation reduces surface runoff and helps control floods.</p></li>
              <li><strong>Carbon sequestration</strong><p>Forests, vegetation and soils absorb and store carbon dioxide. This helps regulate climate and reduce the concentration of greenhouse gases in the atmosphere.</p></li>
              <li><strong>Erosion control</strong><p>Plant roots bind soil particles and reduce erosion caused by wind and water. This protects fertile topsoil and maintains land stability.</p></li>
            </ol>
          </section>
          <section className="premium-scheme-group econ">
            <div className="premium-scheme-group-title"><span>02</span><div><h3>Economic importance of land</h3><small>5 marks · Five key points</small></div></div>
            <ol>
              <li><strong>Agricultural productivity</strong><p>Fertile land is essential for crop cultivation and livestock activities. It provides the basic resource for agricultural production.</p></li>
              <li><strong>Food security</strong><p>Productive agricultural land supports a sufficient and dependable food supply for the population and helps maintain long-term food availability.</p></li>
              <li><strong>Livelihoods and rural economies</strong><p>Agriculture, forestry, grazing and other land-based activities provide employment and income to farmers and rural communities.</p></li>
              <li><strong>Ecosystem services and carbon markets</strong><p>Land provides pollination, clean water, soil fertility and carbon storage. Verified carbon-sequestration activities can also support carbon-credit mechanisms.</p></li>
              <li><strong>Land value and real estate</strong><p>Land is an economic asset used for houses, commercial buildings, industries, roads and infrastructure. Its location and permitted use influence its real-estate value.</p></li>
            </ol>
          </section>
        </div>
        <div className="premium-scheme-conclusion"><strong>Conclusion:</strong> Land is essential for ecological stability and economic development. Its sustainable use and conservation protect biodiversity, natural processes, food production and livelihoods for present and future generations.</div>
      </section>

      <section className="premium-neon-answer" aria-labelledby="premium-neon-title">
        <div className="premium-neon-heading">
          <span className="premium-kicker">PART 02 · VISUAL LEARNING EXPERIENCE</span>
          <h2 id="premium-neon-title">Premium Neon Study Answer</h2>
          <p>Explore the same topic through luminous topic cards, colour-coded concepts and a visual revision map. Use this section to understand, connect and recall the points.</p>
        </div>
      <div className="premium-evaluation-strip">
        <span>ANSWER STRUCTURE FROM THE VTU SCHEME</span>
        <div><strong>5 marks</strong> Ecological importance</div>
        <div><strong>5 marks</strong> Economic importance</div>
      </div>

      <MarkSection title="Ecological importance of land" markLabel="5 MARKS" tone="eco" items={ecological}/>
      <MarkSection title="Economic importance of land" markLabel="5 MARKS" tone="econ" items={economic}/>
      <LandImportanceDiagram/>
      </section>

      <section className="premium-conclusion">
        <span className="premium-kicker">EXAM-READY CONCLUSION</span>
        <h2>Conserve land today. Sustain life and livelihoods tomorrow.</h2>
        <p>Land maintains ecological balance by supporting biodiversity, nutrient cycling, water regulation, carbon storage and plant growth. At the same time, it sustains agriculture, food security, livelihoods, ecosystem services, carbon-market opportunities and infrastructure development. Therefore, sustainable land management is necessary to protect this finite resource for present and future generations.</p>
      </section>

      <section className="premium-source-card">
        <h2>Source references and figure guidance</h2>
        <ul>
          <li><strong>VTU Scheme &amp; Solutions — SCH_BCV755B DEC.2025-JAN.2026.pdf, viewer page 2:</strong> Q1(a) topic checklist. The ecological and economic sections are allocated 5 marks each.</li>
          <li><strong>BCV755B Full Notes.pdf — Module 1: Land, PDF pages 1–13:</strong> Land as a resource, ecological value, economic value and supporting land/soil concepts.</li>
        </ul>
        <div className="premium-source-note"><strong>Figure number:</strong> The supplied scheme does not specify a compulsory numbered figure for Q1(a). The neon concept map above is an original study schematic (Study Figure 1), not a copied or officially numbered PDF figure.</div>
      </section>

      <footer className="premium-footer">
        <span>PREMIUM STUDY PAGE · CNR-IA-2</span>
        <a href="#/dec-jan-2026">Return to complete question paper <ArrowRight size={15}/></a>
      </footer>
    </main>
  );
}
