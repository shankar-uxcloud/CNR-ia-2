import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Compass, Flower2, GraduationCap, HeartHandshake, Leaf, Scale, Sparkles, Sprout, Trees, Waves, Microscope, Globe2, ShieldCheck } from 'lucide-react';
import './PremiumDecJan2026Q7a.css';

const ecological = [
  { title:'Maintains ecosystem stability and resilience', detail:'Different species perform complementary ecological roles. Greater biological variety can help ecosystems continue functioning and recover from disturbances, disease or environmental change.', cue:'Balance · Resilience · Recovery', icon:Trees },
  { title:'Supports food chains and food webs', detail:'Producers, herbivores, carnivores, decomposers and microorganisms are connected through food chains and food webs. Biodiversity maintains these feeding relationships and the flow of energy through ecosystems.', cue:'Producers · Consumers · Decomposers', icon:Globe2 },
  { title:'Nutrient cycling and soil formation', detail:'Bacteria, fungi, earthworms and other decomposers break down dead organic matter. They release nutrients back into the environment, support soil formation and make nutrients available for plant growth.', cue:'Decomposition · Nutrient recycling', icon:Sprout },
  { title:'Pollination and seed dispersal', detail:'Bees, butterflies, birds, bats and other organisms pollinate flowering plants and disperse seeds. These interactions support the reproduction of wild plants and many food crops.', cue:'Pollinators · Plant reproduction', icon:Flower2 },
  { title:'Climate and water regulation', detail:'Forests, wetlands, oceans, vegetation and soils store carbon and influence climate and water processes. Healthy ecosystems help regulate water flows and maintain environmental conditions.', cue:'Carbon storage · Water cycle', icon:Waves },
];

const economic = [
  { title:'Food and agriculture', detail:'Biodiversity provides a wide range of food resources, including crops, fruits, livestock, fish and other edible organisms. Pollinators, soil organisms and natural pest-control species also support agricultural productivity.', cue:'Crops · Livestock · Fisheries', icon:Sprout },
  { title:'Medicines and useful products', detail:'Plants, animals and microorganisms are sources of medicinal compounds and materials. Biodiversity also supplies timber, fibres, fuel, oils and other products used by people.', cue:'Medicines · Timber · Fibre', icon:Leaf },
  { title:'Genetic resources and crop improvement', detail:'Wild relatives and diverse crop varieties contain useful genetic traits, including resistance to pests and diseases and tolerance to environmental stress. These resources support breeding and future food security.', cue:'Genetic diversity · Improved varieties', icon:Microscope },
  { title:'Employment and livelihoods', detail:'Agriculture, forestry, fisheries and other nature-based activities provide work, income and essential resources for many communities. Sustainable use of biodiversity supports long-term livelihoods.', cue:'Agriculture · Forestry · Fisheries', icon:GraduationCap },
  { title:'Ecotourism and recreation', detail:'Wildlife, forests, wetlands, coral reefs and scenic landscapes attract visitors and support nature-based tourism. When managed responsibly, these activities can generate income and encourage conservation.', cue:'Nature tourism · Local income', icon:Compass },
];

const ethical = [
  { title:'Intrinsic value of every living species', detail:'Plants, animals and microorganisms have value in their own right, not only because they are useful to humans. Each form of life deserves respect and consideration.', cue:'Every species has a right to exist', icon:HeartHandshake },
  { title:'Moral responsibility to conserve life', detail:'Human activities can cause habitat destruction, overexploitation and extinction. People therefore have an ethical responsibility to avoid unnecessary harm and protect other forms of life.', cue:'Stewardship · Respect for life', icon:Scale },
  { title:'Responsibility towards future generations', detail:'Biodiversity should be conserved so that future generations can inherit healthy ecosystems and retain the opportunity to benefit from biological resources.', cue:'Intergenerational equity', icon:ShieldCheck },
  { title:'Respect for cultural and traditional values', detail:'Many communities have long-standing cultural, spiritual and traditional relationships with particular species and landscapes. Respecting biodiversity also helps protect these connections and knowledge systems.', cue:'Culture · Heritage · Traditional knowledge', icon:Globe2 },
];

function ImportanceCards({ title, label, tone, items }) {
  return <section className={`q7a-value-section ${tone}`} aria-labelledby={`q7a-${tone}-title`}>
    <div className="q7a-section-heading"><div><span>{label}</span><h3 id={`q7a-${tone}-title`}>{title}</h3></div><small>{items.length} key points</small></div>
    <div className="q7a-cards">{items.map((item,index)=>{const Icon=item.icon;return <article className="q7a-value-card" key={item.title}><div className="q7a-card-top"><b>{String(index+1).padStart(2,'0')}</b><Icon size={20} aria-hidden="true"/></div><h4>{item.title}</h4><p>{item.detail}</p><span>{item.cue}</span></article>;})}</div>
  </section>;
}

function BiodiversityMap(){
 return <section className="q7a-diagram" aria-labelledby="q7a-map-title">
  <div className="q7a-section-heading"><div><span>ORIGINAL STUDY FIGURE 1 · VALUE MAP</span><h2 id="q7a-map-title">One living planet. Three dimensions of importance.</h2><p>Biodiversity supports natural systems, human well-being and our responsibility to protect life.</p></div><b>CONCEPT MAP</b></div>
  <div className="q7a-map-root"><Globe2/><strong>BIODIVERSITY</strong><small>Variety of plant and animal life in the world or in a particular habitat</small></div>
  <div className="q7a-map-stem" aria-hidden="true">↓</div>
  <div className="q7a-map-branches">
   <article className="eco"><span>01 · ECOLOGICAL</span><Trees/><h3>Life-support systems</h3><p>Ecosystem stability · Food webs · Nutrient cycling · Pollination · Climate and water regulation</p></article>
   <article className="econ"><span>02 · ECONOMIC</span><Sprout/><h3>Resources and livelihoods</h3><p>Food · Medicines · Genetic resources · Employment · Fisheries and ecotourism</p></article>
   <article className="ethic"><span>03 · ETHICAL</span><HeartHandshake/><h3>Respect and responsibility</h3><p>Intrinsic value · Moral duty · Cultural respect · Future generations</p></article>
  </div>
  <div className="q7a-map-outcome"><ShieldCheck/><strong>Conserve biodiversity → sustain life and safeguard our shared future</strong></div>
  <p className="q7a-figure-note">Original study schematic based on the three importance headings in the supplied evaluation scheme. It is not an official VTU figure or a reproduced source-PDF illustration.</p>
 </section>;
}

export default function PremiumDecJan2026Q7a(){
 return <main className="q7a-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
  <a className="q7a-back" href="#/premium-dec-jan-2026-q6b"><ArrowLeft size={16}/> Back to Premium Q6(b) · NAAQS</a>
  <header className="q7a-hero"><div className="q7a-orb" aria-hidden="true"/><div className="q7a-hero-copy">
   <div className="q7a-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
   <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q7(a) · Definition and importance of biodiversity</h2>
   <div className="q7a-meta"><span><BookOpen/> Question 7(a)</span><span><CheckCircle2/> 10 marks</span><span><Leaf/> Module 4 · Biodiversity</span></div>
  </div><div className="q7a-score"><strong>02 <small>MARKS</small></strong><i/><strong>08 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div></header>

  <nav className="q7a-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q6a">Q6(a) · Ozone depletion</a><a href="#/premium-dec-jan-2026-q6b">Q6(b) · NAAQS</a><a className="active" href="#/premium-dec-jan-2026-q7a" aria-current="page">Q7(a) · Biodiversity</a><a href="#/premium-dec-jan-2026-q7b">Q7(b) · Habitat loss &amp; conservation</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>

  <section className="q7a-question"><span>ORIGINAL VTU QUESTION · 7(a) · 10 MARKS</span><h2>Define Biodiversity . Explain the importance of biodiversity .</h2><div><span>December 2025 / January 2026</span><span>Module 4 — Biodiversity</span><span>10 Marks</span></div></section>

  <section className="q7a-intro"><div><Globe2/><span>CORE IDEA</span></div><p>Biodiversity, or biological diversity, is the variety of living organisms found on Earth or in a particular habitat. It includes the different kinds of plants and animals and the relationships among living organisms and their surroundings. Biodiversity is essential because it supports ecosystem functioning, provides resources and benefits to people, and has value in its own right.</p></section>

  <section className="q7a-official" aria-labelledby="q7a-official-title">
   <div className="q7a-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div><h2 id="q7a-official-title">Definition and importance of biodiversity</h2>
   <div className="q7a-mark-split"><article><b>02 MARKS</b><span>Definition of biodiversity</span></article><article><b>08 MARKS</b><span>Ecological, economic and ethical importance</span></article></div>
   <section className="q7a-definition"><span>01 · DEFINITION · 2 MARKS</span><h3>Biodiversity</h3><p>Biodiversity is the <strong>variety of plant and animal life in the world or in a particular habitat.</strong> It represents the variety of living organisms present in a region and the biological richness of that area.</p></section>
   <div className="q7a-official-groups">
    <section className="eco"><h3><b>02</b> Ecological importance</h3><span>PART OF THE 8-MARK IMPORTANCE SECTION</span><ol>
     <li><strong>Maintains ecological balance:</strong> Different organisms perform different functions in ecosystems. Their interactions help maintain ecosystem stability and resilience.</li>
     <li><strong>Maintains food chains and food webs:</strong> Plants, herbivores, carnivores and decomposers are linked through feeding relationships and energy flow.</li>
     <li><strong>Supports nutrient cycling and soil formation:</strong> Microorganisms and soil organisms decompose organic matter and recycle nutrients, supporting soil fertility and plant growth.</li>
     <li><strong>Enables pollination and seed dispersal:</strong> Insects, birds, bats and other animals help pollinate flowers and disperse seeds, supporting plant reproduction.</li>
     <li><strong>Regulates climate and water processes:</strong> Forests, wetlands, oceans and soils store carbon and influence climate, water flows and environmental conditions.</li>
    </ol></section>
    <section className="econ"><h3><b>03</b> Economic importance</h3><span>PART OF THE 8-MARK IMPORTANCE SECTION</span><ol>
     <li><strong>Food resources:</strong> Biodiversity provides crops, fruits, livestock, fish and other food resources. Pollinators and natural pest-control organisms also support agriculture.</li>
     <li><strong>Medicines and raw materials:</strong> Plants, animals and microorganisms provide medicinal compounds, timber, fibres, fuel and other useful products.</li>
     <li><strong>Genetic resources:</strong> Wild relatives and diverse varieties provide useful traits such as pest resistance, disease resistance and tolerance to environmental stress for crop improvement.</li>
     <li><strong>Employment and livelihoods:</strong> Agriculture, forestry, fisheries and other nature-based activities provide income and employment to many communities.</li>
     <li><strong>Tourism and recreation:</strong> Wildlife, forests, wetlands and scenic natural areas support ecotourism and recreation, generating income when managed sustainably.</li>
    </ol></section>
    <section className="ethic"><h3><b>04</b> Ethical importance</h3><span>PART OF THE 8-MARK IMPORTANCE SECTION</span><ol>
     <li><strong>Intrinsic value of life:</strong> Every species has value in its own right and deserves consideration, even if it has no known direct economic use to humans.</li>
     <li><strong>Moral responsibility:</strong> Humans have a responsibility to avoid unnecessary destruction of species and habitats and to protect other forms of life.</li>
     <li><strong>Duty to future generations:</strong> Biodiversity should be conserved so that future generations can inherit healthy ecosystems and enjoy their benefits.</li>
     <li><strong>Respect for cultural values:</strong> Many species and natural places are important to the cultural, spiritual and traditional practices of communities.</li>
    </ol></section>
   </div>
   <p className="q7a-scheme-note"><strong>Marking-scheme accuracy:</strong> The supplied scheme assigns 2 marks to the definition and 8 marks to the three importance headings together. It does not state separate marks for ecological, economic or ethical importance, so no sub-mark allocation is invented.</p>
   <div className="q7a-conclusion"><strong>Conclusion:</strong> Biodiversity is essential for maintaining ecological balance, providing food, medicines and livelihoods, and fulfilling our ethical responsibility towards all forms of life and future generations. Therefore, its conservation is necessary for a healthy and sustainable planet.</div>
  </section>

  <section className="q7a-neon" aria-labelledby="q7a-neon-title"><div className="q7a-kicker">PART B · SEPARATE PREMIUM NEON STUDY ANSWER</div><div className="q7a-section-heading"><div><h2 id="q7a-neon-title">Understand biodiversity through three lenses</h2><p>Remember the same three headings in the VTU scheme, now connected to real ecosystem functions and human values.</p></div><span>3 DIMENSIONS</span></div>
   <div className="q7a-dimensions"><article className="eco"><span>01 · ECOLOGY</span><h3>Nature keeps working</h3><p>Species interact in food webs, recycle nutrients, pollinate plants and help regulate climate and water systems.</p></article><article className="econ"><span>02 · ECONOMY</span><h3>Nature supports livelihoods</h3><p>Biological resources provide food, medicines, useful materials, genetic resources, employment and tourism opportunities.</p></article><article className="ethic"><span>03 · ETHICS</span><h3>Life deserves respect</h3><p>Species have intrinsic value. People have a duty to conserve life and pass biodiversity on to future generations.</p></article></div>
   <div className="q7a-levels"><div><span>SUPPORTING CONCEPT</span><h3>Three levels of biodiversity</h3><p>These levels help explain what biodiversity includes; the official 8-mark importance answer remains organised under ecological, economic and ethical headings.</p></div><div className="q7a-level-grid"><article><b>01</b><strong>Genetic diversity</strong><small>Variation within a species or population</small></article><article><b>02</b><strong>Species diversity</strong><small>Variety of species in a habitat or region</small></article><article><b>03</b><strong>Ecosystem diversity</strong><small>Variety of habitats and ecological communities</small></article></div></div>
  </section>

  <BiodiversityMap/>

  <section className="q7a-memory"><span>QUICK REVISION · E–E–E</span><div><b>ECOLOGICAL</b><ArrowRight/><b>ECONOMIC</b><ArrowRight/><b>ETHICAL</b></div><p>Ecology sustains life · Economy supports livelihoods · Ethics protects the right of life to exist</p></section>
  <section className="q7a-tips"><span>EXAM-WRITING TIPS</span><ol><li>Begin with the exact definition of biodiversity for the 2-mark part.</li><li>Write three clearly numbered headings: ecological, economic and ethical importance.</li><li>Explain each point in one or two complete sentences; use relevant examples such as pollination, fisheries, medicinal plants and ecotourism.</li><li>Draw the three-branch importance map after the written explanation if time permits.</li><li>End with a brief conclusion connecting biodiversity conservation to ecological balance and future generations.</li></ol></section>
  <section className="q7a-sources"><span>SOURCE REFERENCES &amp; ACADEMIC ACCURACY</span><ul><li><strong>Official VTU Scheme of Evaluation, Q7(a):</strong> supplied scheme text — definition (2 marks) and ecological, economic and ethical importance together (8 marks).</li><li><strong>Original Dec/Jan 2026 question:</strong> user-supplied question wording, 7(a), 10 marks.</li><li><strong>BCV755B Full Notes:</strong> identified by the user as the source PDF. The supplied text extract in this request contains Module 1 material but does not include the Module 4 biodiversity pages; therefore, no Module 4 PDF page or figure number is claimed here.</li><li><strong>Existing CNR-IA-2 answer dataset:</strong> Module 4 Q7(a) entry was used as supporting project content; the answer was reorganised to follow the supplied three-heading evaluation scheme.</li><li><strong>Diagram:</strong> original study schematic prepared for this answer; not an official VTU or source-PDF figure.</li></ul></section>
  <div className="q7a-footer-links"><a href="#/premium-dec-jan-2026-q6b">Previous premium answer · Q6(b) <ArrowRight size={15}/></a><a href="#/premium-dec-jan-2026-solved">Premium solved series home <ArrowRight size={15}/></a><a href="#/dec-jan-2026">Original question paper <ArrowRight size={15}/></a></div>
 </main>;
}
