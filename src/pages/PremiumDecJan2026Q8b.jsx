import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Dna, Flower2, Leaf, Sparkles, Sprout, Trees, PawPrint, ShieldCheck, Users } from 'lucide-react';
import './PremiumDecJan2026Q8b.css';

const notes = [
  {id:'gene',title:'Gene banks',icon:Dna,tone:'cyan',meaning:'A gene bank is a facility or organised system used to collect, preserve and manage genetic material so that genetic diversity remains available for future use.',details:['Stores plant genetic resources such as seeds, pollen, tissues, cells or DNA under suitable controlled conditions.','Preserves valuable traits such as disease resistance, drought tolerance and other useful genetic variation.','Supports plant breeding, scientific research, crop improvement and restoration programmes.','Storage methods depend on the material: seed storage, in-vitro conservation and cryopreservation may be used.'],cue:'GENE BANK = genetic material preserved for future use.'},
  {id:'pollen',title:'Pollen culture',icon:Flower2,tone:'violet',meaning:'Pollen culture is an in-vitro plant-tissue-culture technique in which isolated pollen grains or their immature stages (microspores) are grown on a sterile nutrient medium to obtain haploid embryos or plants.',details:['The pollen or microspores are collected at a suitable developmental stage and cultured aseptically on a nutrient medium.','Under suitable conditions, they develop into haploid embryos or plantlets rather than following the normal fertilisation pathway.','Chromosome doubling can produce doubled-haploid plants that are genetically uniform and useful in plant breeding.','It can shorten the time needed to develop stable breeding lines; success depends on species and culture conditions.'],cue:'POLLEN CULTURE = pollen / microspore → haploid plant → doubled haploid line.'},
  {id:'social',title:'Social forestry',icon:Sprout,tone:'emerald',meaning:'Social forestry is the planned planting, protection and management of trees outside conventional forests, with the participation and benefit of local communities.',details:['Trees may be raised on village commons, roadsides, canal banks, farm boundaries, school grounds and other community or private lands.','It supplies local needs such as fuelwood, fodder, small timber and other tree products.','It can create rural employment, improve tree cover, protect soil and reduce pressure on natural forests when planned sustainably.','Community participation, suitable native species, fair access and long-term maintenance are important for success.'],cue:'SOCIAL FORESTRY = people + trees + community benefits.'},
  {id:'zoo',title:'Zoological gardens',icon:PawPrint,tone:'pink',meaning:'A zoological garden or zoo is a managed facility that keeps wild animals in suitable enclosures for conservation, education, research and, where appropriate, captive breeding.',details:['Contributes to ex-situ conservation by maintaining selected threatened species outside their natural habitats.','May support scientifically managed captive-breeding programmes and genetic management.','Provides education and public awareness about wildlife, habitats and biodiversity threats.','Supports veterinary care and research; animal welfare, suitable habitats and trained staff are essential.','Zoos complement, but cannot replace, conservation of species in their natural ecosystems.'],cue:'ZOOLOGICAL GARDEN = ex-situ wildlife care + education + research.'},
];

function NoteCard({item,index,visual=false}) {
  const Icon=item.icon;
  return <article className={`q8b-note-card ${item.tone} ${visual?'visual':''}`}><div className="q8b-note-top"><span>{String(index+1).padStart(2,'0')}</span><Icon aria-hidden="true"/></div><h3>{item.title}</h3>{visual?<><p>{item.meaning}</p><div className="q8b-note-cue">{item.cue}</div></>:<><p>{item.meaning}</p><ul>{item.details.map((point)=><li key={point}>{point}</li>)}</ul></>}</article>;
}

function ConservationMap(){
 return <section className="q8b-panel q8b-map" aria-labelledby="q8b-map-title">
  <div className="q8b-section-head"><div><span>ORIGINAL STUDY SCHEMATIC · VISUAL ANSWER</span><h2 id="q8b-map-title">Four short notes · two conservation roles</h2><p>Connect genetic-resource preservation, plant breeding, community tree management and wildlife conservation.</p></div><b>2.5 × 4 = 10</b></div>
  <div className="q8b-map-root"><ShieldCheck/><strong>BIODIVERSITY CONSERVATION</strong><small>Protect species · preserve genetic diversity · support sustainable use</small></div>
  <div className="q8b-map-stem" aria-hidden="true">↓</div>
  <div className="q8b-map-grid">
   <article className="cyan"><Dna/><span>GENETIC RESOURCE CONSERVATION</span><b>Gene banks</b><small>Store seeds, pollen, tissues and DNA</small></article>
   <article className="violet"><Flower2/><span>PLANT BREEDING TOOL</span><b>Pollen culture</b><small>Haploid and doubled-haploid lines</small></article>
   <article className="emerald"><Sprout/><span>COMMUNITY-BASED TREE CARE</span><b>Social forestry</b><small>Local needs, tree cover and livelihoods</small></article>
   <article className="pink"><PawPrint/><span>EX-SITU WILDLIFE CONSERVATION</span><b>Zoological gardens</b><small>Animal care, breeding, education and research</small></article>
  </div>
  <div className="q8b-map-outcome"><Leaf/><strong>Genetic security + plant improvement + community stewardship + wildlife care</strong></div>
  <p className="q8b-figure-note">Original study schematic. The four methods have distinct roles; social forestry is community-based tree management, while gene banks and zoological gardens are ex-situ conservation approaches.</p>
 </section>;
}

export default function PremiumDecJan2026Q8b(){
 return <main className="q8b-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
  <a className="q8b-back" href="#/premium-dec-jan-2026-q8a"><ArrowLeft size={16}/> Back to Premium Q8(a) · Climate agents</a>
  <header className="q8b-hero"><div className="q8b-orb" aria-hidden="true"/><div className="q8b-hero-copy">
   <div className="q8b-tags"><span><Sparkles size={14}/> PREMIUM SOLVED SERIES</span><span>VTU · 2022 SCHEME</span></div>
   <p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q8(b) · Gene banks, pollen culture, social forestry and zoological gardens</h2>
   <div className="q8b-meta"><span><BookOpen/> Question 8(b)</span><span><CheckCircle2/> 10 marks</span><span><Trees/> Module 4 · Biodiversity</span></div>
  </div><div className="q8b-score"><strong>02.5 <small>MARKS</small></strong><i/><strong>× 4 <small>SHORT NOTES</small></strong><label>SCHEME SPLIT · 10 MARKS</label></div></header>
  <nav className="q8b-nav" aria-label="Premium solved questions"><a href="#/premium-dec-jan-2026-q7b">Q7(b) · Conservation</a><a href="#/premium-dec-jan-2026-q8a">Q8(a) · Climate agents</a><a className="active" href="#/premium-dec-jan-2026-q8b" aria-current="page">Q8(b) · Four short notes</a><a href="#/premium-dec-jan-2026-solved">Solved series home</a></nav>
  <section className="q8b-question"><span>ORIGINAL VTU QUESTION · 8(b) · 10 MARKS</span><h2>Write short notes on : i. Gene banks ii. Pollen culture iii. Social forestry iv. Zoological gardens..</h2><div><span>December 2025 / January 2026</span><span>Module 4 — Biodiversity</span><span>10 Marks</span></div></section>
  <section className="q8b-official" aria-labelledby="q8b-official-title">
   <div className="q8b-kicker">PART A · OFFICIAL SCHEME-OF-EVALUATION ANSWER</div><h2 id="q8b-official-title">Four short notes · 2.5 marks each</h2>
   <div className="q8b-mark-grid">{notes.map((item,index)=><article key={item.id}><strong>2.5 MARKS</strong><span>{['(i)','(ii)','(iii)','(iv)'][index]} {item.title}</span></article>)}</div>
   <div className="q8b-official-grid">{notes.map((item,index)=><article className={`q8b-official-note ${item.tone}`} key={item.id}><div><span>{['(i)','(ii)','(iii)','(iv)'][index]} · 2.5 MARKS</span><h3>{item.title}</h3></div><p>{item.meaning}</p><ul>{item.details.map((detail)=><li key={detail}>{detail}</li>)}</ul></article>)}</div>
   <div className="q8b-conclusion"><strong>Conclusion:</strong> Gene banks preserve genetic resources, pollen culture supports plant breeding, social forestry promotes community participation in tree management, and zoological gardens contribute to ex-situ wildlife conservation, education and research.</div>
  </section>
  <section className="q8b-neon" aria-labelledby="q8b-neon-title">
   <div className="q8b-section-head"><div><span>PART B · PREMIUM NEON VISUAL STUDY ANSWER</span><h2 id="q8b-neon-title">Four concepts, four memorable roles</h2><p>Use the glowing cards to remember what each method conserves and how it contributes to biodiversity.</p></div><b>FOUR PILLARS</b></div>
   <div className="q8b-visual-grid">{notes.map((item,index)=><NoteCard key={item.id} item={item} index={index} visual/>)}</div>
  </section>
  <ConservationMap/>
  <section className="q8b-memory"><span>QUICK REVISION · MEMORY CUE</span><h2>G – P – S – Z</h2><div className="q8b-memory-grid"><p><b>G</b> · Gene banks → store genetic material</p><p><b>P</b> · Pollen culture → haploid plant production</p><p><b>S</b> · Social forestry → community tree management</p><p><b>Z</b> · Zoological gardens → ex-situ animal conservation</p></div><div><strong>Exam tip</strong><span>Write four clearly separated short notes. For each, include its meaning, one or two methods/features and its conservation or practical importance.</span></div></section>
  <section className="q8b-sources"><span>ACADEMIC SOURCE &amp; ACCURACY NOTE</span><h2>Source references</h2><p>The supplied VTU scheme allocates 2.5 marks to each of the four short notes (2.5 × 4 = 10). The repository’s existing Module 4 answer dataset contains concise topic explanations for all four concepts. The Module 1 excerpt pasted in this chat does not contain these Module 4 topics, and no exact PDF page numbers are asserted.</p><p>The explanations are expanded as standard academic descriptions for study. Gene-bank storage methods and pollen-culture outcomes depend on the species and material; the answer avoids claiming that every species can be preserved or regenerated by every method.</p></section>
  <footer className="q8b-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/premium-dec-jan-2026-q8a">Return to Q8(a) · <ArrowRight size={15}/></a></footer>
 </main>;
}
