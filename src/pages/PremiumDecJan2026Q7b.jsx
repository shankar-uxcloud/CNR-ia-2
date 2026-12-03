import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Leaf, Sparkles, ShieldCheck, Trees, Sprout, Waves, Building2, Dna, Users, Scale, Microscope, RefreshCw, MapPinned, Bird, Seedling } from 'lucide-react';
import './PremiumDecJan2026Q7b.css';

const inSitu = [
 ['Protected areas','National parks','Legally protected areas conserve ecosystems, wildlife, habitats and natural ecological processes. Harmful activities are restricted or regulated so native species can survive in their natural surroundings.'],
 ['Protected areas','Wildlife sanctuaries','These areas are established mainly to protect wild animals and their habitats. Activities are regulated under the applicable protection framework to reduce disturbance and threats.'],
 ['Protected areas','Biosphere reserves','Large conservation landscapes combine biodiversity protection with sustainable development and research. They commonly use core, buffer and transition zones for different levels of protection and compatible human activity.'],
 ['Community protection','Community and conservation reserves','Community, private and shared landscapes can be recognised and managed for conservation. Local participation helps protect habitats while recognising community stewardship.'],
 ['Community protection','Sacred groves and community forests','Traditional community-protected natural areas conserve native species, habitats and cultural values through locally maintained rules and practices.'],
 ['Habitat connectivity','Wildlife corridors and habitat restoration','Corridors reconnect isolated habitat patches and help organisms move between them. Restoring degraded forests, wetlands, grasslands and river corridors with suitable native species improves habitat quality.']
];
const exSitu = [
 ['Living collections','Zoological parks','Zoos maintain selected wild animal species under managed care and can support conservation breeding, education and research. They complement—not replace—the protection of species in natural habitats.'],
 ['Living collections','Botanical gardens and arboreta','They maintain living collections of plants for conservation, propagation, education and research, including plants that may be threatened in the wild.'],
 ['Stored genetic material','Seed banks','Seeds are collected, dried and stored under controlled conditions so plant genetic resources can be conserved for future propagation and research.'],
 ['Stored genetic material','Gene banks','Seeds, pollen, tissues, DNA or other genetic material are preserved under controlled conditions to retain genetic resources for future use.'],
 ['Advanced preservation','Tissue culture and cryopreservation','Plant cells, tissues, embryos or reproductive material can be maintained in vitro or preserved at very low temperatures for long-term conservation.'],
 ['Managed recovery','Captive breeding and reintroduction','Threatened animals may be bred under managed conditions. Where habitat and threats have been addressed, suitable individuals may be reintroduced into restored natural habitats.']
];
const support = [
 ['Sustainable land and water management','Plan land and water use so that habitats, ecological flows and natural resources are not degraded. Responsible management reduces pressure on forests, wetlands, rivers and other ecosystems.'],
 ['Legislation and policy','Enforce environmental and wildlife laws and policies to control illegal hunting and trade, destructive land conversion and pollution.'],
 ['Community involvement','Involve local and indigenous communities in planning, monitoring, benefit-sharing and sustainable resource use. Their participation strengthens long-term stewardship.'],
 ['Research and monitoring','Use biodiversity surveys, habitat mapping, population monitoring and threat assessment to identify conservation needs and evaluate outcomes.']
];

function MethodCard({ item, index, tone }) {
 const [group,title,detail] = item;
 return <article className={`q7b-method ${tone}`}><div className="q7b-method-top"><span>{String(index+1).padStart(2,'0')}</span><small>{group}</small></div><h4>{title}</h4><p>{detail}</p></article>;
}

function HabitatDiagram(){
 return <section className="q7b-diagram" aria-labelledby="q7b-diagram-title">
  <div className="q7b-section-heading"><div><span>VISUAL ANSWER · STUDY SCHEMATIC</span><h2 id="q7b-diagram-title">From habitat loss to biodiversity recovery</h2><p>Follow the threat pathway, then compare the two complementary conservation approaches.</p></div><b>CAUSE → RESPONSE</b></div>
  <div className="q7b-threat-flow">
   <div className="q7b-flow-node danger"><Trees/><strong>Habitat loss</strong><small>Destruction · alteration · degradation</small></div>
   <div className="q7b-flow-arrow" aria-hidden="true">↓</div>
   <div className="q7b-threat-grid">
    <article><span>01</span><strong>Habitat conversion</strong><small>Agriculture · roads · settlements · dams</small></article>
    <article><span>02</span><strong>Habitat degradation</strong><small>Pollution · overgrazing · extraction</small></article>
    <article><span>03</span><strong>Fragmentation</strong><small>Large habitat split into isolated patches</small></article>
   </div>
   <div className="q7b-flow-arrow" aria-hidden="true">↓</div>
   <div className="q7b-impact"><strong>Ecological consequences</strong><span>Less food and shelter</span><i>→</i><span>Population decline</span><i>→</i><span>Local extinction risk and ecosystem disruption</span></div>
  </div>
  <div className="q7b-response-label"><span>CONSERVATION RESPONSE</span><i aria-hidden="true">↓</i></div>
  <div className="q7b-two-paths">
   <article className="in"><span>PATH A · IN-SITU</span><ShieldCheck/><h3>Conserve in the natural habitat</h3><p>Protected areas · Corridors · Habitat restoration · Sustainable land and water management</p><small>Protects species, habitats and ecological interactions where they naturally occur.</small></article>
   <article className="ex"><span>PATH B · EX-SITU</span><Dna/><h3>Conserve outside the natural habitat</h3><p>Zoos · Botanical gardens · Seed banks · Gene banks · Cryopreservation</p><small>Safeguards selected species and genetic material under managed conditions.</small></article>
  </div>
  <div className="q7b-support"><Users/><div><strong>Enabling support for both paths</strong><p>Legislation and policies · Community participation · Research and monitoring · Awareness</p></div></div>
  <div className="q7b-outcome"><Sprout/><strong>Habitat protection + species and genetic-resource safeguarding = stronger biodiversity conservation</strong></div>
  <p className="q7b-figure-note">Original study schematic organised from the supplied Q7(b) evaluation points and the repository's verified Q7(b) answer dataset. It is not an official VTU diagram or a reproduced figure from the notes PDF.</p>
 </section>
}

export default function PremiumDecJan2026Q7b(){
 return <main className="q7b-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
  <a className="q7b-back" href="#/premium-dec-jan-2026-q7a"><ArrowLeft size={16}/> Back to Premium Q7(a) · Biodiversity</a>
  <header className="q7b-hero"><div className="q7b-orb" aria-hidden="true"/><div className="q7b-hero-copy">
   <div className="q7b-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
   <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q7(b) · Habitat loss and methods of biodiversity conservation</h2>
   <div className="q7b-meta"><span><BookOpen/> Question 7(b)</span><span><CheckCircle2/> 10 marks</span><span><Leaf/> Module 4 · Biodiversity</span></div>
  </div><div className="q7b-score"><strong>02 <small>MARKS</small></strong><i/><strong>08 <small>MARKS</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div></header>

  <nav className="q7b-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q7a">Q7(a) · Biodiversity</a><a className="active" href="#/premium-dec-jan-2026-q7b" aria-current="page">Q7(b) · Habitat loss &amp; conservation</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>

  <section className="q7b-question"><span>ORIGINAL VTU QUESTION · 7(b) · 10 MARKS</span><h2>What is habitat loss? Discuss the methods of conservation of biodiversity</h2><div><span>December 2025 / January 2026</span><span>Module 4 — Biodiversity</span><span>10 Marks</span></div></section>

  <section className="q7b-official" aria-labelledby="q7b-official-title">
   <div className="q7b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div><h2 id="q7b-official-title">Habitat loss and methods of conservation of biodiversity</h2>
   <div className="q7b-mark-split"><article><b>02 MARKS</b><span>Definition of habitat loss</span></article><article><b>08 MARKS</b><span>Methods of biodiversity conservation</span></article></div>
   <section className="q7b-definition"><span>01 · DEFINITION · 2 MARKS</span><h3>Habitat loss</h3><p><strong>Habitat loss is the destruction or alteration of a natural environment, making it unable to support the plants and animals that once lived there.</strong> It may involve the complete removal of a habitat or changes that reduce its ability to provide suitable food, shelter and conditions for native organisms.</p></section>
   <div className="q7b-method-intro"><span>02 · METHODS OF BIODIVERSITY CONSERVATION · 8 MARKS</span><p>Biodiversity conservation uses complementary <strong>in-situ</strong> methods (protecting organisms in their natural habitats) and <strong>ex-situ</strong> methods (conserving selected organisms or genetic material outside their natural habitats). Sustainable management, law, community action and scientific monitoring support both approaches.</p></div>
   <section className="q7b-official-group in"><div className="q7b-group-heading"><ShieldCheck/><div><h3>A. In-situ conservation — protection in natural habitats</h3><span>PROTECTED AREAS · HABITAT CONSERVATION AND RESTORATION</span></div></div>
    <ol>{inSitu.map((item,i)=><li key={item[1]}><strong>{item[1]}:</strong> {item[2]}</li>)}</ol>
   </section>
   <section className="q7b-official-group manage"><div className="q7b-group-heading"><Waves/><div><h3>B. Sustainable land and water management</h3><span>CONSERVE HABITAT QUALITY AND ECOLOGICAL PROCESSES</span></div></div>
    <p>Land and water resources should be used in a planned and sustainable manner. Protecting forests, wetlands, rivers and grasslands from degradation helps maintain habitat quality, ecological flows and the natural resources on which species depend. Habitat restoration should use suitable native vegetation and reconnect fragmented natural areas where appropriate.</p>
   </section>
   <section className="q7b-official-group ex"><div className="q7b-group-heading"><Dna/><div><h3>C. Ex-situ conservation — protection outside natural habitats</h3><span>ZOOLOGICAL PARKS · BOTANICAL GARDENS · GENE AND SEED BANKS</span></div></div>
    <ol>{exSitu.map((item,i)=><li key={item[1]}><strong>{item[1]}:</strong> {item[2]}</li>)}</ol>
   </section>
   <section className="q7b-official-group support"><div className="q7b-group-heading"><Users/><div><h3>D. Supporting conservation measures</h3><span>POLICY · PEOPLE · EVIDENCE</span></div></div>
    <ol>{support.map((item,i)=><li key={item[0]}><strong>{item[0]}:</strong> {item[1]}</li>)}</ol>
   </section>
   <p className="q7b-scheme-note"><strong>Marking-scheme accuracy:</strong> The supplied scheme allocates 2 marks to the definition and 8 marks to the methods of biodiversity conservation. It lists the method areas but does not assign individual marks to each method. No further sub-mark split is invented.</p>
   <div className="q7b-conclusion"><strong>Conclusion:</strong> Habitat loss threatens the survival of native plants and animals by destroying or altering their natural environment. Biodiversity can be conserved through protected areas, habitat restoration, sustainable land and water management, ex-situ facilities and genetic-resource banks, supported by effective laws, community participation, research and monitoring.</div>
  </section>

  <section className="q7b-neon" aria-labelledby="q7b-neon-title"><div className="q7b-kicker">PART B · SEPARATE PREMIUM NEON VISUAL STUDY ANSWER</div><div className="q7b-section-heading"><div><h2 id="q7b-neon-title">Two conservation pathways. One biodiversity goal.</h2><p>Remember the answer as a connected system: protect natural habitats, safeguard species and genetic resources, and support conservation through people, policy and science.</p></div><span>IN-SITU + EX-SITU</span></div>
   <div className="q7b-pillars">
    <article className="in"><span>01 · IN-SITU</span><ShieldCheck/><h3>Protect life where it lives</h3><p>National parks, wildlife sanctuaries, biosphere reserves, community reserves, sacred groves, habitat corridors and ecological restoration.</p><small>Core idea: protect the habitat and its natural ecological relationships.</small></article>
    <article className="ex"><span>02 · EX-SITU</span><Dna/><h3>Safeguard beyond the habitat</h3><p>Zoos, botanical gardens, seed banks, gene banks, tissue culture, cryopreservation and carefully planned captive breeding.</p><small>Core idea: maintain selected organisms and genetic material under managed conditions.</small></article>
   </div>
   <div className="q7b-management"><span>03 · SUPPORTING FRAMEWORK</span><h3>Make conservation effective and lasting</h3><div>{support.map((item,i)=><article key={item[0]}><b>{String(i+1).padStart(2,'0')}</b><strong>{item[0]}</strong><p>{item[1]}</p></article>)}</div></div>
   <div className="q7b-definition-card"><span>REMEMBER THE DEFINITION</span><p><strong>Habitat loss = destruction or alteration</strong> of a natural environment until it cannot support the plants and animals that lived there.</p></div>
  </section>

  <HabitatDiagram/>

  <section className="q7b-memory"><span>QUICK REVISION · H–I–E–S</span><div><b>H · Habitat definition</b><ArrowRight/><b>I · In-situ protection</b><ArrowRight/><b>E · Ex-situ safeguarding</b><ArrowRight/><b>S · Supporting measures</b></div><p><strong>In-situ = in the natural habitat.</strong> <strong>Ex-situ = outside the natural habitat.</strong> Then recall laws, community involvement, research and monitoring.</p></section>

  <section className="q7b-tips"><span>EXAM-WRITING TIPS</span><ol><li>Begin with the exact 2-mark definition of habitat loss.</li><li>For the 8-mark discussion, clearly distinguish in-situ and ex-situ conservation.</li><li>Include protected areas, habitat conservation/restoration and sustainable land and water management.</li><li>Name zoos, botanical gardens, gene banks, seed banks and cryopreservation.</li><li>Finish with legislation, community involvement, research and monitoring, followed by a short conclusion.</li></ol></section>

  <section className="q7b-sources"><span>SOURCE REFERENCES &amp; ACADEMIC ACCURACY</span><ul>
   <li><strong>Original Dec/Jan 2026 question:</strong> Question wording is preserved from the supplied prompt and the repository's Q7(b) record. An original question-paper PDF page number has not been independently verified here.</li>
   <li><strong>VTU Scheme of Evaluation, Q7(b):</strong> Supplied assessment structure — habitat-loss definition (2 marks) and methods of biodiversity conservation (8 marks). The scheme's methods list is represented without inventing method-wise marks.</li>
   <li><strong>Existing CNR-IA-2 verified answer dataset:</strong> <code>src/data/decJan2026Additional.js</code>, record <code>id: '7b'</code>, Module 4. Used for the repository's method descriptions and classification into in-situ, ex-situ and supporting measures.</li>
   <li><strong>BCV755B Full Notes supplied extract:</strong> The text included in the request contains Module 1 (Land) material, not the Module 4 biodiversity/habitat-conservation pages. Therefore no Module 4 PDF page or figure number, nor examples attributed to those missing pages, are claimed.</li>
  </ul><p className="q7b-figure-note">The diagram above is an original learning schematic based on the supplied evaluation points and existing verified repository answer content. It is not presented as an official VTU figure.</p></section>

  <div className="q7b-footer-links"><a href="#/premium-dec-jan-2026-q7a"><ArrowLeft size={15}/> Previous · Q7(a)</a><a href="#/premium-dec-jan-2026-solved">Premium solved home <ArrowRight size={15}/></a><a href="#/dec-jan-2026">Original question paper <ArrowRight size={15}/></a></div>
 </main>;
}
