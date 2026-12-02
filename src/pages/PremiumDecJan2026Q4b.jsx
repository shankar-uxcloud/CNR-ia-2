import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Waves, Shield, Droplets, Gauge, Leaf, MapPin, Radio, Wrench, Sparkles } from 'lucide-react';
import './PremiumDecJan2026Q4b.css';

const structural = [
  ['Sea walls and coastal barriers','Construct protective barriers along vulnerable coastal stretches to reduce the movement and impact of seawater.'],
  ['Floodgates and sluice gates','Use gates to regulate the entry and movement of seawater through coastal channels and openings.'],
  ['Elevating land','Raise or elevate vulnerable low-lying land where appropriate to reduce exposure to seawater ingress and coastal flooding.'],
  ['Dikes and levees','Build raised embankments to protect low-lying coastal areas from the entry of saline water.'],
];
const groundwater = [
  ['Water injection into bore wells','Inject suitable freshwater through bore wells, where technically and hydrogeologically appropriate, to help maintain freshwater pressure.'],
  ['Aquifer recharge','Promote recharge of coastal aquifers so that freshwater levels are maintained and saline-water movement is discouraged.'],
  ['Reduce groundwater pumping','Control excessive groundwater extraction. Lower pumping reduces the fall in freshwater levels that can allow seawater to move inland.'],
];
const additional = [
  ['Natural and eco-based solutions','Protect and restore suitable coastal ecosystems and natural buffers that help reduce coastal exposure.'],
  ['Zoning regulation','Regulate land use and groundwater-dependent activities in vulnerable coastal zones.'],
  ['Regular inspection and repair','Inspect protective structures and groundwater-control systems regularly; repair damage and maintain their effectiveness.'],
  ['Early warning systems','Install monitoring and warning systems to identify saline-water intrusion or coastal risks early and support timely action.'],
];

function MethodGroup({title,mark,icon:Icon,items,tone}) {
 return <section className={`swi-method-group swi-${tone}`}><div className="swi-group-heading"><span className="swi-group-icon"><Icon/></span><div><h3>{title}</h3><small>{mark}</small></div></div><div className="swi-method-grid">{items.map(([name,detail],i)=><article key={name}><span>{String(i+1).padStart(2,'0')}</span><div><h4>{name}</h4><p>{detail}</p></div></article>)}</div></section>;
}
function IngressDiagram(){
 return <section className="swi-diagram"><div className="swi-kicker">STUDY FIGURE 1 · CONCEPTUAL CROSS-SECTION</div><h2>How over-pumping can encourage seawater ingress</h2><div className="swi-cross-section" role="img" aria-label="Conceptual diagram showing seawater moving inland toward a coastal freshwater aquifer when groundwater is over-pumped"><div className="swi-sea"><Waves/><b>SEA</b><small>Saline water</small></div><div className="swi-land"><span className="swi-ground-label">COASTAL LAND</span><div className="swi-aquifer"><b>FRESHWATER AQUIFER</b><small>Fresh groundwater</small></div><div className="swi-well"><span/><b>Over-pumped well</b></div><div className="swi-intrusion">SEAWATER MOVES INLAND →</div></div></div><p className="swi-note">Conceptual learning diagram only; it is not a site-specific geological cross-section or a measured groundwater profile.</p></section>;
}

export default function PremiumDecJan2026Q4b(){
 return <main className="swi-page mx-auto max-w-6xl px-4 py-7 sm:px-8 sm:py-10">
  <a className="swi-back" href="#/premium-dec-jan-2026-q4a"><ArrowLeft size={16}/> Back to Premium Q4(a) · Water basins</a>
  <header className="swi-hero"><div className="swi-kicker">PREMIUM SOLVED SERIES · VTU 2022 SCHEME</div><p>BCV755B · CONSERVATION OF NATURAL RESOURCES</p><h1>Premium Dec/Jan 2026 <em>Solved</em></h1><h2>Q4(b) · Seawater ingress and methods to reduce it</h2><div className="swi-meta"><span><BookOpen/> Question 4(b)</span><span><CheckCircle2/> 10 marks</span><span><Droplets/> Module 2 · Water</span></div></header>
  <nav className="swi-nav" aria-label="Premium question navigation"><a href="#/premium-dec-jan-2026-q3b">Q3(b) · Inter-basin transfer</a><a href="#/premium-dec-jan-2026-q4a">Q4(a) · Water basins</a><a className="active" href="#/premium-dec-jan-2026-q4b">Q4(b) · Seawater ingress</a></nav>
  <section className="swi-question"><span>ORIGINAL VTU QUESTION · 4(b) · 10 MARKS</span><h2>Write a note on sea water Ingress and list the methods used to reduce sea water ingress.</h2><div><span>December 2025 / January 2026</span><span>Module 2 — Water</span><span>10 Marks</span></div></section>
  <section className="swi-official"><div className="swi-kicker">PART A · OFFICIAL SCHEME-ALIGNED EXAMINATION ANSWER</div><h2>Seawater ingress and its control</h2><div className="swi-mark"><b>04 MARKS</b><strong>Meaning, cause and explanation</strong><span>06 MARKS</span><strong>Methods used to reduce seawater ingress</strong></div>
   <section className="swi-explanation"><h3>1. Seawater ingress — 4 marks</h3><p><strong>Definition:</strong> Seawater ingress is the movement of saline seawater into freshwater aquifers in coastal regions. It occurs when the natural balance between freshwater in the aquifer and seawater is disturbed.</p><p><strong>Cause — excessive groundwater utilisation:</strong> When groundwater is pumped from coastal wells and bore wells more rapidly than it is replenished, the freshwater level and pressure in the aquifer decrease. This weakens the natural freshwater barrier that normally limits seawater movement. As a result, saline water can move inland or upward into the freshwater aquifer, making groundwater salty and less suitable for drinking, irrigation and other uses.</p><p>Therefore, excessive and uncontrolled groundwater extraction is an important cause of seawater ingress. Maintaining freshwater levels and managing pumping are essential to protect coastal groundwater.</p></section>
   <section className="swi-methods"><div className="swi-kicker">METHODS TO REDUCE SEAWATER INGRESS · 6 MARKS</div><h3>2. Control and prevention methods</h3>
    <MethodGroup title="Engineering and structural solutions" mark="Structural protection" icon={Wrench} items={structural} tone="structure"/>
    <MethodGroup title="Groundwater protection measures" mark="Maintain freshwater pressure and recharge" icon={Gauge} items={groundwater} tone="groundwater"/>
    <MethodGroup title="Natural, regulatory and monitoring measures" mark="Coastal resilience and ongoing management" icon={Leaf} items={additional} tone="eco"/>
   </section>
   <p className="swi-conclusion"><strong>Conclusion:</strong> Seawater ingress is the intrusion of saline water into coastal freshwater aquifers, often promoted by excessive groundwater pumping. It can be reduced through coastal protection structures, groundwater recharge and controlled extraction, eco-based measures, zoning, regular inspection and early warning systems.</p>
  </section>
  <section className="swi-visual"><div className="swi-kicker">PART B · PREMIUM NEON VISUAL STUDY ANSWER</div><h2>Protect the freshwater barrier</h2><p>Remember the cause first, then group the control methods into protection, groundwater management and monitoring.</p><IngressDiagram/><div className="swi-pillars"><article><Shield/><b>Protect the coast</b><span>Sea walls · Barriers · Gates · Dikes · Levees</span></article><article><Droplets/><b>Protect the aquifer</b><span>Injection · Recharge · Reduce pumping</span></article><article><Radio/><b>Monitor and manage</b><span>Zoning · Inspection · Early warning</span></article></div></section>
  <section className="swi-revision"><div className="swi-kicker">QUICK REVISION</div><h2>Remember: 4 + 6 = 10</h2><div><article><b>4</b><strong>Meaning and cause</strong><p>Saline water enters freshwater aquifers due to disturbance of freshwater pressure; excessive groundwater pumping is the cause in the supplied scheme.</p></article><article><b>6</b><strong>Methods</strong><p>Structural protection · Groundwater measures · Natural/eco solutions · Zoning · Inspection/repair · Early warning</p></article></div></section>
  <section className="swi-tips"><div className="swi-kicker">VTU EXAM-WRITING TIPS</div><h2>How to present this for 10 marks</h2><ol><li>Begin with the exact definition: saline water moving into freshwater aquifers.</li><li>Explain excessive groundwater utilisation and the reduction in freshwater pressure.</li><li>Use clear headings for engineering and structural solutions.</li><li>Include groundwater protection: injection into bore wells, aquifer recharge and reduced pumping.</li><li>Do not omit zoning, regular inspection and repair, or early warning systems.</li><li>Draw a simple labelled coastal aquifer diagram if time permits.</li></ol></section>
  <section className="swi-sources"><div className="swi-kicker">SOURCE REFERENCES &amp; ACADEMIC ACCURACY</div><h2>References used</h2><ul><li><strong>User-supplied VTU Scheme of Evaluation, Q4(b):</strong> seawater ingress definition and excessive groundwater utilisation (4 marks); methods to reduce ingress (6 marks). Method headings and examples follow the supplied transcription.</li><li><strong>BCV755B Full Notes:</strong> PDF page and figure numbers have not been independently verified for this question; no page or official figure number is claimed.</li><li><strong>Study Figure 1:</strong> original conceptual cross-section for learning, not a numbered figure reproduced from the source PDF.</li></ul><p><strong>Scope note:</strong> The answer preserves the methods in the supplied scheme. Brief explanatory wording is added to make each listed method understandable; no unverified quantitative claims are introduced.</p></section>
  <footer className="swi-footer"><span>PREMIUM STUDY PAGE · CNR-IA-2</span><a href="#/dec-jan-2026">Return to original question paper <ArrowRight/></a></footer>
 </main>;
}
