import { useCallback, useMemo, useState } from 'react';
import HorizontalQuestionNavigator from '../components/HorizontalQuestionNavigator';
import { additionalDecJanAnswers, moduleNames } from '../data/decJan2026Additional';
import { evaluationScheme } from '../data/decJan2026Evaluation';
import { AnswerPresentationSwitch } from '../components/AnswerPresentation';
import AnswerStudyTools from '../components/AnswerStudyTools';
import UniversalAnswerNavigation from '../components/UniversalAnswerNavigation';
import QuestionConceptMap from '../components/QuestionConceptMap';
import ModuleTabs from '../components/ModuleTabs';
import './AnswerPresentation.css';
import './DecJan2026.modules.css';
import { ArrowLeft, BookOpen, CalendarDays, CheckCircle2, FileText, GraduationCap, Minus, Plus, RotateCcw, Type } from 'lucide-react';
const coreQuestionNavItems = [
  { id: 'q1-a', label: '1)a)', question: 'Discuss the ecological and economic importance of land as a natural resource.', module: 'Module 1 · Land' },
  { id: 'q1-b', label: '1)b)', question: 'What are the objectives of conservation of landforms? Explain the strategies to conserve landforms.', module: 'Module 1 · Land' },
  { id: 'q2-a', label: '2)a)', question: 'Explain the indicators of soil health and discuss the strategies to improve soil health.', module: 'Module 1 · Land' },
  { id: 'q2-b', label: '2)b)', question: 'Brief the causes and impact of deforestation on land resource.', module: 'Module 1 · Land' },
  { id: 'q3-a', label: '3)a)', question: 'Discuss briefly on global water resource.', module: 'Module 2 · Water' },
  { id: 'q3-b', label: '3)b)', question: 'Inter-basin water transfer in India', module: 'Module 2 · Water' },
  { id: 'q4-a', label: '4)a)', question: 'Discuss about water deficit and water surplus basins of India.', module: 'Module 2 · Water' },
];
const questionNavItems = [...coreQuestionNavItems, ...additionalDecJanAnswers.map((answer) => {
  const [, questionNumber, subQuestion] = answer.id.match(/^(\d+)([a-z])$/);
  return {
    id: 'q' + questionNumber + '-' + subQuestion,
    label: questionNumber + ')' + subQuestion + ')',
    question: answer.question,
    module: 'Module ' + answer.module + ' · ' + moduleNames[answer.module],
  };
})];

const sections = [
  {
    title: 'Ecological importance of land',
    marks: '5 marks',
    points: [
      ['Habitat for biodiversity', 'Land provides natural habitats for plants, animals and microorganisms. Forests, grasslands and other terrestrial ecosystems support different forms of life.'],
      ['Nutrient cycling', 'Land and its soil support the decomposition of dead plants and animals. This releases nutrients back into the soil, which are reused by plants for their growth.'],
      ['Water regulation', 'Land helps rainwater infiltrate into the ground and recharge groundwater. Healthy land and vegetation also reduce surface runoff and help control floods.'],
      ['Carbon sequestration', 'Forests and vegetation on land absorb carbon dioxide and store carbon. This helps reduce greenhouse gases and regulate climate.'],
      ['Erosion control', 'Plant roots hold soil particles together and reduce soil erosion caused by wind and water. This helps maintain land stability and soil fertility.'],
    ],
  },
  {
    title: 'Economic importance of land',
    marks: '5 marks',
    points: [
      ['Agricultural productivity', 'Fertile land is essential for growing crops and supporting livestock. It provides the basic resource for agricultural production.'],
      ['Food security', 'Productive agricultural land helps provide sufficient food for the population and supports a stable food supply.'],
      ['Livelihoods and rural economies', 'Agriculture, forestry, grazing and other land-based activities provide employment and income to rural communities.'],
      ['Ecosystem services and carbon markets', 'Land provides services such as pollination, clean water, soil fertility and carbon storage. Carbon stored in forests and vegetation can also support carbon-market activities.'],
      ['Land value and real estate', 'Land is an important economic asset. It is used for houses, commercial buildings, industries, roads and other infrastructure, and contributes to real-estate development.'],
    ],
  },
];

function AnswerSection({ section, number }) {
  return <section className="card p-5 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl font-bold">{number}. {section.title}</h2>
      <span className="chip">{section.marks}</span>
    </div>
    <ol className="mt-4 space-y-4">
      {section.points.map(([title, detail], index) => <li key={title} className="flex gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand/10 text-sm font-bold text-brand">{index + 1}</span>
        <div className="min-w-0"><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-7 text-mute">{detail}</p></div>
      </li>)}
    </ol>
  </section>;
}

export default function DecJan2026() {
  const [fontScale, setFontScale] = useState(1);
  const [presentationModes, setPresentationModes] = useState({});
  const presentationFor = (id) => presentationModes[id] || 'original';
  const setPresentationFor = (id, mode) => setPresentationModes((current) => ({ ...current, [id]: mode }));
  const [activeModule, setActiveModule] = useState(1);
  const questionNavigatorGroups = useMemo(() => Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    return {
      id: 'question-' + number,
      label: 'Q' + number,
      items: questionNavItems.filter((item) => item.label.startsWith(number + ')')),
    };
  }).filter((group) => group.items.length), []);
  const handleModuleChange = (module) => {
    setActiveModule(Number(module));
    const firstQuestion = questionNavItems.find((item) => Number(item.module.match(/^Module (\d+)/)?.[1]) === Number(module));
    if (firstQuestion) {
      requestAnimationFrame(() => document.getElementById(firstQuestion.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
      const hash = '#' + firstQuestion.id;
      if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
    }
  };
  const handleNavigatorActiveChange = useCallback((item) => {
    const module = Number(item.module.match(/^Module (\d+)/)?.[1]);
    if (module) setActiveModule(module);
  }, []);
  return <main id={`cnr-module-panel-${activeModule}`} className="study-page decjan-module-page mx-auto max-w-5xl px-4 py-7 sm:px-8 sm:py-10" data-active-module={activeModule} aria-labelledby={`cnr-module-tab-${activeModule}`} data-answer-presentation="original" style={{ '--study-font-scale': fontScale }}>
    <a href="#/mqps" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"><ArrowLeft size={16}/> Question papers</a>
    <div className="flex flex-wrap items-center gap-2">
      <span className="chip"><CalendarDays size={14}/> December 2025 / January 2026</span>
      <span className="chip">BCV755B</span>
      <span className="chip">Module {activeModule} · {({1: "Land", 2: "Water", 3: "Air", 4: "Biodiversity", 5: "Global Warming and EIA"})[activeModule]}</span>
    </div>
    <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">VTU Question Paper with Answers</h1>
    <a href="#/premium-dec-jan-2026-solved" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.12)] transition hover:border-fuchsia-400/60 hover:text-fuchsia-200">
      <span aria-hidden="true">✦</span> Open Premium Dec/Jan 2026 Solved <span aria-hidden="true">→</span>
    </a>
    <a href="#/premium-dec-jan-2026-q1b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(192,132,252,.12)] transition hover:border-cyan-400/60 hover:text-cyan-200">
      <span aria-hidden="true">✦</span> Open Premium Q1(b) · Conservation of Landforms <span aria-hidden="true">→</span>
    </a>
    <a href="#/premium-dec-jan-2026-q2a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-emerald-200 shadow-[0_0_22px_rgba(52,211,153,.12)] transition hover:border-cyan-400/60 hover:text-cyan-200">
      <span aria-hidden="true">✦</span> Open Premium Q2(a) · Soil Health <span aria-hidden="true">→</span>
    </a>
    <a href="#/premium-dec-jan-2026-q4a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(167,139,250,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q4(a) · Water Deficit &amp; Surplus Basins <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q4b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-sky-200 shadow-[0_0_22px_rgba(56,189,248,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q4(b) · Seawater Ingress <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q5b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-rose-200 shadow-[0_0_22px_rgba(251,113,133,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q5(b) · Human Health Effects <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q6a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.14)] transition hover:border-violet-300/70 hover:text-violet-100"><span aria-hidden="true">✦</span> Open Premium Q6(a) · Ozone Depletion <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q6b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(167,139,250,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q6(b) · National Ambient Air Quality Standards <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q7a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-emerald-200 shadow-[0_0_22px_rgba(52,211,153,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q7(a) · Biodiversity: Definition &amp; Importance <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q7b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.14)] transition hover:border-violet-300/70 hover:text-violet-100"><span aria-hidden="true">✦</span> Open Premium Q7(b) · Habitat Loss &amp; Biodiversity Conservation <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q8a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.14)] transition hover:border-violet-300/70 hover:text-violet-100"><span aria-hidden="true">✦</span> Open Premium Q8(a) · Natural &amp; Anthropogenic Climate Agents <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q8b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(167,139,250,.14)] transition hover:border-pink-300/70 hover:text-pink-100"><span aria-hidden="true">✦</span> Open Premium Q8(b) · Gene Banks, Pollen Culture, Social Forestry &amp; Zoological Gardens <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q10a" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-violet-200 shadow-[0_0_22px_rgba(167,139,250,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q10(a) · Importance of EIA in Thermal Power Projects <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q10b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-emerald-200 shadow-[0_0_22px_rgba(52,211,153,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100"><span aria-hidden="true">✦</span> Open Premium Q10(b) · Global Efforts in Biodiversity Conservation <span aria-hidden="true">→</span></a>
    <a href="#/premium-dec-jan-2026-q3b" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-sky-200 shadow-[0_0_22px_rgba(56,189,248,.14)] transition hover:border-cyan-300/70 hover:text-cyan-100">
      <span aria-hidden="true">✦</span> Open Premium Q3(b) · Inter-Basin Water Transfer <span aria-hidden="true">→</span>
    </a>
    <p className="mt-3 max-w-3xl leading-7 text-mute">Conservation of Natural Resources — exam-oriented answers with module mapping and source references. Answers are being added question by question.</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      <div className="card p-4"><GraduationCap className="text-brand" size={20}/><p className="mt-2 text-xs text-mute">Course</p><strong>BCV755B</strong></div>
      <div className="card p-4"><FileText className="text-brand" size={20}/><p className="mt-2 text-xs text-mute">Answer format</p><strong>10-mark answers</strong></div>
      <div className="card p-4"><CheckCircle2 className="text-brand" size={20}/><p className="mt-2 text-xs text-mute">Progress</p><strong>Questions 1–10 added</strong></div>
    </div>
    <section className="study-reading-tools mt-6 card p-4 sm:p-5" aria-label="Reading appearance controls"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-2"><Type size={19} className="text-brand"/><div><h2 className="font-bold">Comfortable reading</h2><p className="text-xs text-mute">Adjust text size across the whole answer page.</p></div></div><div className="flex items-center gap-2" role="group" aria-label="Adjust reading text size"><button type="button" className="study-size-button" onClick={() => setFontScale(v => Math.max(0.9, Number((v - 0.1).toFixed(1))))} aria-label="Decrease text size" disabled={fontScale <= 0.9}><Minus size={16}/><span>A−</span></button><span className="study-size-value" aria-live="polite">{Math.round(fontScale * 100)}%</span><button type="button" className="study-size-button" onClick={() => setFontScale(v => Math.min(1.4, Number((v + 0.1).toFixed(1))))} aria-label="Increase text size" disabled={fontScale >= 1.4}><Plus size={16}/><span>A+</span></button><button type="button" className="study-size-button study-reset-button" onClick={() => setFontScale(1)} aria-label="Reset text size"><RotateCcw size={15}/><span>Reset</span></button></div></div></section>
    <ModuleTabs value={activeModule} onChange={handleModuleChange} className="mt-6" />
    <HorizontalQuestionNavigator groups={questionNavigatorGroups} onActiveChange={handleNavigatorActiveChange} observationKey={activeModule} />
    <section id="q1-a" data-question-anchor data-module="1" data-answer-presentation={presentationFor('q1-a')} className="mt-8 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">1)a)</span>
        <div><p className="eyebrow">10 MARKS · MODULE 1: LAND</p><h2 className="mt-1 text-xl font-bold leading-snug">Discuss the ecological and economic importance of land as a natural resource.</h2></div>
      </div>
      <AnswerPresentationSwitch value={presentationFor('q1-a')} onChange={(mode) => setPresentationFor('q1-a', mode)} className="mb-4" />
      {presentationFor('q1-a') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q1-a')?.question} sourceElementId="q1-a" />}
      <AnswerStudyTools answerId="dec-jan-2026-q1-a" title={questionNavItems.find(item => item.id === 'q1-a')?.question} topic="Module 1 · Land" contentElementId="q1-a" printElementId="q1-a" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Introduction', 'Ecological importance of land', 'Economic importance of land', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q1-a" />
      <div className="reading mt-5 space-y-5">
        <section className="card p-5 sm:p-6">
          <h2 className="text-xl font-bold">Introduction</h2>
          <p className="mt-2 text-sm leading-7 text-mute">Land is a basic and valuable natural resource. It provides space and support for natural ecosystems as well as human activities. It is essential for maintaining ecological balance, agriculture, industries and human development. Its importance can be explained under two headings.</p>
        </section>
        {sections.map((section, index) => <AnswerSection key={section.title} section={section} number={index === 0 ? 'A' : 'B'}/>)}
        <section className="card p-5 sm:p-6">
          <h2 className="text-xl font-bold">Conclusion</h2>
          <p className="mt-2 text-sm leading-7 text-mute">Land is important for both ecological stability and economic development. It supports biodiversity, nutrient cycling, water regulation and climate balance, while also providing food, employment, raw materials and space for infrastructure. Therefore, land must be used wisely and conserved for present and future generations.</p>
        </section>
      </div>
    </section>

    <section id="q1-b" data-question-anchor data-module="1" data-answer-presentation={presentationFor('q1-b')} className="mt-10 border-t border-line pt-8 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">1)b)</span><div><p className="eyebrow">10 MARKS · MODULE 1: LAND</p><h2 className="mt-1 text-xl font-bold leading-snug">What are the objectives of conservation of landforms? Explain the strategies to conserve landforms.</h2></div></div>
      <AnswerPresentationSwitch value={presentationFor('q1-b')} onChange={(mode) => setPresentationFor('q1-b', mode)} className="mb-4" />
      {presentationFor('q1-b') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q1-b')?.question} sourceElementId="q1-b" />}
      <AnswerStudyTools answerId="dec-jan-2026-q1-b" title={questionNavItems.find(item => item.id === 'q1-b')?.question} topic="Module 1 · Land" contentElementId="q1-b" printElementId="q1-b" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Introduction and definition of landforms', 'Objectives of conservation', 'Strategies to conserve landforms', 'Revision diagram', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q1-b" />
      <div className="reading mt-5 space-y-5">
        <section className="card p-5 sm:p-6"><h2 className="text-xl font-bold">Introduction</h2><p className="mt-2 text-sm leading-7 text-mute">Landforms are the natural physical features of the Earth's surface, such as mountains, valleys, plains and coastal dunes. Conservation of landforms means protecting and managing these features to maintain geological stability, prevent erosion and reduce the risk of natural disasters.</p></section>
        <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">A. Objectives of conservation of landforms</h2><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">{[
['Conservation of biodiversity','Protect mountains, forests, hills, valleys and wetlands that provide habitats for plants, animals and microorganisms. This maintains species diversity and ecological balance.'],
['Sustainable land use','Use land according to its capability through proper planning and controlled development. This prevents over-exploitation, erosion and degradation while maintaining productivity.'],
['Protection of ecosystem services','Conserve soil formation, nutrient cycling, water regulation, groundwater recharge, erosion control and habitat support that benefit people and ecosystems.'],
['Mitigation of climate change','Protect forests, vegetation and healthy soils that absorb and store carbon. Preventing land degradation helps reduce greenhouse-gas emissions and supports climate regulation.'],
['Cultural and historical preservation','Protect landscapes, caves, hills, sacred places and heritage sites with historical, archaeological, religious and cultural importance.']
].map(([t,d],i)=><li key={t}><h3 className="font-semibold">{i+1}. {t}</h3><p className="mt-1 text-sm leading-7 text-mute">{d}</p></li>)}</ol></section>
        <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">B. Strategies to conserve landforms</h2><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">
<li><h3 className="font-semibold">1. Sustainable land management</h3><p className="mt-1 text-sm leading-7 text-mute">Plan land use according to land capability and apply soil and water conservation methods such as contour farming, terracing and controlled grazing. These measures maintain productivity and prevent degradation.</p></li>
<li><h3 className="font-semibold">2. Habitat restoration</h3><p className="mt-1 text-sm leading-7 text-mute">Restore degraded forests, grasslands, wetlands, riverbanks and slopes through afforestation, reforestation and native-species planting. This improves biodiversity and stabilises soil.</p></li>
<li><h3 className="font-semibold">3. Community engagement</h3><p className="mt-1 text-sm leading-7 text-mute">Involve local and indigenous communities in conservation planning, awareness, monitoring and responsible resource use. Participation builds local ownership and long-term protection.</p></li>
<li><h3 className="font-semibold">4. Policy and legal framework</h3><p className="mt-1 text-sm leading-7 text-mute">Enforce environmental laws, land-use regulations and impact-assessment procedures to control illegal mining, encroachment, destructive construction and unplanned conversion.</p></li>
<li><h3 className="font-semibold">5. Making protected areas and international cooperation</h3><p className="mt-1 text-sm leading-7 text-mute">Declare important landscapes as national parks, sanctuaries or conservation reserves. Cooperation between countries and organisations supports research and protection of shared ecosystems and natural heritage.</p></li>
</ol></section>
        <section className="card p-5 sm:p-6"><h2 className="text-xl font-bold">Quick revision diagram – landform conservation strategies</h2><div className="mt-4 rounded-xl border border-line p-3 text-center"><div className="mx-auto max-w-xs rounded-lg bg-brand/10 p-3 font-bold text-brand">CONSERVATION OF LANDFORMS</div><div className="mx-auto h-5 w-px bg-[var(--border-color)]"/><div className="grid gap-2 sm:grid-cols-3">{[['Sustainable land management','Planned land use · Soil conservation'],['Habitat restoration','Native planting · Reforestation'],['Community and legal action','Participation · Laws · Protected areas · Cooperation']].map(([head,detail])=><div key={head} className="rounded-lg border border-line bg-sunk/50 p-3"><div className="font-semibold text-sm">{head}</div><p className="mt-2 text-xs leading-5 text-mute">{detail}</p></div>)}</div></div><p className="mt-3 text-xs text-mute">Original revision flowchart based on the three strategy headings in the notes; not a numbered figure reproduced from the PDF.</p></section>
        <section className="card p-5 sm:p-6"><h2 className="text-xl font-bold">Conclusion</h2><p className="mt-2 text-sm leading-7 text-mute">Conservation of landforms protects biodiversity, promotes sustainable land use, safeguards ecosystem services, mitigates climate change and preserves cultural heritage. Sustainable management, habitat restoration, community engagement, effective laws, protected areas and international cooperation help conserve these landscapes for future generations.</p></section>
      </div>
      <section className="mt-5 card p-5 sm:p-6"><h2 className="text-lg font-bold">Q1(b) – Source references</h2><ul className="mt-3 space-y-2 text-sm leading-6 text-mute"><li><strong className="text-[var(--text-primary)]">BCV755B Full Notes.pdf — PDF viewer page 3 of 57:</strong> Exact heading “Conservation of Landforms”; examples of landforms, stated purpose (geological stability and prevention of natural disasters), and all three strategies.</li><li><strong className="text-[var(--text-primary)]">Page 3 — soil erosion control:</strong> Terracing, contour ploughing, afforestation and reforestation.</li><li><strong className="text-[var(--text-primary)]">Page 3 — river/coastal protection and watershed management:</strong> Riprap, bioengineering, hardy grasses on coastal dunes, integrated river-basin planning and reducing sediment flow.</li></ul><div className="mt-4 rounded-xl border border-line bg-sunk/50 p-4 text-sm leading-6 text-mute"><strong className="text-[var(--text-primary)]">Figure/diagram guidance:</strong> The source PDF page does not contain a numbered figure for this topic. No source figure number or figure name is available. The revision flowchart is an optional student-drawn summary, not a source figure.</div><p className="mt-3 text-xs leading-5 text-mute">The five objectives and five strategy headings above follow the supplied Q1(b) scheme of evaluation. The full-notes PDF provides supporting conservation context on page 3/57; the scheme image supplies the exact assessment headings and 5 + 5 mark split.</p></section>
    </section>


    <section id="q2-a" data-question-anchor data-module="1" data-answer-presentation={presentationFor('q2-a')} className="mt-10 border-t border-line pt-8 space-y-5 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">2)a)</span><div><p className="eyebrow">10 MARKS · MODULE 1: LAND</p><h2 className="mt-1 text-xl font-bold">Explain the indicators of soil health and discuss the strategies to improve soil health.</h2></div></div>
      <AnswerPresentationSwitch value={presentationFor('q2-a')} onChange={(mode) => setPresentationFor('q2-a', mode)} className="mb-4" />
      {presentationFor('q2-a') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q2-a')?.question} sourceElementId="q2-a" />}
      <AnswerStudyTools answerId="dec-jan-2026-q2-a" title={questionNavItems.find(item => item.id === 'q2-a')?.question} topic="Module 1 · Land" contentElementId="q2-a" printElementId="q2-a" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Introduction to soil health', 'Physical indicators', 'Chemical indicators', 'Biological indicators', 'Soil-health improvement strategies', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q2-a" />
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Introduction</h3><p className="mt-2 text-sm leading-7 text-mute">Soil health or soil quality is the continued capacity of soil to function as a living ecosystem that sustains plants, animals and humans. It depends on physical, chemical and biological characteristics, not merely chemical composition.</p></section>
      <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-bold">A. Indicators of soil health</h3><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">
<li><h4 className="font-semibold">1. Soil organic matter</h4><p className="mt-1 text-sm leading-7 text-mute">It consists of decomposed plant and animal residues. It improves soil fertility, structure, moisture retention and nutrient availability, and provides food for beneficial soil organisms.</p></li>
<li><h4 className="font-semibold">2. Soil pH</h4><p className="mt-1 text-sm leading-7 text-mute">Soil pH indicates acidity or alkalinity. It affects nutrient availability and microbial activity. Very acidic or alkaline conditions can restrict nutrient uptake and plant growth.</p></li>
<li><h4 className="font-semibold">3. Nutrient levels</h4><p className="mt-1 text-sm leading-7 text-mute">The amount and balance of essential nutrients, especially nitrogen, phosphorus and potassium (NPK), indicate soil fertility. Deficiency or excess affects crop growth and yield.</p></li>
<li><h4 className="font-semibold">4. Soil structure</h4><p className="mt-1 text-sm leading-7 text-mute">Soil structure refers to the arrangement of soil particles into aggregates. Good structure provides pore spaces for air and water, supports root penetration and reduces compaction and erosion.</p></li>
<li><h4 className="font-semibold">5. Biological activity</h4><p className="mt-1 text-sm leading-7 text-mute">Bacteria, fungi, earthworms and other soil organisms decompose organic matter, recycle nutrients, improve aeration and help maintain soil structure.</p></li>
</ol></section>
      <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-bold">B. Strategies to improve soil health</h3><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">
<li><h4 className="font-semibold">1. Conservation tillage</h4><p className="mt-1 text-sm leading-7 text-mute">Reduce unnecessary ploughing and retain crop residues on the soil surface. This protects soil structure, conserves moisture, reduces erosion and supports soil organisms.</p></li>
<li><h4 className="font-semibold">2. Cover cropping</h4><p className="mt-1 text-sm leading-7 text-mute">Grow cover crops between main cropping seasons to protect bare soil. Their roots reduce runoff and erosion, while residues add organic matter and improve soil structure.</p></li>
<li><h4 className="font-semibold">3. Organic amendments</h4><p className="mt-1 text-sm leading-7 text-mute">Add farmyard manure, compost, green manure and crop residues to improve organic matter, nutrient supply, water-holding capacity, soil structure and microbial activity.</p></li>
<li><h4 className="font-semibold">4. Agroforestry</h4><p className="mt-1 text-sm leading-7 text-mute">Integrate trees and shrubs with crops or livestock. Tree roots bind soil, leaf litter adds organic matter, and the system supports biodiversity, nutrient cycling and long-term soil productivity.</p></li>
</ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Quick revision diagram – soil health indicators</h3><div className="mt-3 rounded-xl border border-line p-3 text-center"><div className="rounded-lg bg-brand/10 p-3 font-bold text-brand">SOIL HEALTH INDICATORS</div><div className="mx-auto h-5 w-px bg-[var(--border-color)]"/><div className="grid grid-cols-2 gap-2">{[['Soil properties','Organic matter · pH · Nutrient levels'],['Soil condition','Structure · Biological activity']].map(([h,d])=><div key={h} className="rounded-lg border border-line p-2"><b className="text-sm">{h}</b><p className="mt-1 text-xs text-mute">{d}</p></div>)}</div></div><p className="mt-2 text-xs text-mute">Original revision diagram; not a numbered figure reproduced from the PDF.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Conclusion</h3><p className="mt-2 text-sm leading-7 text-mute">Soil organic matter, pH, nutrient levels, structure and biological activity indicate soil health. Conservation tillage, cover cropping, organic amendments and agroforestry improve soil fertility, protect soil structure and maintain sustainable productivity.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="font-bold">Q2(a) – Source references</h3><p className="mt-2 text-sm leading-7 text-mute"><b>BCV755B Full Notes.pdf, PDF page 10/57:</b> Soil-health definition and physical, chemical and biological indicators. <b>Pages 10–11/57:</b> Ecological and economic importance of soil. <b>Pages 11–12/57:</b> Soil degradation and need for soil conservation. <b>Page 13/57:</b> Agroforestry and integrated watershed management. The five indicators and four improvement strategies above follow the supplied Q2(a) scheme of evaluation, with explanations supported by the soil-health and sustainable land-management material in the full-notes PDF.</p></section>
    </section>
    <section id="q2-b" data-question-anchor data-module="1" data-answer-presentation={presentationFor('q2-b')} className="mt-10 border-t border-line pt-8 space-y-5 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">2)b)</span><div><p className="eyebrow">10 MARKS · MODULE 1: LAND</p><h2 className="mt-1 text-xl font-bold">Brief the causes and impact of deforestation on land resource.</h2></div></div>
      <AnswerPresentationSwitch value={presentationFor('q2-b')} onChange={(mode) => setPresentationFor('q2-b', mode)} className="mb-4" />
      {presentationFor('q2-b') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q2-b')?.question} sourceElementId="q2-b" />}
      <AnswerStudyTools answerId="dec-jan-2026-q2-b" title={questionNavItems.find(item => item.id === 'q2-b')?.question} topic="Module 1 · Land" contentElementId="q2-b" printElementId="q2-b" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Introduction to deforestation', 'Major causes', 'Environmental impacts', 'Socio-economic impacts', 'Conservation and restoration measures', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q2-b" />
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Introduction</h3><p className="mt-2 text-sm leading-7 text-mute">Deforestation is the permanent removal or destruction of forest vegetation to make land available for non-forest uses such as agriculture, infrastructure, mining and urban settlements. It reduces the ability of land to support ecosystems and maintain soil, water and climate stability.</p></section>
      <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-bold">A. Causes of deforestation</h3><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">
<li><h4 className="font-semibold">1. Agricultural expansion</h4><p className="mt-1 text-sm leading-7 text-mute">Forests are cleared to create crop fields, plantations and grazing land to meet increasing food and commercial-crop demand. Shifting cultivation and expansion of livestock farming also contribute.</p></li>
<li><h4 className="font-semibold">2. Logging</h4><p className="mt-1 text-sm leading-7 text-mute">Trees are cut for timber, furniture, paper, construction and other wood products. Unsustainable and illegal logging reduces forest cover and damages surrounding vegetation.</p></li>
<li><h4 className="font-semibold">3. Infrastructure development</h4><p className="mt-1 text-sm leading-7 text-mute">Roads, railways, dams, industries, power projects and urban settlements require land. These developments may directly clear forests and open remote areas to further exploitation.</p></li>
<li><h4 className="font-semibold">4. Mining and extractive industries</h4><p className="mt-1 text-sm leading-7 text-mute">Mining for coal, minerals and metals requires clearing vegetation for excavation, access roads, storage and processing facilities. It can fragment forests and degrade nearby land.</p></li>
<li><h4 className="font-semibold">5. Firewood collection</h4><p className="mt-1 text-sm leading-7 text-mute">Trees and branches are collected for cooking, heating and charcoal production. Excessive collection reduces forest density and prevents natural regeneration.</p></li>
<li><h4 className="font-semibold">6. Natural causes</h4><p className="mt-1 text-sm leading-7 text-mute">Natural forest fires, prolonged droughts, storms, pests and diseases can destroy trees and reduce forest cover. Some disturbances may be intensified by human activities.</p></li>
</ol></section>
      <section className="card p-5 sm:p-6"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg font-bold">B. Impacts of deforestation on land resources</h3><span className="study-marks">5 MARKS</span></div><ol className="study-points mt-4 space-y-4">
<li><h4 className="font-semibold">1. Loss of biodiversity</h4><p className="mt-1 text-sm leading-7 text-mute">Removal of forest cover destroys habitats and food sources for plants, animals and microorganisms. Habitat fragmentation reduces species populations and may lead to extinction.</p></li>
<li><h4 className="font-semibold">2. Climate change</h4><p className="mt-1 text-sm leading-7 text-mute">Trees absorb and store carbon dioxide. Deforestation reduces carbon absorption and releases stored carbon through burning and decomposition, increasing greenhouse gases and global warming.</p></li>
<li><h4 className="font-semibold">3. Soil erosion and degradation</h4><p className="mt-1 text-sm leading-7 text-mute">Without tree roots and vegetation cover, rain and wind remove fertile topsoil. This reduces soil fertility and productivity and may cause gullying, landslides and desertification.</p></li>
<li><h4 className="font-semibold">4. Disruption of the water cycle</h4><p className="mt-1 text-sm leading-7 text-mute">Forest removal reduces evapotranspiration and infiltration, increases surface runoff and can reduce groundwater recharge. It may alter local rainfall patterns and increase flood and drought risks.</p></li>
<li><h4 className="font-semibold">5. Loss of livelihoods</h4><p className="mt-1 text-sm leading-7 text-mute">Forest-dependent communities may lose access to fuelwood, fodder, food, medicinal plants and other forest products. This affects income, employment and local economic security.</p></li>
<li><h4 className="font-semibold">6. Erosion of cultural heritage</h4><p className="mt-1 text-sm leading-7 text-mute">Deforestation can damage sacred groves, heritage landscapes and places connected with traditional customs and knowledge. It weakens cultural identity and the relationship between communities and their environment.</p></li>
</ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Case study – Amazon Rainforest</h3><p className="mt-2 text-sm leading-7 text-mute">The notes identify cattle ranching, soybean farming, logging and mining as major drivers of Amazon deforestation. Forest clearance releases stored carbon, changes rainfall patterns, threatens biodiversity and disrupts the lives of indigenous communities. This illustrates how deforestation affects land, climate, ecosystems and people together.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Quick revision diagram – causes and impacts</h3><div className="mt-3 rounded-xl border border-line p-3 text-center"><div className="rounded-lg bg-rose-500/10 p-3 font-bold">CAUSES OF DEFORESTATION</div><p className="my-2 text-xs text-mute">Agriculture · Logging · Infrastructure · Mining · Firewood · Natural causes</p><div className="text-xl text-mute">↓</div><div className="rounded-lg bg-amber-500/10 p-3 font-bold">DEFORESTATION</div><div className="text-xl text-mute">↓</div><div className="rounded-lg bg-brand/10 p-3 font-bold">IMPACTS ON LAND RESOURCES</div><div className="mt-2 grid grid-cols-2 gap-2 text-xs">{['Biodiversity loss','Climate change','Soil erosion and degradation','Water-cycle disruption','Livelihood loss','Cultural heritage erosion'].map(v=><div key={v} className="rounded-lg border border-line p-2">{v}</div>)}</div></div><p className="mt-2 text-xs text-mute">Original revision diagram; not a numbered figure reproduced from the PDF.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">Conclusion</h3><p className="mt-2 text-sm leading-7 text-mute">Agricultural expansion, logging, infrastructure development, mining, firewood collection and natural disturbances cause deforestation. Its impacts include biodiversity loss, climate change, soil erosion and degradation, disruption of the water cycle, loss of livelihoods and erosion of cultural heritage. Forest conservation and restoration are essential to protect land resources.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="font-bold">Q2(b) – Source references</h3><p className="mt-2 text-sm leading-7 text-mute"><b>BCV755B Full Notes.pdf, pages 4–5/57:</b> Definition and direct/indirect causes of deforestation, climate impacts, biodiversity loss and soil erosion. <b>Page 6/57:</b> Water-cycle disruption and Amazon case study. <b>Page 7/57:</b> Further Amazon impacts and land-use change. <b>Pages 8–9/57:</b> Environmental, economic and social impacts of land-use changes. The causes and impacts above follow the supplied Q2(b) scheme of evaluation. The PDF supports the explanations across the cited pages; no numbered source figure is claimed.</p></section>
    </section>

    <section className="mt-8 card p-5 sm:p-6">
      <div className="flex items-center gap-2"><BookOpen size={19} className="text-brand"/><h2 className="text-lg font-bold">Source references and evaluation guidance</h2></div>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-mute">
        <li><strong className="text-[var(--text-primary)]">BCV755B Full Notes.pdf — PDF page 2:</strong> Land as a Resource; ecological value, habitats, climate and water-cycle regulation; economic value, agriculture, raw materials and infrastructure.</li>
        <li><strong className="text-[var(--text-primary)]">BCV755B Full Notes.pdf — PDF page 3:</strong> Conservation of landforms; vegetation, afforestation and soil-erosion control.</li>
        <li><strong className="text-[var(--text-primary)]">BCV755B Full Notes.pdf — PDF page 9:</strong> Ecosystem services including pollination, clean water, carbon sequestration and soil fertility.</li>
        <li><strong className="text-[var(--text-primary)]">Evaluation scheme supplied with Q1:</strong> 5 marks for ecological importance and 5 marks for economic importance, with short explanations under each point.</li>
      </ul>
      <div className="mt-4 rounded-xl border border-line bg-sunk/50 p-4 text-sm leading-6 text-mute"><strong className="text-[var(--text-primary)]">Diagram:</strong> No specific diagram or numbered figure is required for this question in the supplied notes or marking-scheme image. A simple two-branch flowchart (Ecological / Economic) may be drawn as an optional presentation aid. No source figure number is claimed.</div>
      <p className="mt-3 text-xs leading-5 text-mute">Page references above are PDF viewer page numbers. The uploaded full-notes PDF does not provide a numbered figure for this answer. Carbon markets are retained from the supplied evaluation points; this topic is not separately detailed in the uploaded notes.</p>
    </section>

      <a href="#/premium-dec-jan-2026-q2b" className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-rose-200 shadow-[0_0_22px_rgba(251,113,133,.12)] transition hover:border-orange-400/60 hover:text-orange-200"><span aria-hidden="true">✦</span> Open Premium Q2(b) · Deforestation <span aria-hidden="true">→</span></a>

    <section id="q3-a" data-question-anchor data-module="2" data-answer-presentation={presentationFor('q3-a')} className="mt-10 border-t border-line pt-8 space-y-5 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">3)a)</span><div><p className="eyebrow">10 MARKS · MODULE 2: WATER</p><h2 className="mt-1 text-xl font-bold">Discuss briefly on global water resource.</h2></div></div>
      <AnswerPresentationSwitch value={presentationFor('q3-a')} onChange={(mode) => setPresentationFor('q3-a', mode)} className="mb-4" />
      {presentationFor('q3-a') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q3-a')?.question} sourceElementId="q3-a" />}
      <AnswerStudyTools answerId="dec-jan-2026-q3-a" title={questionNavItems.find(item => item.id === 'q3-a')?.question} topic="Module 2 · Water" contentElementId="q3-a" printElementId="q3-a" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Introduction to global water resources', 'Global water distribution', 'Freshwater availability', 'Water-resource challenges', 'Conservation measures', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q3-a" />
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">1. Introduction</h3><p className="mt-2 text-sm leading-7 text-mute">Water is an essential natural resource required for life, agriculture, industry and the functioning of ecosystems. Although Earth contains an enormous quantity of water, only a very small proportion is readily available freshwater. Its distribution is uneven across regions and seasons, making conservation and sustainable management essential.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">2. Distribution of global water resources</h3><p className="mt-2 text-sm leading-7 text-mute">The global water resource is broadly classified into saline water and freshwater.</p><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl border border-line p-4"><p className="text-2xl font-bold text-brand">97.5%</p><b className="text-sm">Saline water</b><p className="mt-1 text-xs text-mute">Mainly oceans and seas; not directly suitable for ordinary drinking or irrigation without desalination.</p></div><div className="rounded-xl border border-line p-4"><p className="text-2xl font-bold text-brand">2.5%</p><b className="text-sm">Freshwater</b><p className="mt-1 text-xs text-mute">Found in glaciers, ice caps, groundwater and surface-water bodies.</p></div></div><h4 className="mt-5 font-semibold">Distribution within freshwater</h4><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-7 text-mute"><li><b>Glaciers and ice caps – 68.7%:</b> Most freshwater is stored in frozen form, mainly in polar regions and mountain glaciers, and is not readily accessible for everyday use.</li><li><b>Groundwater – 30.1%:</b> Stored below the Earth's surface in soil pores and rock formations. It is an important source for drinking, agriculture and industry.</li><li><b>Surface freshwater – 1.2%:</b> Present in rivers, lakes and swamps. It is the most accessible fraction for many human uses, but it forms only a very small part of total freshwater.</li></ul><p className="mt-3 rounded-lg bg-sunk/50 p-3 text-sm leading-6 text-mute">The figures above are the percentages stated in the supplied BCV755B notes. They describe the distribution of freshwater, not percentages of all Earth's water.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">3. Major sources of global water</h3><ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-7 text-mute"><li><b>Oceans and seas:</b> They contain the largest share of Earth's water. Their water is saline and supports marine ecosystems, climate regulation and the global water cycle.</li><li><b>Glaciers and ice caps:</b> They store a major portion of freshwater. Melting ice contributes to river flow, while rapid melting affects sea level and long-term water availability.</li><li><b>Groundwater:</b> Water stored in aquifers is replenished mainly by infiltration of rainfall and surface water. It is vital during dry seasons and in regions with limited rivers.</li><li><b>Rivers and lakes:</b> These surface-water sources supply water for drinking, irrigation, industries, transport and aquatic ecosystems.</li><li><b>Atmospheric water:</b> Water vapour and clouds transport moisture and return it to the Earth's surface through precipitation.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">4. Importance of global water resources</h3><ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-7 text-mute"><li><b>Drinking and domestic needs:</b> Water is required for drinking, cooking, washing, sanitation and public health.</li><li><b>Agriculture and food security:</b> Irrigation supports crop production and livestock. Reliable water availability is essential for food production.</li><li><b>Industrial development:</b> Industries use water for processing, cooling, cleaning and power generation.</li><li><b>Ecological balance:</b> Rivers, lakes, wetlands and oceans provide habitats for aquatic organisms and maintain biodiversity.</li><li><b>Climate regulation:</b> Oceans store and redistribute heat, while evaporation and precipitation regulate weather and climate.</li><li><b>Hydroelectric power:</b> Flowing and stored water can be used to generate renewable electricity.</li><li><b>Transport and economic activities:</b> Rivers, canals and seas support navigation, fisheries, tourism and livelihoods.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">5. Major challenges in global water resources</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-mute"><li><b>Limited accessible freshwater:</b> Only a small fraction of Earth's water is freshwater, and much of it is frozen or stored underground.</li><li><b>Unequal geographical distribution:</b> Some regions receive abundant rainfall while arid and semi-arid regions face scarcity.</li><li><b>Seasonal variation:</b> Rainfall and river flows vary seasonally, causing floods in some periods and shortages in others.</li><li><b>Water pollution:</b> Domestic sewage, industrial effluents, agricultural chemicals and waste reduce the quality of available water.</li><li><b>Over-extraction:</b> Excessive withdrawal of groundwater and surface water can deplete supplies and damage ecosystems.</li><li><b>Climate change and population growth:</b> Changing rainfall patterns, droughts, rising demand and urbanisation increase pressure on water resources.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">6. Conservation and sustainable management</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-mute"><li>Adopt rainwater harvesting and groundwater recharge.</li><li>Use water-efficient irrigation such as drip and sprinkler systems.</li><li>Treat and reuse domestic and industrial wastewater.</li><li>Prevent pollution of rivers, lakes, wetlands and groundwater.</li><li>Protect watersheds, forests and wetlands that regulate water flow.</li><li>Promote equitable distribution, efficient use and integrated water-resource planning.</li></ul></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">7. Diagram – distribution of global water resources</h3><div className="mt-3 rounded-xl border border-line p-3"><div className="flex h-9 overflow-hidden rounded-lg"><div className="flex items-center justify-center bg-sky-700 text-xs font-bold text-white" style={{width:'97.5%'}}>97.5% Saline</div><div className="flex items-center justify-center bg-cyan-400 text-[9px] font-bold text-slate-900" style={{width:'2.5%'}}/></div><div className="mt-3 text-sm font-semibold">Freshwater (2.5%) breakdown</div><div className="mt-2 flex h-8 overflow-hidden rounded-lg"><div className="flex items-center justify-center bg-blue-700 text-[10px] font-bold text-white" style={{width:'68.7%'}}>68.7%</div><div className="flex items-center justify-center bg-emerald-600 text-[10px] font-bold text-white" style={{width:'30.1%'}}>30.1%</div><div className="bg-amber-400" style={{width:'1.2%'}}/></div><div className="mt-2 grid grid-cols-1 gap-1 text-xs text-mute"><p>■ 68.7% – Glaciers and ice caps</p><p>■ 30.1% – Groundwater</p><p>■ 1.2% – Surface freshwater</p></div></div><p className="mt-2 text-xs text-mute">Original study diagram based on the percentages in BCV755B Full Notes.pdf, pages 14–15/57. The 1.2% surface-water segment is too small to label inside the bar.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">8. Conclusion</h3><p className="mt-2 text-sm leading-7 text-mute">Water is abundant on Earth, but accessible freshwater is extremely limited and unevenly distributed. It is essential for human survival, food production, industry, climate regulation and biodiversity. Conservation, pollution control, efficient use and integrated management are necessary to ensure water security for present and future generations.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="font-bold">Q3(a) – PDF references</h3><p className="mt-2 text-sm leading-7 text-mute"><b>BCV755B Full Notes.pdf, PDF page 14/57:</b> Module 2 introduction and global water resource overview. <b>Page 15/57:</b> freshwater distribution (68.7% glaciers and ice caps, 30.1% groundwater, 1.2% surface freshwater) and transition to Indian water resources. No numbered source figure is assigned to the distribution in the extracted notes; the chart above is an original study diagram.</p></section>
      <a href="#/premium-dec-jan-2026-q3a" className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-950 px-4 py-3 text-sm font-bold text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,.12)] transition hover:border-emerald-400/60 hover:text-emerald-200">
        <span aria-hidden="true">✦</span> Open Premium Q3(a) · Global Water Resources <span aria-hidden="true">→</span>
      </a>
    </section>
    <section id="q3-b" data-question-anchor data-module="2" data-answer-presentation={presentationFor('q3-b')} className="mt-10 border-t border-line pt-8 space-y-5 question-answer-anchor">
      <div className="flex items-start gap-3" data-answer-nav-ignore><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 font-bold text-brand">3)b)</span><div><p className="eyebrow">10 MARKS · MODULE 2: WATER</p><h2 className="mt-1 text-xl font-bold">Explain briefly inter-basin water transfer and its importance in India.</h2></div></div>
      <AnswerPresentationSwitch value={presentationFor('q3-b')} onChange={(mode) => setPresentationFor('q3-b', mode)} className="mb-4" />
      {presentationFor('q3-b') === 'diagrammatic' && <QuestionConceptMap question={questionNavItems.find((item) => item.id === 'q3-b')?.question} sourceElementId="q3-b" />}
      <AnswerStudyTools answerId="dec-jan-2026-q3-b" title={questionNavItems.find(item => item.id === 'q3-b')?.question} topic="Module 2 · Water" contentElementId="q3-b" printElementId="q3-b" marksLabel="Detailed study answer · original paper pattern retained" checklist={['Definition and need for inter-basin transfer', 'Surplus and deficit basins', 'Transfer mechanism', 'Indian example', 'Benefits and limitations', 'Revision diagram', 'Conclusion', 'Source reference']} />
      <UniversalAnswerNavigation contentId="q3-b" />
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">1. Introduction and definition</h3><p className="mt-2 text-sm leading-7 text-mute"><b>Inter-basin water transfer (IBWT)</b> is the planned diversion or movement of water from a river basin having water surplus to another river basin experiencing water deficit, through canals, reservoirs, tunnels, pipelines and associated hydraulic structures. It is intended to reduce spatial and seasonal imbalance in water availability and support planned, equitable use of water.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">2. Need for inter-basin water transfer in India</h3><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-mute"><li><b>Uneven rainfall:</b> India's rainfall is strongly influenced by the monsoon and varies greatly between regions and seasons.</li><li><b>Water-surplus and water-deficit basins:</b> Some basins have comparatively greater water availability, while others face recurring shortages.</li><li><b>Agricultural demand:</b> Irrigation is a major water-use sector, and deficit areas need reliable supplies to support crops.</li><li><b>Drinking-water needs:</b> Growing populations and towns require dependable water sources.</li><li><b>Flood and drought management:</b> Planned storage and transfer may help manage excess flows in some periods and shortages in other areas, subject to basin-level assessments.</li></ul></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">3. Water-surplus and water-deficit basins in India</h3><p className="mt-2 text-sm leading-7 text-mute">The supplied notes identify the following examples:</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-xl border border-line p-4"><h4 className="font-bold text-emerald-700">Water-surplus basins</h4><ul className="mt-2 list-disc pl-5 text-sm leading-7 text-mute"><li>Mahanadi</li><li>Godavari</li></ul></div><div className="rounded-xl border border-line p-4"><h4 className="font-bold text-amber-700">Water-deficit basins</h4><ul className="mt-2 list-disc pl-5 text-sm leading-7 text-mute"><li>Krishna</li><li>Pennar</li><li>Cauvery</li><li>Vaigai</li></ul></div></div><p className="mt-3 text-sm leading-7 text-mute">The notes cite indicative surplus estimates of about 22,058 Mm³ at the proposed Manibhadra dam site on the Mahanadi and 15,852 Mm³ at the proposed Polavaram dam site on the Godavari, attributed there to NWDA. These are proposal/site-specific figures, not total basin-wide annual availability.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">4. How inter-basin water transfer works</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-mute"><li>Assess water availability, ecological flow requirements and demand in the donor and recipient basins.</li><li>Identify a feasible surplus source and a water-deficit receiving basin.</li><li>Store or divert the required water using a dam, barrage or reservoir, where appropriate.</li><li>Convey water through a planned canal, tunnel, pipeline or lift system.</li><li>Distribute transferred water for irrigation, drinking water and other approved uses.</li><li>Monitor water quantity, quality, environmental effects and equitable sharing among states and users.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">5. Importance and benefits in India</h3><ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-7 text-mute"><li><b>Improves regional water balance:</b> Transfers water towards deficit areas and can reduce the gap between regions with different water availability.</li><li><b>Supports irrigation and food security:</b> Additional dependable supplies can help irrigate agricultural land, support multiple cropping and reduce vulnerability to rainfall variability.</li><li><b>Drinking and domestic supply:</b> Properly planned links may supplement water supplies for villages, towns and cities in water-stressed areas.</li><li><b>Drought mitigation:</b> Water stored during periods of availability may be conveyed to deficit regions during dry periods, subject to operating rules and actual surplus.</li><li><b>Flood moderation:</b> Carefully designed storage and diversion may help manage some high flows, although transfer projects cannot eliminate floods.</li><li><b>Hydropower and other uses:</b> Reservoirs and conveyance infrastructure may provide opportunities for hydropower, fisheries and regional development where technically and environmentally suitable.</li><li><b>Regional development:</b> Reliable water can support rural livelihoods, industry and employment in receiving regions.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">6. Indian example – Godavari to Krishna link</h3><p className="mt-2 text-sm leading-7 text-mute">The supplied notes describe the proposed <b>Godavari (Inchampalli) – Krishna (Pulichintala) link</b>, intended to transfer water from the Godavari basin towards the Krishna basin. It illustrates the basic idea of connecting a basin identified as having surplus water with a basin facing water stress. The notes also describe the broader National Perspective Plan for interlinking rivers.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">7. Limitations and issues to be considered</h3><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-mute"><li><b>Environmental impacts:</b> Dams and canals may submerge forests, fragment habitats and alter river, delta and coastal ecology.</li><li><b>Displacement and rehabilitation:</b> Reservoirs and infrastructure can displace tribal and rural communities; fair resettlement and livelihood restoration are essential.</li><li><b>High capital and maintenance cost:</b> Large dams, canals, tunnels and pumping systems require substantial investment and long-term operation.</li><li><b>Inter-state disputes:</b> Donor and recipient states may disagree over water allocation, timing, costs and rights.</li><li><b>Ecological-flow requirements:</b> Donor rivers must retain sufficient flows to sustain aquatic ecosystems, fisheries, sediment transport and downstream users.</li><li><b>Uncertainty of surplus:</b> Climate variability and changing demand mean that a basin's apparent surplus must be assessed carefully and periodically.</li></ol></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">8. Diagram – inter-basin water transfer</h3><div className="mt-3 rounded-xl border border-line p-3"><div className="grid grid-cols-2 gap-3"><div className="rounded-lg bg-sky-500/10 p-3 text-center"><b className="text-sm">Surplus basin</b><p className="mt-1 text-xs text-mute">Mahanadi / Godavari</p></div><div className="rounded-lg bg-amber-500/10 p-3 text-center"><b className="text-sm">Deficit basin</b><p className="mt-1 text-xs text-mute">Krishna / Pennar / Cauvery / Vaigai</p></div></div><div className="my-3 flex items-center justify-center gap-2 text-xs font-semibold text-brand"><span className="h-px flex-1 bg-brand/40"/><span>Dam / reservoir → canal / link → transfer</span><span className="h-px flex-1 bg-brand/40"/></div><div className="rounded-lg border border-line p-3 text-center"><b className="text-sm">Planned distribution in receiving basin</b><p className="mt-1 text-xs text-mute">Irrigation · Drinking water · Other approved uses</p></div></div><p className="mt-2 text-xs text-mute">Original schematic for examination preparation. It is not a numbered figure copied from the PDF.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="text-lg font-bold">9. Conclusion</h3><p className="mt-2 text-sm leading-7 text-mute">Inter-basin water transfer is a water-management approach that moves water from relatively surplus basins to deficit basins. In India, it may support irrigation, drinking-water supply, drought mitigation and regional development. However, it must be based on reliable hydrological studies, ecological-flow protection, environmental assessment, fair rehabilitation, financial viability and agreement among concerned states.</p></section>
      <section className="card p-5 sm:p-6"><h3 className="font-bold">Q3(b) – PDF references</h3><p className="mt-2 text-sm leading-7 text-mute"><b>BCV755B Full Notes.pdf, pages 17–18/57:</b> Water-surplus and water-deficit basins, examples and NWDA estimates. <b>Page 19/57:</b> Proposed Godavari (Inchampalli)–Krishna (Pulichintala) link and National River Linking Project. <b>Page 20/57:</b> Environmental, displacement, financial and inter-state issues. No numbered source figure is assigned to the inter-basin transfer schematic in the extracted notes; the diagram above is an original study schematic.</p></section>
    </section>


    <section className="mt-12 border-t border-line pt-9 space-y-8" aria-label="Remaining Dec Jan 2026 question paper answers">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="eyebrow">DECEMBER 2025 / JANUARY 2026 · MODULES 2–5</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Complete question paper · Q4–Q10</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-mute">Detailed, exam-oriented study answers organised by syllabus module. Each answer includes an introduction, clearly numbered points, a revision schematic and a conclusion.</p></div>
        <span className="chip">14 additional answers</span>
      </div>
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-sm leading-6 text-mute">
        <strong className="text-[var(--text-primary)]">Verified evaluation-scheme alignment:</strong> The mark splits and required answer points shown under each question are transcribed from the supplied VTU BCV755B Scheme &amp; Solutions pages (viewer pages 4–8). Follow the stated split while writing the answer. The study schematics are original revision aids, not numbered figures copied from the prescribed PDFs. Source-PDF page and figure numbers are shown only where independently verified.
      </div>
      {additionalDecJanAnswers.map((answer) => (
        <article key={answer.id} id={`q${answer.id.match(/^(\d+)([a-z])$/)?.[1]}-${answer.id.match(/^(\d+)([a-z])$/)?.[2]}`} data-question-anchor data-module={answer.module} className="question-answer-anchor border-t border-line pt-7 space-y-5" data-answer-presentation={presentationFor(answer.id)}>
          <header className="flex items-start gap-3" data-answer-nav-ignore>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 font-extrabold text-brand">{answer.id.match(/^(\d+)([a-z])$/)?.[1] + ')' + answer.id.match(/^(\d+)([a-z])$/)?.[2] + ')'}</span>
            <div className="min-w-0"><p className="eyebrow">10 MARKS · MODULE {answer.module}: {moduleNames[answer.module]}</p><h2 className="mt-1 text-xl font-bold leading-snug">{answer.question}</h2></div>
          </header>
          {evaluationScheme[answer.id] && (
            <aside className="rounded-xl border border-brand/30 bg-brand/5 p-4 sm:p-5" aria-label={`Official evaluation scheme for question ${answer.id}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-[var(--text-primary)]">VTU evaluation-scheme checklist</h3>
                <span className="chip">{evaluationScheme[answer.id].marks} marks</span>
              </div>
              <ol className="mt-3 space-y-3">
                {evaluationScheme[answer.id].requirements.map(([marks, requirement], index) => (
                  <li key={`${answer.id}-scheme-${index}`} className="flex gap-3 text-sm leading-6 text-mute">
                    <span className="mt-0.5 shrink-0 rounded-md border border-line bg-sunk px-2 py-0.5 text-xs font-bold text-[var(--text-primary)]">{marks}</span>
                    <span>{requirement}</span>
                  </li>
                ))}
              </ol>
              {evaluationScheme[answer.id].naaqs && (
                <div className="mt-4 overflow-x-auto">
                  <h4 className="mb-2 font-semibold text-[var(--text-primary)]">NAAQS 2009 – key acceptable limits</h4>
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead><tr className="border-b border-line"><th className="p-2">Pollutant</th><th className="p-2">Limit (annual / short-term)</th><th className="p-2">Unit</th></tr></thead>
                    <tbody>{evaluationScheme[answer.id].naaqs.map(([name, limit, unit]) => <tr key={name} className="border-b border-line/70"><td className="p-2 font-semibold">{name}</td><td className="p-2">{limit}</td><td className="p-2">{unit}</td></tr>)}</tbody>
                  </table>
                  <p className="mt-2 text-xs leading-5 text-mute">{evaluationScheme[answer.id].naaqsNote} Reference: <a className="text-brand underline" href="https://cpcb.nic.in/displaypdf.php?id=bWFudWFsLW1vbml0b3JpbmcvQVFJX05BTVBfUmVwX1NlcHRlbWJlcjIwMTYucGRm" target="_blank" rel="noreferrer">CPCB – Revised NAAQS notification</a>.</p>
                </div>
              )}
              {evaluationScheme[answer.id].projects && (
                <div className="mt-4">
                  <h4 className="font-semibold text-[var(--text-primary)]">20+ individual project examples for Q9(b)</h4>
                  <ol className="mt-2 grid list-decimal gap-x-6 gap-y-1 pl-5 text-sm leading-6 text-mute sm:grid-cols-2">
                    {evaluationScheme[answer.id].projects.map((project) => <li key={project}>{project}</li>)}
                  </ol>
                  <p className="mt-2 text-xs leading-5 text-mute">Applicability and clearance thresholds depend on the current EIA Schedule, project capacity, location and amendments. This exam list is not a legal determination for a specific project.</p>
                </div>
              )}
              {evaluationScheme[answer.id].conventions && (
                <div className="mt-4">
                  <h4 className="font-semibold text-[var(--text-primary)]">International conventions and efforts with years</h4>
                  <ol className="mt-2 space-y-1 pl-5 text-sm leading-6 text-mute list-decimal">
                    {evaluationScheme[answer.id].conventions.map(([name, year]) => <li key={name}><strong>{name}</strong> — {year}</li>)}
                  </ol>
                  {evaluationScheme[answer.id].note && <p className="mt-2 text-xs leading-5 text-mute">{evaluationScheme[answer.id].note}</p>}
                </div>
              )}
            </aside>
          )}
          <AnswerPresentationSwitch value={presentationFor(answer.id)} onChange={(mode) => setPresentationFor(answer.id, mode)} className="mb-4" />
          {presentationFor(answer.id) === 'diagrammatic' && <QuestionConceptMap question={answer.question} sourceElementId={'q' + answer.id.match(/^(\\d+)([a-z])$/)?.[1] + '-' + answer.id.match(/^(\\d+)([a-z])$/)?.[2]} />}
          <AnswerStudyTools answerId={`dec-jan-2026-${answer.id}`} title={answer.question} topic={`Module ${answer.module} · ${moduleNames[answer.module]}`} marksLabel={`${evaluationScheme[answer.id]?.marks || 10} marks · expanded study answer`} readingText={[answer.intro, ...answer.sections.flatMap(section => [section.title, ...section.points.flat()]), answer.diagram, answer.conclusion, answer.note || ''].join(' ')} printElementId={'q' + answer.id.match(/^(\d+)([a-z])$/)?.[1] + '-' + answer.id.match(/^(\d+)([a-z])$/)?.[2]} copyText={[answer.question, answer.intro, ...answer.sections.flatMap(section => [section.title, ...section.points.map(point => point.join(' — '))]), answer.diagram, answer.conclusion, answer.note || ''].join('\n\n')} checklist={answer.sections.map(section => section.title).concat(answer.diagram ? ['Practise the revision schematic'] : []).concat(['Conclusion', 'Source reference'])} />
          <UniversalAnswerNavigation contentId={'q' + answer.id.slice(0, -1) + '-' + answer.id.slice(-1)} />
          <div className="reading space-y-4">
            <section className="card p-5 sm:p-6">
              <h3 className="text-lg font-bold">Introduction</h3>
              <p className="mt-2 text-sm leading-7 text-mute">{answer.intro}</p>
            </section>
            {answer.sections.map((section, index) => (
              <section key={section.title} className="card p-5 sm:p-6">
                <h3 className="text-lg font-bold">{section.title}</h3>
                <ol className="study-points mt-4 space-y-4">
                  {section.points.map(([heading, detail], pointIndex) => (
                    <li key={heading}>
                      <h4 className="font-semibold">{pointIndex + 1}. {heading}</h4>
                      <p className="mt-1 text-sm leading-7 text-mute">{detail}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <section className="card p-5 sm:p-6">
              <h3 className="text-lg font-bold">Quick revision schematic</h3>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-line bg-sunk/50 p-4 font-mono text-xs leading-6 text-ink sm:text-sm">{answer.diagram}</pre>
              <p className="mt-2 text-xs leading-5 text-mute">Original revision schematic prepared for this answer; not a numbered figure reproduced from the prescribed PDF.</p>
            </section>
            <section className="card p-5 sm:p-6">
              <h3 className="text-lg font-bold">Conclusion</h3>
              <p className="mt-2 text-sm leading-7 text-mute">{answer.conclusion}</p>
            </section>
            {answer.note && <aside className="rounded-xl border border-line bg-sunk/50 p-4 text-sm leading-6 text-mute"><strong className="text-[var(--text-primary)]">Important note:</strong> {answer.note}</aside>}
            <section className="card p-5 sm:p-6">
              <h3 className="font-bold">Q{answer.id} – Source reference and figure guidance</h3>
              <p className="mt-2 text-sm leading-7 text-mute">Relevant uploaded source: <strong className="text-[var(--text-primary)]">BCV755B Module {answer.module}.pdf</strong> in Academic Resource Vault (Module {answer.module}: {moduleNames[answer.module]}). The source PDF page number and any printed figure number/name are intentionally not stated because the corresponding PDF pages could not be inspected and verified in this update. Use the original PDF’s own page/figure labels when revising; do not cite this original schematic as a source figure.</p>
            </section>
          </div>
        </article>
      ))}
    </section>
    <div className="mt-8 rounded-2xl border border-line p-5 text-sm text-mute"><strong className="text-[var(--text-primary)]">Next:</strong> Additional December 2025 / January 2026 questions will be added to their corresponding modules as their answers are prepared and source-checked.</div>
    <button type="button" className="question-nav-return" aria-label="Return to question navigator" onClick={() => document.getElementById('question-navigator')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })}>↑ Questions</button>
  </main>;
}
