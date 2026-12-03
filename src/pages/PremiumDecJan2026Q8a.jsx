import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CloudSun, Factory, Flame, Leaf, Sparkles, Sun, Trees, Waves, Wind, Zap } from 'lucide-react';
import './PremiumDecJan2026Q8a.css';

const natural = [
  ['Solar-radiation variations', Sun, 'The Sun is Earth’s primary energy source. Changes in solar output alter the amount of incoming energy received by the Earth system and can contribute to natural variations in temperature and climate.'],
  ['Volcanic eruptions', CloudSun, 'Large eruptions inject ash and sulphur-rich gases into the atmosphere. Sulphur dioxide can form reflective sulphate aerosols that reduce incoming sunlight and produce temporary cooling; volcanic gases and ash also affect the atmosphere.'],
  ['Earth’s orbital changes', Waves, 'Slow changes in Earth’s orbit and orientation—eccentricity, axial tilt (obliquity) and precession—change the seasonal and geographical distribution of solar energy over long timescales. These are called Milankovitch cycles.'],
];
const human = [
  ['Burning fossil fuels', Flame, 'Coal, petroleum and natural gas combustion for electricity, transport and heating releases carbon dioxide. It increases the atmospheric greenhouse effect and drives long-term global warming.'],
  ['Deforestation', Trees, 'Clearing or burning forests releases stored carbon and reduces the number of trees available to absorb carbon dioxide. It can also alter evapotranspiration, rainfall and local surface temperature.'],
  ['Agriculture', Leaf, 'Livestock and rice cultivation release methane, while nitrogen fertilisers and manure management can release nitrous oxide. Land conversion for farming can also reduce natural carbon storage.'],
  ['Industrial processes', Factory, 'Cement production, chemical manufacture and other industrial activities release carbon dioxide and other greenhouse gases. Some industrial gases have high heat-trapping potential.'],
  ['Urbanisation', Wind, 'Expansion of buildings, roads and paved surfaces changes land cover and local heat balance. Waste heat, reduced vegetation and heat-retaining materials can intensify the urban heat-island effect.'],
  ['Waste management', Zap, 'Organic waste decomposing in landfills can generate methane. Wastewater treatment and poorly managed waste can also release greenhouse gases; segregation, recycling, composting and methane capture can reduce emissions.'],
];

function FactorCard({ item, index, tone }) {
  const [title, Icon, detail] = item;
  return <article className={`q8a-factor ${tone}`}><div className="q8a-factor-top"><span>{String(index + 1).padStart(2, '0')}</span><Icon aria-hidden="true"/></div><h3>{title}</h3><p>{detail}</p></article>;
}

function ClimateMap() {
  return <section className="q8a-panel q8a-map" aria-labelledby="q8a-map-title">
    <div className="q8a-section-head"><div><span>ORIGINAL STUDY SCHEMATIC · VISUAL ANSWER</span><h2 id="q8a-map-title">Two groups of climate-disturbing agents</h2><p>Natural drivers influence climate variability; human activities add greenhouse gases and alter land and atmospheric processes.</p></div><b>3 + 6 FACTORS</b></div>
    <div className="q8a-map-root"><CloudSun/><strong>CLIMATE DISTURBANCE</strong><small>Changes in temperature · rainfall · wind · long-term climate patterns</small></div>
    <div className="q8a-map-stem" aria-hidden="true">↓</div>
    <div className="q8a-map-branches">
      <article className="natural"><span>NATURAL AGENTS · 3</span><Sun/><h3>Natural climate drivers</h3><ul><li>Solar-radiation variations</li><li>Volcanic eruptions</li><li>Earth’s orbital changes</li></ul><small>Natural variability across short to geological timescales</small></article>
      <article className="human"><span>ANTHROPOGENIC AGENTS · 6</span><Factory/><h3>Human-caused drivers</h3><ul><li>Fossil-fuel burning</li><li>Deforestation</li><li>Agriculture</li><li>Industrial processes</li><li>Urbanisation</li><li>Waste management</li></ul><small>Greenhouse-gas emissions and land-use / surface changes</small></article>
    </div>
    <div className="q8a-map-outcome"><Waves/><strong>Both groups influence the climate system; human greenhouse-gas emissions are the dominant cause of recent long-term global warming.</strong></div>
    <p className="q8a-figure-note">Original learning schematic. It is not an official VTU figure or a reproduced diagram from the source PDF.</p>
  </section>;
}

export default function PremiumDecJan2026Q8a() {
  return <main className="q8a-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="q8a-back" href="#/premium-dec-jan-2026-q7b"><ArrowLeft size={16}/> Back to Premium Q7(b) · Biodiversity conservation</a>
    <header className="q8a-hero"><div className="q8a-orb" aria-hidden="true"/><div className="q8a-hero-copy">
      <div className="q8a-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
      <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q8(a) · Natural and anthropogenic agents of climate disturbance</h2>
      <div className="q8a-meta"><span><BookOpen/> Question 8(a)</span><span><CheckCircle2/> 10 marks</span><span><CloudSun/> Module 4 · Biodiversity</span></div>
    </div><div className="q8a-score"><strong>10 <small>MARKS</small></strong><i/><label>LISTING + EXPLANATION</label><span>3 natural · 6 anthropogenic</span></div></header>
    <nav className="q8a-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q7b">Q7(b) · Conservation</a><a className="active" href="#/premium-dec-jan-2026-q8a" aria-current="page">Q8(a) · Climate agents</a><a href="#/premium-dec-jan-2026-q8b">Q8(b) · Conservation methods</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>
    <section className="q8a-question"><span>ORIGINAL VTU QUESTION · 8(a) · 10 MARKS</span><h2>Discuss the various natural and anthropogenic agents which cause disturbance on climate.</h2><div><span>December 2025 / January 2026</span><span>Module 4 — Biodiversity</span><span>10 Marks</span></div></section>

    <section className="q8a-official" aria-labelledby="q8a-official-title">
      <div className="q8a-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div><h2 id="q8a-official-title">Natural and anthropogenic agents</h2>
      <div className="q8a-mark-note"><strong>10 MARKS</strong><span>Listing with explanation · No separate sub-mark split is specified in the supplied scheme.</span></div>
      <div className="q8a-official-grid">
        <section className="q8a-official-group natural"><div className="q8a-group-title"><Sun/><div><span>01 · NATURAL AGENTS</span><h3>Three natural factors</h3></div></div><ol>{natural.map(([title, Icon, detail])=><li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol></section>
        <section className="q8a-official-group human"><div className="q8a-group-title"><Factory/><div><span>02 · ANTHROPOGENIC AGENTS</span><h3>Six human activities</h3></div></div><ol>{human.map(([title, Icon, detail])=><li key={title}><strong>{title}</strong><p>{detail}</p></li>)}</ol></section>
      </div>
      <div className="q8a-conclusion"><strong>Conclusion:</strong> Climate is influenced by natural variations in solar energy, volcanic activity and Earth’s orbital parameters. Human activities such as fossil-fuel use, deforestation, agriculture, industry, urbanisation and waste handling alter greenhouse-gas concentrations and land-surface conditions. Reducing avoidable emissions and protecting natural ecosystems are important for limiting human-driven climate change.</div>
    </section>

    <section className="q8a-neon" aria-labelledby="q8a-neon-title">
      <div className="q8a-section-head"><div><span>PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2 id="q8a-neon-title">Explore the nine climate drivers</h2><p>Colour-coded cards help you distinguish natural climate variability from human-driven climate change.</p></div><b>9 CONCEPT CARDS</b></div>
      <div className="q8a-neon-group natural"><div className="q8a-neon-group-head"><Sun/><div><span>NATURAL · BLUE / CYAN</span><h3>Nature-driven climate factors</h3></div></div><div className="q8a-factor-grid">{natural.map((item,index)=><FactorCard key={item[0]} item={item} index={index} tone="natural"/>)}</div></div>
      <div className="q8a-neon-group human"><div className="q8a-neon-group-head"><Factory/><div><span>ANTHROPOGENIC · VIOLET / MAGENTA</span><h3>Human-driven climate factors</h3></div></div><div className="q8a-factor-grid">{human.map((item,index)=><FactorCard key={item[0]} item={item} index={index} tone="human"/>)}</div></div>
    </section>
    <ClimateMap/>
    <section className="q8a-memory"><span>QUICK REVISION · MEMORY CUE</span><h2>Remember: 3 Natural + 6 Human = 9 agents</h2><p><strong>Natural:</strong> Solar · Volcano · Orbit</p><p><strong>Human:</strong> Fuel · Forest · Farm · Factory · City · Waste</p><div><b>Exam tip</b><span>Write the three natural agents first, then the six anthropogenic agents. Give one clear mechanism or climate effect for every listed factor.</span></div></section>
    <section className="q8a-sources"><span>ACADEMIC SOURCE &amp; ACCURACY NOTE</span><h2>Source references</h2><p>The supplied evaluation scheme specifies the three natural agents and six anthropogenic agents listed above. The repository’s Module 4 answer audit maps the climate-disturbance topic to the BCV755B full-notes climate section (viewer pages 48–49). The source excerpt pasted in this chat contains Module 1 material only; those Module 4 pages were not included in the pasted excerpt, so no exact page quotation is claimed here.</p><p>Mechanism explanations are expanded as standard climate-science explanations to make each scheme-listed factor understandable. No additional sub-mark allocation or official diagram is asserted.</p></section>
    <footer className="q8a-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/premium-dec-jan-2026-q8b">Continue to Q8(b) · <ArrowRight size={15}/></a></footer>
  </main>;
}
