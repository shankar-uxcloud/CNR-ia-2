import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, Leaf, ShieldCheck, Sparkles, Sun, Waves, Wind, Zap } from 'lucide-react';
import './PremiumDecJan2026Q6a.css';

const impacts = [
  { number: '01', title: 'Human health', tone: 'cyan', icon: ShieldCheck, points: [
    ['Skin damage and cancer risk', 'Greater exposure to ultraviolet-B (UV-B) radiation increases the risk of sunburn and skin cancers.'],
    ['Eye damage', 'Excess UV-B exposure can damage the eye lens and increase the risk of cataracts.'],
    ['Immune-system effects', 'High UV exposure can suppress or alter normal immune responses, reducing the body’s ability to respond effectively to some infections.']
  ]},
  { number: '02', title: 'Animals', tone: 'violet', icon: Eye, points: [
    ['Eye and skin effects', 'Increased UV-B can injure exposed tissues and eyes in animals, particularly organisms with little natural protection.'],
    ['Sensitive early life stages', 'UV-B can affect the development and survival of sensitive eggs and larvae, including those of some amphibians.'],
    ['Population and ecosystem stress', 'When survival or reproduction is affected, vulnerable animal populations and the ecological relationships they depend on may also be disturbed.']
  ]},
  { number: '03', title: 'Environment and plants', tone: 'emerald', icon: Leaf, points: [
    ['Plant growth and photosynthesis', 'Excess UV-B can damage plant tissues and DNA and interfere with photosynthesis, growth and development.'],
    ['Crop and forest productivity', 'Sensitive crops and natural vegetation may show reduced growth or yield, affecting agriculture and terrestrial ecosystems.'],
    ['Materials', 'Increased UV exposure can accelerate the weathering of materials such as plastics, paints and coatings.']
  ]},
  { number: '04', title: 'Marine life', tone: 'pink', icon: Waves, points: [
    ['Phytoplankton', 'UV-B can damage phytoplankton near the ocean surface. These microscopic organisms are important primary producers in marine ecosystems.'],
    ['Eggs and larvae', 'Some fish, amphibian and other aquatic early life stages are sensitive to UV-B, which can affect development and survival.'],
    ['Food webs and productivity', 'Harm to phytoplankton and sensitive early life stages can disturb marine food webs, fisheries and ocean productivity.']
  ]}
];

function OzoneProcessDiagram() {
  return <section className="p6a-panel p6a-diagram" aria-labelledby="p6a-process-title">
    <div className="p6a-section-head"><span className="p6a-kicker">ORIGINAL STUDY FIGURE 1 · PROCESS</span><h2 id="p6a-process-title">How ozone depletion happens</h2><p>Follow the pollutants from the surface to the stratosphere and the catalytic destruction of ozone.</p></div>
    <div className="p6a-process-map">
      <div className="p6a-process-node source"><span>01 · EMISSION</span><strong>CFCs and halons</strong><small>Ozone-depleting substances released by human activities</small></div>
      <div className="p6a-process-arrow" aria-hidden="true">↓</div>
      <div className="p6a-process-node rise"><span>02 · TRANSPORT</span><strong>Reach the stratosphere</strong><small>Stable compounds can persist in the lower atmosphere and move upward</small></div>
      <div className="p6a-process-arrow" aria-hidden="true">↓ UV RADIATION</div>
      <div className="p6a-process-node radicals"><span>03 · ACTIVATION</span><strong>Chlorine / bromine radicals</strong><small>UV breaks down ODS and releases reactive halogen radicals</small></div>
      <div className="p6a-process-arrow" aria-hidden="true">↓ CATALYTIC REACTIONS</div>
      <div className="p6a-reaction-pair">
        <div><b>Cl• + O₃ → ClO• + O₂</b><small>Ozone is converted to oxygen</small></div>
        <div><b>ClO• + O → Cl• + O₂</b><small>Chlorine radical is regenerated</small></div>
      </div>
      <div className="p6a-process-arrow" aria-hidden="true">↓</div>
      <div className="p6a-process-node outcome"><span>04 · RESULT</span><strong>Thinner ozone layer</strong><small>More harmful UV-B can reach Earth’s surface</small></div>
    </div>
    <p className="p6a-figure-note">The net chlorine-cycle reaction is O₃ + O → 2O₂. Polar stratospheric clouds and returning spring sunlight can accelerate seasonal ozone loss over Antarctica. This is an original study schematic, not an official VTU figure.</p>
  </section>;
}

function ImpactMap() {
  return <section className="p6a-panel p6a-impact-map" aria-labelledby="p6a-impact-title">
    <div className="p6a-section-head"><span className="p6a-kicker">ORIGINAL STUDY FIGURE 2 · IMPACT MAP</span><h2 id="p6a-impact-title">One atmospheric change. Four impact pathways.</h2><p>Connect increased surface UV-B exposure to every impact group required by the evaluation scheme.</p></div>
    <div className="p6a-impact-root"><Sun/><strong>OZONE DEPLETION</strong><small>Less stratospheric ozone absorbs less incoming UV-B</small></div>
    <div className="p6a-impact-stem" aria-hidden="true">↓ INCREASED UV-B AT EARTH’S SURFACE ↓</div>
    <div className="p6a-impact-branches">
      <div className="human"><b>HUMAN HEALTH</b><span>Skin cancer risk · Cataracts · Immune effects</span></div>
      <div className="animal"><b>ANIMALS</b><span>Eye / skin injury · Sensitive eggs and larvae</span></div>
      <div className="environment"><b>ENVIRONMENT</b><span>Plant damage · Photosynthesis · Crop growth · Materials</span></div>
      <div className="marine"><b>MARINE LIFE</b><span>Phytoplankton · Early life stages · Food webs</span></div>
    </div>
    <p className="p6a-figure-note">The four branches mirror the four impact categories explicitly named in the supplied Q6(a) scheme.</p>
  </section>;
}

export default function PremiumDecJan2026Q6a() {
  return <main className="p6a-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="p6a-back" href="#/premium-dec-jan-2026-solved"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 Solved</a>
    <header className="p6a-hero">
      <div className="p6a-hero-glow" aria-hidden="true"/>
      <div className="p6a-hero-content">
        <div className="p6a-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <h2>Q6(a) · Ozone depletion and its impacts</h2>
        <div className="p6a-meta"><span><BookOpen/> Question 6(a)</span><span><CheckCircle2/> 10 marks</span><span><Wind/> Module 3 · Air</span></div>
      </div>
      <div className="p6a-score"><strong>04 <small>MARKS</small></strong><i/><strong>06 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div>
    </header>

    <nav className="p6a-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q5a">Q5(a) · Air pollution sources</a><a className="active" href="#/premium-dec-jan-2026-q6a" aria-current="page">Q6(a) · Ozone depletion</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>

    <section className="p6a-question">
      <span>ORIGINAL QUESTION · 6(a) · 10 MARKS</span>
      <h2>What is Ozone Depletion'? Write its impact on human and nature.</h2>
      <div><span>December 2025 / January 2026</span><span>Module 3 — Air</span><span>10 Marks</span></div>
    </section>

    <section className="p6a-intro"><div><Wind/><span>INTRODUCTION</span></div><p>The stratospheric ozone layer absorbs much of the Sun’s harmful ultraviolet radiation. Ozone depletion means thinning or reduction of ozone in this protective layer. When ozone-depleting substances release reactive chlorine or bromine in the stratosphere, these radicals take part in catalytic reactions that destroy ozone molecules.</p></section>

    <section className="p6a-answer" aria-labelledby="p6a-scheme-title">
      <div className="p6a-answer-title"><span className="p6a-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="p6a-scheme-title">1. Ozone depletion — definition and causes <b>04 marks</b></h2><p>The supplied scheme allocates 4 marks to the definition together with the causes / pollutants responsible for ozone depletion. No further sub-mark split is stated.</p></div>
      <article className="p6a-definition">
        <span>DEFINITION</span>
        <h3>Ozone depletion</h3>
        <p><strong>Ozone depletion</strong> is the thinning or reduction of ozone concentration in the stratospheric ozone layer due to air pollutants / ozone-depleting substances that destroy ozone molecules. The ozone layer normally absorbs much of the Sun’s harmful ultraviolet (UV) radiation.</p>
      </article>
      <div className="p6a-cause-grid">
        <article><span>01 · CFCs</span><h3>Chlorofluorocarbons</h3><p>CFCs were used in refrigeration, air-conditioning, aerosol propellants and foam production. They are sufficiently stable in the lower atmosphere to reach the stratosphere, where UV radiation breaks them down and releases chlorine radicals.</p></article>
        <article><span>02 · HALONS</span><h3>Bromine-containing compounds</h3><p>Halons used in some fire-suppression systems can release bromine radicals under strong UV radiation. Bromine radicals also participate in catalytic ozone-destruction cycles.</p></article>
        <article><span>03 · UV ACTIVATION</span><h3>Release of reactive radicals</h3><p>In the stratosphere, ultraviolet radiation breaks down ozone-depleting substances and releases reactive chlorine (Cl•) and bromine (Br•) radicals.</p></article>
      </div>
      <div className="p6a-reaction-box"><span>CHLORINE CATALYTIC CYCLE</span><p>Cl• + O₃ → ClO• + O₂</p><p>ClO• + O → Cl• + O₂</p><strong>Net reaction: O₃ + O → 2O₂</strong><small>The chlorine radical is regenerated and can destroy further ozone molecules.</small></div>
      <div className="p6a-mark-tip"><Zap/><span><strong>Scoring focus — 4 marks:</strong> State the thinning of the ozone layer clearly, name the ozone-depleting pollutants (especially CFCs and halons), and explain how UV releases chlorine / bromine radicals that destroy ozone.</span></div>
    </section>

    <section className="p6a-answer p6a-impacts" aria-labelledby="p6a-scheme-impact-title">
      <div className="p6a-answer-title"><span className="p6a-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</span><h2 id="p6a-scheme-impact-title">2. Impacts of ozone depletion <b>06 marks</b></h2><p>Explain the impacts under all four groups named in the supplied scheme: human health, animals, environment and marine life.</p></div>
      <div className="p6a-impact-list">
        <article><span>01</span><div><h3>Impacts on human health</h3><ul><li><strong>Skin cancer:</strong> increased UV-B exposure raises the risk of skin damage and skin cancers.</li><li><strong>Eye damage:</strong> excess UV-B can damage the eye lens and increase the risk of cataracts.</li><li><strong>Immune-system effects:</strong> increased UV exposure can suppress or alter immune responses.</li></ul></div></article>
        <article><span>02</span><div><h3>Impacts on animals</h3><ul><li>UV-B can damage exposed skin and eyes in animals, especially organisms with limited natural protection.</li><li>It can affect the development and survival of sensitive eggs and larvae, including those of some amphibians.</li><li>Reduced survival or reproduction in vulnerable species can disturb populations and ecological relationships.</li></ul></div></article>
        <article><span>03</span><div><h3>Impacts on the environment</h3><ul><li>UV-B can damage plant tissues and DNA and interfere with photosynthesis, growth and development.</li><li>Sensitive crops and vegetation may show reduced growth or productivity, affecting agriculture and terrestrial ecosystems.</li><li>Increased UV exposure can accelerate degradation of plastics, paints and other exposed materials.</li></ul></div></article>
        <article><span>04</span><div><h3>Impacts on marine life</h3><ul><li>UV-B can harm phytoplankton, the microscopic primary producers at the base of many marine food webs.</li><li>Some fish eggs, larvae and other early life stages are sensitive to increased UV-B exposure.</li><li>Damage to phytoplankton and early life stages can disturb marine food webs, fisheries and ocean productivity.</li></ul></div></article>
      </div>
      <div className="p6a-mark-tip"><Zap/><span><strong>Scoring focus — 6 marks:</strong> Do not omit any category. Use four clear subheadings and explain at least the main effect in each: humans, animals, the wider environment and marine organisms.</span></div>
    </section>

    <section className="p6a-neon" aria-labelledby="p6a-neon-title">
      <div className="p6a-neon-heading"><span className="p6a-kicker">PART B · SEPARATE PREMIUM NEON STUDY ANSWER</span><h2 id="p6a-neon-title">Understand the ozone story visually</h2><p>This learning section reorganises the same topic into visual cards and connected cause-and-effect pathways. It is a separate study aid, not a replacement for Part A’s scheme-ordered answer.</p></div>
      <div className="p6a-neon-cards">
        <article className="cyan"><span>01 · THE SHIELD</span><h3>Stratospheric ozone</h3><p>Ozone (O₃) in the stratosphere absorbs much of the Sun’s harmful UV radiation and helps protect life at Earth’s surface.</p></article>
        <article className="violet"><span>02 · THE POLLUTANTS</span><h3>CFCs and halons</h3><p>These ozone-depleting substances can reach the stratosphere. UV radiation releases reactive chlorine or bromine radicals from them.</p></article>
        <article className="pink"><span>03 · THE CHEMISTRY</span><h3>Catalytic destruction</h3><p>Halogen radicals react with ozone, form intermediate compounds and are regenerated. A regenerated radical can take part in the cycle again.</p></article>
        <article className="amber"><span>04 · THE OUTCOME</span><h3>More UV-B at the surface</h3><p>With less stratospheric ozone to absorb UV-B, a greater amount can reach the surface and affect people and ecosystems.</p></article>
      </div>
      <OzoneProcessDiagram/>
      <div className="p6a-neon-impact-grid">{impacts.map(({number,title,tone,icon:Icon,points})=><article className={tone} key={number}><div className="p6a-card-top"><span>{number}</span><Icon/></div><h3>{title}</h3>{points.map(([heading,detail])=><div className="p6a-impact-point" key={heading}><strong>{heading}</strong><p>{detail}</p></div>)}</article>)}</div>
      <ImpactMap/>
    </section>

    <section className="p6a-conclusion"><span className="p6a-kicker">EXAM-READY CONCLUSION</span><h2>Protect the ozone layer. Protect life from excess UV-B.</h2><p>Ozone depletion is the thinning of stratospheric ozone caused mainly by ozone-depleting substances such as CFCs and halons. Their chlorine and bromine radicals destroy ozone through catalytic reactions. The resulting increase in UV-B exposure can harm human health, animals, terrestrial environments and marine ecosystems. Controlling ozone-depleting substances is therefore essential.</p></section>

    <section className="p6a-revision">
      <div><span className="p6a-kicker">QUICK REVISION · MEMORY CUES</span><h2>Recall the answer in two steps</h2></div>
      <div className="p6a-memory"><b>C – H – U – O</b><p><strong>C</strong>FCs · <strong>H</strong>alons · <strong>U</strong>V activation · <strong>O</strong>zone destruction</p></div>
      <div className="p6a-memory"><b>H – A – E – M</b><p><strong>H</strong>umans · <strong>A</strong>nimals · <strong>E</strong>nvironment · <strong>M</strong>arine life</p></div>
      <ol><li>Start with the definition and explain the ozone-depleting pollutants and radical mechanism.</li><li>Use four impact headings exactly matching the scheme categories.</li><li>Write the two chlorine-cycle reactions and the net reaction if time permits.</li></ol>
    </section>

    <section className="p6a-exam-tips"><h2>Exam-writing tips</h2><ul><li>Underline “thinning of the stratospheric ozone layer” in the definition.</li><li>Write CFCs and halons as the pollutants, then explain UV-driven release of chlorine and bromine radicals.</li><li>Show the catalytic cycle neatly; make clear that chlorine is regenerated.</li><li>For the 6-mark impacts section, write four distinct headings: human health, animals, environment and marine life.</li><li>Do not confuse protective stratospheric ozone with harmful ground-level ozone.</li></ul></section>

    <section className="p6a-references"><h2>Source references and academic accuracy notes</h2><ul><li><strong>Original question:</strong> BCV755B Dec. 2025–Jan. 2026 question paper, PDF viewer page 1; wording retained exactly as supplied.</li><li><strong>Official evaluation scheme:</strong> Supplied VTU Q6(a) scheme. Definition with causes / pollutants — 4 marks; impacts on human health, animals, environment and marine life — 6 marks. The scheme does not state a finer sub-mark split.</li><li><strong>BCV755B Full Notes.pdf:</strong> Module 3, PDF viewer pages 30–31 — “Ozone Depletion”, “Mechanism of Ozone Depletion” and “Consequences of Ozone Depletion”. The repository’s source-verification record confirms the chlorine catalytic reactions and that human-health and ecological impacts are covered on these pages.</li><li><strong>Existing repository diagram:</strong> <code>src/diagrams/Ozone.jsx</code> contains the ozone-depletion mechanism and polar ozone-hole sequence; the two diagrams on this page are newly authored study schematics.</li></ul><div className="p6a-reference-note"><strong>Accuracy note:</strong> The source notes’ page references are PDF viewer pages, not printed page numbers. No official figure number is claimed. Animal-impact explanations are phrased as effects on susceptible organisms and early life stages rather than implying that all animal species respond identically.</div></section>

    <footer className="p6a-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/premium-dec-jan-2026-solved">Return to solved series <ArrowRight size={15}/></a></footer>
  </main>;
}
