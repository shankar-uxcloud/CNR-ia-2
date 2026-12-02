import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CloudSun, Droplets, Factory, Flame, Globe2, Leaf, Mountain, Pickaxe, ShieldAlert, Sprout, TreePine, Users, Waves, Wind, Sparkles } from 'lucide-react';
import './PremiumDecJan2026Q1b.css';
import './PremiumDecJan2026Q2b.css';

const causes = [
  { title:'Agricultural expansion', icon:Sprout, detail:'Forests are cleared and converted into cropland and plantations to meet rising demand for food and commercial crops. Slash-and-burn cultivation removes vegetation and can leave soil exposed when land is repeatedly cleared.' },
  { title:'Commercial logging', icon:TreePine, detail:'Trees are harvested for timber, paper and construction materials. Clear-cutting removes large areas of vegetation; logging roads can also open remote forests to further settlement and exploitation.' },
  { title:'Infrastructure development', icon:Factory, detail:'Roads, dams, industries and expanding urban settlements require forest land. New roads make previously inaccessible areas easier to exploit and can accelerate additional forest clearance.' },
  { title:'Mining and extractive industries', icon:Pickaxe, detail:'Mining for minerals and other resources requires clearing vegetation for pits, access roads, processing areas and related facilities. It can also disturb soil and pollute nearby water bodies.' },
  { title:'Animal collection / livestock pressure', icon:Users, detail:'The supplied scheme transcription reads “animal collection”. The notes identify cattle ranching as a major forest-clearing driver: forest is converted into grazing land for livestock. In the examination, connect this point to animal rearing and cattle ranching, while checking the original handwritten scheme wording.' }
];

const impacts = [
  { title:'Loss of biodiversity', icon:Leaf, detail:'Forests provide habitats for a wide variety of plants, animals and fungi. Clearing and fragmentation destroy habitats, isolate populations, reduce genetic diversity and may force species to migrate or face extinction. The notes cite orangutans in Borneo and Sumatra as an example.' },
  { title:'Climate change', icon:CloudSun, detail:'Forests absorb carbon dioxide and store carbon in vegetation. Cutting, burning or decay of cleared trees releases stored carbon, while fewer trees remain to absorb CO₂. This increases greenhouse-gas concentrations and affects local and global climate patterns.' },
  { title:'Soil erosion and degradation', icon:Mountain, detail:'Tree roots bind soil particles. When trees are removed, rain and wind carry away exposed fertile topsoil. This reduces soil fertility and agricultural productivity, increases sedimentation in rivers and reservoirs, and may contribute to desertification in dry regions.' },
  { title:'Disruption of the water cycle', icon:Droplets, detail:'Trees release water vapour through transpiration. Forest loss reduces evapotranspiration and can alter rainfall patterns. Increased surface runoff raises flood risk, while reduced infiltration can lower groundwater recharge and intensify droughts.' },
  { title:'Loss of livelihoods', icon:Users, detail:'Forest-dependent and indigenous communities rely on forests for food, fuel, medicines, materials and income. Deforestation reduces these resources, affects livelihoods and can displace communities from their traditional lands.' },
  { title:'Erosion of cultural heritage', icon:Globe2, detail:'Forests may hold ancestral, spiritual and cultural significance for local and indigenous communities. Clearing forests and displacing people can weaken traditional knowledge, customs, sacred places and connections with ancestral land.' }
];

function AnswerList({ title, items, type }) {
  return <section className={`landform-exam-list deforest-exam-list ${type}`} aria-label={title}>
    <div className="landform-exam-list-heading"><h3>{title}</h3><span>{items.length} POINTS</span></div>
    <ol>{items.map((item) => <li key={item.title}><strong>{item.title}:</strong> {item.detail}</li>)}</ol>
  </section>;
}

function DeforestationFlow() {
  return <section className="landform-diagram-panel deforest-diagram-panel" aria-labelledby="deforest-flow-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">ORIGINAL STUDY SCHEMATIC · FIGURE 1</span><h2 id="deforest-flow-title">From forest clearance to land-resource impacts</h2><p>Human pressures remove forest cover and trigger connected ecological and social effects.</p></div><span className="landform-diagram-tag"><Sparkles size={14}/> VISUAL MAP</span></div>
    <div className="deforest-flow" role="img" aria-label="Five drivers cause forest clearance, leading to biodiversity loss, climate change, soil erosion, water-cycle disruption, livelihood loss and cultural heritage erosion.">
      <div className="deforest-flow-head"><TreePine size={23}/><div><span>DRIVERS</span><strong>CAUSES OF DEFORESTATION</strong></div></div>
      <div className="deforest-causes-grid">{causes.map((item,i)=>{const Icon=item.icon;return <div className={`deforest-cause c${i+1}`} key={item.title}><Icon size={18}/><span>{item.title}</span></div>})}</div>
      <div className="deforest-arrow"><i/><span>FOREST VEGETATION REMOVED</span><i/></div>
      <div className="deforest-core"><Flame size={22}/><div><span>LAND-COVER CHANGE</span><strong>DEFORESTATION</strong><small>Permanent conversion of forest to non-forest use</small></div></div>
      <div className="deforest-branch"><i/></div>
      <div className="deforest-impacts-grid">{impacts.map((item,i)=>{const Icon=item.icon;return <div className={`deforest-impact i${i+1}`} key={item.title}><Icon size={17}/><span>{item.title}</span></div>})}</div>
    </div>
    <p className="landform-diagram-caption">Figure 1 is an original study schematic. It summarises the cause and impact headings in the supplied scheme transcription and the BCV755B notes.</p>
  </section>;
}

function LandImpactMap() {
  return <section className="landform-diagram-panel deforest-diagram-panel" aria-labelledby="deforest-land-title">
    <div className="landform-panel-head"><div><span className="landform-eyebrow">LAND-RESOURCE CONNECTIONS · FIGURE 2</span><h2 id="deforest-land-title">How land systems are affected</h2><p>Deforestation affects the living, physical and human dimensions of land.</p></div></div>
    <div className="deforest-land-map">
      <div className="deforest-land-centre"><TreePine size={25}/><strong>FOREST COVER<br/>REMOVED</strong></div>
      <div className="deforest-land-columns">
        <article><span>01 · ECOLOGICAL</span><h3>Living systems</h3><p>Habitat destruction</p><p>Species decline</p><p>Carbon release</p></article>
        <article><span>02 · PHYSICAL</span><h3>Land & water</h3><p>Topsoil loss</p><p>Runoff & flooding</p><p>Reduced recharge</p></article>
        <article><span>03 · SOCIAL</span><h3>People & place</h3><p>Livelihood loss</p><p>Displacement</p><p>Cultural disruption</p></article>
      </div>
      <div className="deforest-land-outcome"><ShieldAlert size={19}/> Degraded ecosystems · reduced land productivity · weakened community resilience</div>
    </div>
    <p className="landform-diagram-caption">Figure 2 is an original concept map for revision, not a reproduced PDF figure.</p>
  </section>;
}

export default function PremiumDecJan2026Q2b() {
  return <main className="premium-landform-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
    <a className="landform-back" href="#/premium-dec-jan-2026-q2a"><ArrowLeft size={16}/> Back to Premium Dec/Jan 2026 · Q2(a)</a>
    <header className="landform-hero deforest-hero">
      <div className="landform-hero-glow" aria-hidden="true"/>
      <div className="landform-hero-main">
        <div className="landform-hero-badges"><span><Sparkles size={13}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
        <p className="landform-course">BCV755B · CONSERVATION OF NATURAL RESOURCES</p>
        <h1>Premium Dec/Jan 2026 <em>Solved</em></h1>
        <p className="landform-hero-sub">Q2(b) · Explore the human drivers of deforestation and its connected effects on land, ecosystems and communities.</p>
        <div className="landform-hero-meta"><span><BookOpen size={15}/> Question 2(b)</span><span><CheckCircle2 size={15}/> 10 marks</span><span><Mountain size={15}/> Module 1 · Land</span></div>
      </div>
      <div className="landform-score"><div><strong>05</strong><span>CAUSES</span></div><i/><div><strong>06</strong><span>IMPACTS</span></div><small>SCHEME TOPICS · 10 MARKS</small></div>
    </header>

    <nav className="landform-question-nav" aria-label="Premium solved questions"><span>PREMIUM QUESTION NAVIGATION</span><a href="#/premium-dec-jan-2026-solved">Q1(a) · Land importance <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q1b">Q1(b) · Conservation of landforms <ArrowLeft size={14}/></a><a href="#/premium-dec-jan-2026-q2a">Q2(a) · Soil health <ArrowLeft size={14}/></a><a className="active" href="#/premium-dec-jan-2026-q2b">Q2(b) · Deforestation <CheckCircle2 size={14}/></a><a href="#/premium-dec-jan-2026-q3a">Q3(a) · Global water <ArrowRight size={14}/></a></nav>

    <section className="landform-question-card"><span>ORIGINAL VTU QUESTION · 2(b) · 10 MARKS</span><h2>Brief the causes and impact of deforestation on land resource.</h2><div><span>December 2025 / January 2026</span><span>Module 1 — Land</span><span>10 Marks</span></div></section>

    <section className="landform-official-intro"><span className="landform-section-label">PART A · SCHEME-ALIGNED EXAMINATION ANSWER</span><h2>Causes and impacts of deforestation</h2><p><strong>Deforestation</strong> is the permanent removal or destruction of forest vegetation to make land available for non-forest uses such as agriculture, infrastructure, mining and urban settlements. It changes natural forest land into other land uses and can cause long-lasting environmental and social impacts.</p><div className="landform-scheme-strip"><span>CAUSES <b>5 HEADINGS</b></span><span>IMPACTS <b>6 HEADINGS</b></span></div></section>

    <AnswerList title="1. Causes of deforestation" items={causes} type="deforest-causes-list"/>
    <AnswerList title="2. Impacts of deforestation on land resources" items={impacts} type="deforest-impacts-list"/>
    <section className="landform-official-conclusion"><span>CONCLUSION · PART A</span><p>Deforestation is driven by the expansion of agriculture, logging, infrastructure, mining and livestock-related land conversion. It causes biodiversity loss, climate change, soil erosion, water-cycle disruption and serious harm to forest-dependent communities and their cultural heritage. Sustainable land use, forest protection and restoration are essential to conserve land resources.</p></section>

    <section className="landform-visual-intro"><span className="landform-section-label">PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2>Remember the chain: HUMAN PRESSURE → FOREST LOSS → LAND IMPACTS</h2><p>Use the cause cards, connected impact cards and concept maps to understand the complete answer. This visual learning section is separate from the formal examination answer above.</p></section>
    <div className="landform-panel deforest-panel"><div className="landform-panel-head"><div><span className="landform-eyebrow">FIVE CAUSES · WHY ARE FORESTS CLEARED?</span><h2>Drivers of deforestation</h2></div><span className="landform-marks">5 CAUSES</span></div><div className="landform-points">{causes.map((point,index)=>{const Icon=point.icon;return <article className="landform-point" key={point.title}><div className="landform-point-meta"><span>{String(index+1).padStart(2,'0')}</span><Icon size={20}/></div><h3>{point.title}</h3><p>{point.detail}</p></article>})}</div></div>
    <div className="landform-panel deforest-panel deforest-impact-panel"><div className="landform-panel-head"><div><span className="landform-eyebrow">SIX IMPACTS · WHAT CHANGES AFTER FOREST LOSS?</span><h2>Effects on land, nature and people</h2></div><span className="landform-marks">6 IMPACTS</span></div><div className="landform-points">{impacts.map((point,index)=>{const Icon=point.icon;return <article className="landform-point" key={point.title}><div className="landform-point-meta"><span>{String(index+1).padStart(2,'0')}</span><Icon size={20}/></div><h3>{point.title}</h3><p>{point.detail}</p></article>})}</div></div>
    <DeforestationFlow/>
    <LandImpactMap/>

    <section className="landform-memory deforest-memory"><span className="landform-eyebrow">QUICK REVISION · MEMORY CUES</span><h2>5 causes + 6 impacts</h2><div className="landform-memory-grid"><div><b>Causes · A L I M A</b><p><strong>A</strong>griculture · <strong>L</strong>ogging · <strong>I</strong>nfrastructure · <strong>M</strong>ining · <strong>A</strong>nimal / livestock pressure</p></div><div><b>Impacts · B C S W L C</b><p><strong>B</strong>iodiversity loss · <strong>C</strong>limate change · <strong>S</strong>oil degradation · <strong>W</strong>ater-cycle disruption · <strong>L</strong>ivelihood loss · <strong>C</strong>ultural heritage erosion</p></div></div></section>

    <section className="landform-exam-tips"><h2><BookOpen size={18}/> VTU exam-writing tips</h2><ul><li>Start with the definition of deforestation.</li><li>Explain the five causes under separate numbered headings, including agriculture, logging, infrastructure, mining and animal/livestock pressure.</li><li>Explain all six impacts: biodiversity, climate, soil, water cycle, livelihoods and cultural heritage.</li><li>Draw Figure 1 to connect causes with impacts; use Figure 2 if you have time to show ecological, physical and social effects.</li><li>Underline terms such as clear-cutting, habitat fragmentation, carbon sink, soil erosion, evapotranspiration, surface runoff and groundwater recharge.</li></ul></section>

    <section className="landform-sources"><h2>Source references & academic accuracy</h2><ul>
      <li><strong>Dec/Jan 2026 scheme transcription, Q2(b), mapped source PDF page 3:</strong> five cause headings and six impact headings. The repository transcription records the fifth cause as “animal collection”; this wording is ambiguous and should be checked against the original handwritten scheme image. The answer relates it to the notes' explanation of cattle ranching and livestock grazing rather than claiming the phrase is unambiguous.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF page 3–4:</strong> definition of deforestation and direct/indirect causes, including commercial logging, agricultural expansion, cattle ranching, infrastructure development, fuelwood/charcoal production, population growth, commodity demand and weak governance.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF page 5:</strong> climate-change contribution, biodiversity loss, habitat fragmentation, soil erosion and degradation.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF page 6:</strong> disruption of the water cycle and Amazon rainforest case study, including cattle ranching, soy farming, logging and mining as drivers.</li>
      <li><strong>BCV755B Full Notes.pdf, Module 1, PDF page 7:</strong> impacts on indigenous communities, livelihoods, culture and survival.</li>
      <li><strong>Coverage note:</strong> the scheme's six impact headings include livelihoods and cultural heritage; these are explained using the notes' discussion of indigenous and forest-dependent communities. No official per-point mark allocation has been independently verified, so the page does not invent one.</li>
    </ul><div className="landform-source-alert"><strong>Figure guidance:</strong> The supplied notes describe an illustration idea on PDF page 5 but do not provide a compulsory numbered figure for this question. Figures 1 and 2 above are original study schematics, not reproduced PDF figures.</div></section>

    <footer className="landform-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight size={15}/></a></footer>
  </main>;
}
