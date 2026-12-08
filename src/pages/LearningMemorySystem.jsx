import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Brain, Check, ChevronDown, ChevronRight, CircleHelp, Download, Eye, EyeOff, Maximize2, Minus, Plus, Printer, RotateCcw, Search, Undo2, Redo2, X } from 'lucide-react';
import { CNR_MODULES, getModuleDiagrams } from '../data/cnrAcademic';
import { QUESTIONS } from '../data/questions';
import { FIVE_MARK_MODULE_1_ANSWERS, FIVE_MARK_MODULE_2_ANSWERS, FIVE_MARK_MODULE_3_ANSWERS, FIVE_MARK_MODULE_4_ANSWERS, FIVE_MARK_MODULE_5_ANSWERS } from '../data/answers5';
import { DIAGRAMS } from '../diagrams';
import DiagramFrame from '../components/DiagramFrame';
import { Blocks } from '../components/Blocks';
import { FIVE_MARK_SOURCE_QUESTIONS } from '../data/fiveMarkQuestionSources';
import { FIVE_MARK_PAPER_BANK } from '../data/fiveMarkPaperBank';
import { FIVE_MARK_BANK } from '../data/fiveMarkBank';
import { IA1_META, IA1_QUESTIONS } from '../data/internals/ia1';
import { IA2_METADATA, IA2_QUESTIONS } from '../data/internals/ia2';
import { LEARNING_MEMORY_ANSWERS } from '../lib/learningMemoryCatalog';
import { readDrawingRecords, writeDrawingRecord, serializeMemoryWithFallback } from '../lib/learningMemoryStorage';

const QUESTION_LIBRARY_GROUPS = [
  {
    id: 'dec-jan-2026',
    title: 'December 2025 / January 2026',
    description: 'Original BCV755B university question paper · Q1–Q10 in paper order',
    route: '/dec-jan-2026',
    records: FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('December 2025 / January 2026')),
  },
  {
    id: 'june-july-2026',
    title: 'June / July 2026',
    description: 'Original BCV755B university question paper · Q1–Q10 in paper order',
    route: '/question-papers/june-july-2026-solved',
    records: FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('June / July 2026')),
  },
  {
    id: '21cv654',
    title: '21CV654 Model Question Paper',
    description: 'Supplementary model paper · Q1–Q10, all original subparts and marks retained',
    route: '/model-paper-21cv654',
    records: FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('21CV654')),
  },
  {
    id: 'five-mark-answer-bank',
    title: 'Complete Five-Mark Answer Bank',
    description: '80 existing five-mark answer records · 70 paper-derived records plus 10 core companion answers, with original answer content',
    route: '/five-mark-answers',
    records: [
      ...FIVE_MARK_PAPER_BANK.map((item) => ({ ...item, sourceQuestionId: item.sourceQuestionId, originalMarks: item.originalMarks, title: item.topicTags.join(' · '), route: '/five-mark-answers', kind: 'five-mark-paper', answerSections: item.answer, reviewStatus: item.reviewStatus })),
      ...FIVE_MARK_BANK.map((item) => ({ ...item, sourceQuestionId: item.id.toUpperCase(), originalMarks: 5, title: item.topicTags.join(' · '), route: '/five-mark-answers', kind: 'five-mark-core', answerSections: item.answer, reviewStatus: item.verificationStatus })),
    ],
  },
  {
    id: 'core-study-bank',
    title: 'Core Module Answer Bank',
    description: 'Existing ten-mark core answers, kept in their registered bank order',
    route: '/questions',
    records: QUESTIONS.map((item) => ({
      id: item.id, sourceQuestionId: item.code, question: item.question, module: item.module,
      originalMarks: item.marks, title: item.title, route: '/q/' + item.id, kind: 'core',
    })),
  },
  {
    id: 'ia-1',
    title: IA1_META.assessment + ' · BCV755B',
    description: 'Internal Assessment 1 · original question grouping and subpart order',
    route: '/internals/ia-1',
    records: IA1_QUESTIONS.map((item) => ({
      id: item.id, sourceQuestionId: item.label, question: item.question, module: item.module,
      originalMarks: item.marks, title: item.topic, route: '/internals/ia-1', kind: 'ia',
    })),
  },
  {
    id: 'ia-2',
    title: 'Internal Assessment 2 · BCV755B',
    description: IA2_METADATA.dateLabel + ' · original question and subpart order',
    route: '/internals/ia-2',
    records: IA2_QUESTIONS.map((item) => ({
      id: item.id, sourceQuestionId: 'Q' + item.questionNo + '(' + item.subquestion + ')',
      question: item.text, module: item.module, originalMarks: item.originalMarks,
      title: item.topicTags.join(' · '), route: '/internals/ia-2', kind: 'ia',
    })),
  },
];

const RELATIONSHIP_QUESTION_NODES = [
  ...QUESTIONS.map((item) => ({ ...item, graphNodeId: `core:${item.id}`, graphCode: item.code, graphTitle: item.title, graphRoute: `/q/${item.id}`, searchText: `${item.title} ${item.question} ${(item.answer?.keywords || []).join(' ')}` })),
  ...FIVE_MARK_PAPER_BANK.map((item) => ({ ...item, graphNodeId: `paper:${item.id}`, graphCode: item.sourceQuestionId || item.id, graphTitle: item.topicTags?.join(' · ') || item.id, graphRoute: '/five-mark-answers', searchText: `${item.question || ''} ${(item.topicTags || []).join(' ')}` })),
  ...FIVE_MARK_BANK.map((item) => ({ ...item, graphNodeId: `five:${item.id}`, graphCode: item.id.toUpperCase(), graphTitle: item.topicTags?.join(' · ') || item.id, graphRoute: '/five-mark-answers', searchText: `${item.question || ''} ${(item.topicTags || []).join(' ')}` })),
];
const findRelationshipQuestions = (edge) => {
  const phrases = [edge.a, edge.b].map((value) => value.toLowerCase()).filter((value) => value.length > 3);
  return RELATIONSHIP_QUESTION_NODES.filter((item) => item.module === edge.module && phrases.some((phrase) => (item.searchText || '').toLowerCase().includes(phrase)));
};

const MEMORY_KEY = 'cnr-learning-memory-v1';
const TOPIC_PROGRESS_KEY = 'cnr-learning-topic-progress-v1';
const INTERVALS = [1, 3, 7, 14];
const RELATIONSHIPS = [
  { a: 'Deforestation', b: 'Impact of soil degradation on agriculture and food security', type: 'cause-effect', reason: 'The Module 1 syllabus places deforestation and land-use change alongside soil degradation and its effects on agriculture and food security.', module: 1 },
  { a: 'Effect of land use changes', b: 'Soil health', type: 'related-concept', reason: 'Both are explicitly grouped in the Module 1 land and soil syllabus.', module: 1 },
  { a: 'Need for soil conservation', b: 'Sustainable land use planning', type: 'problem-solution', reason: 'The Module 1 syllabus connects the need for soil conservation with sustainable land-use planning.', module: 1 },
  { a: 'Ground water and its potential in India', b: 'Sea water ingress, problems and solutions', type: 'cause-effect', reason: 'Both topics are explicitly included in the Module 2 groundwater syllabus.', module: 2 },
  { a: 'Water deficit and water surplus basins in India', b: 'Equitable distribution', type: 'problem-solution', reason: 'The Module 2 syllabus places basin imbalance and equitable distribution in the same water-resource planning unit.', module: 2 },
  { a: 'Inter-basin water transfers', b: 'Interlinking of rivers: Himalayan component', type: 'related-process', reason: 'The Module 2 syllabus identifies inter-basin transfers and the Himalayan and peninsular river-linking components.', module: 2 },
  { a: 'Sources and classification of air pollutants', b: 'Control of air pollution by equipment', type: 'problem-solution', reason: 'The Module 3 syllabus covers pollutant sources and classification together with pollution-control equipment.', module: 3 },
  { a: 'Effects of air pollution on human health', b: 'Air Quality Index', type: 'related-concept', reason: 'Both are explicit Module 3 air-quality and pollution topics.', module: 3 },
  { a: 'Threats to biodiversity', b: 'Conservation of biodiversity', type: 'problem-solution', reason: 'The Module 4 syllabus covers biodiversity threats and conservation approaches as connected syllabus topics.', module: 4 },
  { a: 'Habitat loss', b: 'Ecological restoration', type: 'problem-solution', reason: 'The Module 4 syllabus includes habitat loss and ecological restoration in the biodiversity unit.', module: 4 },
  { a: 'Concept of global warming', b: 'Effects on biodiversity', type: 'cause-effect', reason: 'The Module 5 syllabus explicitly includes global warming and climate-change effects on biodiversity.', module: 5 },
  { a: 'EIA regulations in India', b: 'Projects needing environmental clearance under EIA notifications', type: 'related-process', reason: 'Both topics are explicitly listed in the Module 5 EIA syllabus.', module: 5 },
];

const safeRead = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(MEMORY_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const known = new Set(LEARNING_MEMORY_ANSWERS.map((answer) => answer.id));
    const migrated = {};
    for (const [storedId, value] of Object.entries(parsed)) {
      const id = known.has(storedId) ? storedId : known.has(`core10:${storedId}`) ? `core10:${storedId}` : null;
      if (!id || !value || typeof value !== 'object' || Array.isArray(value)) continue;
      const status = ['remembered', 'partial', 'review'].includes(value.status) ? value.status : undefined;
      migrated[id] = {
        status,
        attempts: Number.isFinite(value.attempts) ? Math.max(0, Math.floor(value.attempts)) : 0,
        studiedAt: Number.isFinite(value.studiedAt) ? value.studiedAt : null,
        lastStudied: typeof value.lastStudied === 'string' ? value.lastStudied.slice(0, 10) : '',
        nextReview: typeof value.nextReview === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.nextReview) ? value.nextReview : '',
        recallText: typeof value.recallText === 'string' ? value.recallText.slice(0, 5000) : '',
        difficulty: ['easy', 'standard', 'medium', 'hard'].includes(value.difficulty) ? value.difficulty : 'standard',
        history: Array.isArray(value.history) ? value.history.filter((entry) => entry && Number.isFinite(entry.at) && ['remembered', 'partial', 'review'].includes(entry.status)).slice(-10) : [],
      };
    }
    return migrated;
  } catch { return {}; }
};
const dateKey = (date = new Date()) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const addDays = (date, days) => {
  const d = new Date(`${date}T12:00:00`);
  d.setDate(d.getDate() + days);
  return dateKey(d);
};
const collectBlocks = (sections = []) => sections.flatMap((section) => [
  ...(section.blocks || []),
  ...(section.subsections || []).flatMap((sub) => sub.blocks || []),
]);
const blockText = (block) => {
  if (!block) return '';
  if (block.type === 'p') return block.text || '';
  if (block.type === 'list') return (block.items || []).join(' ');
  if (block.type === 'table') return [...(block.head || []), ...(block.rows || []).flat()].join(' ');
  if (block.type === 'diagram') return block.caption || DIAGRAMS[block.id]?.title || '';
  return [block.title, block.text, ...(block.lines || [])].filter(Boolean).join(' ');
};
const answerOutline = (sections = []) => sections.map((section) => ({
  title: section.title,
  points: collectBlocks([section]).map(blockText).filter(Boolean),
  diagrams: collectBlocks([section]).filter((block) => block.type === 'diagram').map((block) => block.id),
}));
const getFiveMarkDiagramEntries = () => {
  const groups = [FIVE_MARK_MODULE_1_ANSWERS, FIVE_MARK_MODULE_2_ANSWERS, FIVE_MARK_MODULE_3_ANSWERS, FIVE_MARK_MODULE_4_ANSWERS, FIVE_MARK_MODULE_5_ANSWERS];
  return groups.flatMap((answers, index) => answers.flatMap((answer) => (answer.answer || []).flatMap((section) =>
    collectBlocks([section]).filter((block) => block.type === 'diagram').map((block) => ({
      id: block.id, caption: block.caption, module: index + 1, answerId: answer.id, title: DIAGRAMS[block.id]?.title || block.id,
    })),
  )));
};
const DIAGRAM_ENTRIES = (() => {
  const core = CNR_MODULES.flatMap((module) => getModuleDiagrams(module.number).map((diagram) => ({
    id: diagram.id, caption: diagram.caption, module: module.number, questionId: diagram.questionId,
    title: DIAGRAMS[diagram.id]?.title || diagram.id, questionTitle: diagram.questionTitle,
  })));
  const seen = new Set(core.map((item) => `${item.module}:${item.id}`));
  const extras = getFiveMarkDiagramEntries().filter((item) => {
    const key = `${item.module}:${item.id}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return [...core, ...extras].filter((item) => DIAGRAMS[item.id]);
})();

function SyllabusMap({ module, selected, onSelect, expanded, setExpanded, quick, zoom }) {
  const viewportRef = useRef(null);
  const dragRef = useRef(null);
  const startPan = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('[role="button"]')) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
  };
  const movePan = (event) => {
    if (!dragRef.current || !viewportRef.current) return;
    viewportRef.current.scrollLeft = dragRef.current.left - (event.clientX - dragRef.current.x);
    viewportRef.current.scrollTop = dragRef.current.top - (event.clientY - dragRef.current.y);
  };
  const stopPan = () => { dragRef.current = null; };
  const topics = module.topics;
  const visible = quick ? topics.slice(0, 6) : expanded ? topics : topics.slice(0, 8);
  const height = Math.max(470, 190 + Math.ceil(visible.length / 2) * 112);
  return <div ref={viewportRef} onPointerDown={startPan} onPointerMove={movePan} onPointerUp={stopPan} onPointerCancel={stopPan} onLostPointerCapture={stopPan} className="overflow-auto rounded-2xl border border-line bg-sunk p-2 sm:p-4 cursor-grab active:cursor-grabbing">
    <svg style={{ transform: "scale(" + zoom + ")", transformOrigin: "top left" }} viewBox={`0 0 1000 ${height}`} role="img" aria-label={`Syllabus mind map for Module ${module.number}: ${module.title}`} className="h-auto min-w-[700px] w-full">
      <path d={`M500 105 V145 H250 V170 M500 145 H750 V170 M250 145 V${height - 28} M750 145 V${height - 28}`} fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="2"/>
      <rect x="310" y="18" width="380" height="88" rx="20" fill="var(--panel, #10243b)" stroke="#22c5d9" strokeWidth="2"/>
      <text x="500" y="49" textAnchor="middle" fill="#22c5d9" fontSize="13" fontWeight="700">MODULE {module.number} · BCV755B</text>
      <text x="500" y="77" textAnchor="middle" fill="currentColor" fontSize="21" fontWeight="800">{module.title}</text>
      {visible.map((topic, index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const x = col === 0 ? 42 : 542;
        const y = 170 + row * 112;
        const active = selected === topic;
        const secondaryTopics = RELATIONSHIPS.filter((edge) => edge.module === module.number && [edge.a, edge.b].some((label) => label.toLowerCase() === topic.toLowerCase())).map((edge) => edge.a.toLowerCase() === topic.toLowerCase() ? edge.b : edge.a);
        return <g key={topic} role="button" tabIndex="0" aria-label={`Explore ${topic}`} onClick={() => onSelect(topic)}
          onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(topic); } }}>
          <path d={`M${col === 0 ? 250 : 750} ${145 + row * 0} V${y + 36} H${x + 205}`} fill="none" stroke={active ? '#22c5d9' : 'currentColor'} strokeOpacity=".35" strokeWidth="1.5"/>
          <rect x={x} y={y} width="416" height="72" rx="13" fill={active ? 'rgba(34,197,217,.16)' : 'var(--panel, #10243b)'} stroke={active ? '#22c5d9' : 'currentColor'} strokeOpacity={active ? 1 : .22} strokeWidth={active ? 2.5 : 1.2}/>
          <circle cx={x + 25} cy={y + 36} r="13" fill={active ? '#22c5d9' : '#64748b'}/>
          <text x={x + 25} y={y + 40} textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{index + 1}</text>
          <foreignObject x={x + 48} y={y + 6} width="354" height="62"><div xmlns="http://www.w3.org/1999/xhtml" style={{display:'flex',flexDirection:'column',justifyContent:'center',height:'100%',fontSize:'13px',fontWeight:650,color:'var(--ink, currentColor)',lineHeight:1.25}}><span>{topic}</span>{secondaryTopics.length>0&&<span style={{fontSize:'10px',fontWeight:500,opacity:.72,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',maxWidth:'340px'}}>↳ {secondaryTopics.slice(0,2).join(' · ')}</span>}</div></foreignObject>
        </g>;
      })}
    </svg>
    {!quick && <div className="flex justify-center gap-2">
      <button type="button" className="btn-ghost" onClick={() => setExpanded((value) => !value)}>{expanded ? 'Collapse topics' : `Expand all (${topics.length})`}</button>
    </div>}
  </div>;
}

function DrawingPad({ diagramId }) {
  const canvasRef = useRef(null);
  const history = useRef([]);
  const future = useRef([]);
  const drawing = useRef(false);
  const [color, setColor] = useState('#0ea5e9');
  const [size, setSize] = useState(4);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [compare, setCompare] = useState(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    try {
      const record = readDrawingRecords(window.localStorage)[diagramId];
      if (record?.image) {
        const image = new Image();
        image.onload = () => context.drawImage(image, 0, 0, canvas.width, canvas.height);
        image.src = record.image;
      }
    } catch { /* malformed practice data is ignored */ }
    history.current = [];
    future.current = [];
    let hasSavedDrawing = false;
    try { hasSavedDrawing = Boolean(readDrawingRecords(window.localStorage)[diagramId]?.image); } catch { /* storage can be disabled */ }
    setSaved(hasSavedDrawing);
    setSaveError('');
  }, [diagramId]);
  const point = (event) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * canvasRef.current.width / rect.width, y: (event.clientY - rect.top) * canvasRef.current.height / rect.height };
  };
  const start = (event) => {
    const canvas = canvasRef.current;
    canvas.setPointerCapture(event.pointerId);
    drawing.current = true;
    const ctx = canvas.getContext('2d');
    const p = point(event);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = size;
    history.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (history.current.length > 12) history.current.shift();
    future.current = [];
  };
  const move = (event) => {
    if (!drawing.current) return;
    const p = point(event); const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(p.x, p.y); ctx.stroke();
  };
  const stop = () => { drawing.current = false; };
  const restore = (stack, other) => {
    const canvas = canvasRef.current;
    if (!stack.length) return;
    other.push(canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height));
    canvas.getContext('2d').putImageData(stack.pop(), 0, 0);
  };
  const clear = () => { const canvas = canvasRef.current; history.current.push(canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height)); canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height); };
  const save = () => {
    try {
      const image = canvasRef.current.toDataURL('image/jpeg', .48);
      writeDrawingRecord(window.localStorage, diagramId, image);
      setSaved(true);
      setSaveError('');
    } catch {
      setSaved(false);
      setSaveError('Device storage is unavailable or full. Download this drawing to keep a copy.');
    }
  };
  const download = () => {
    const a = document.createElement('a'); a.href = canvasRef.current.toDataURL('image/png'); a.download = `cnr-practice-${diagramId}.png`; a.click();
  };
  return <section className="mt-4 rounded-2xl border border-line bg-panel p-3 sm:p-4" aria-label="Diagram drawing practice">
    <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="font-semibold">Practice drawing</h3><p className="text-xs text-mute">Use a mouse, stylus or touch. This is a practice aid, not an examination score.</p></div><span className="text-xs text-mute" role="status">{saved ? 'Saved on this device' : 'Not saved yet'}</span></div>{saveError&&<p role="alert" className="mt-2 text-xs text-rose-500">{saveError}</p>}
    <div className="my-3 flex flex-wrap items-center gap-2">
      <label className="text-xs">Colour <input aria-label="Drawing colour" type="color" value={color} onChange={(e) => setColor(e.target.value)} className="ml-1 h-8 w-10 align-middle"/></label>
      <label className="text-xs">Brush <input aria-label="Brush size" type="range" min="1" max="16" value={size} onChange={(e) => setSize(Number(e.target.value))} className="ml-1 w-24 align-middle"/></label>
      <button type="button" className="btn-ghost" onClick={() => restore(history.current, future.current)} aria-label="Undo drawing"><Undo2 size={15}/>Undo</button>
      <button type="button" className="btn-ghost" onClick={() => restore(future.current, history.current)} aria-label="Redo drawing"><Redo2 size={15}/>Redo</button>
      <button type="button" className="btn-ghost" onClick={clear}><RotateCcw size={15}/>Clear</button>
      <button type="button" className="btn-ghost" onClick={() => setCompare((value) => !value)} aria-pressed={compare}> {compare ? 'Hide comparison' : 'Compare side-by-side'} </button>
      <button type="button" className="btn-ghost" onClick={save}>Save locally</button>
      <button type="button" className="btn-ghost" onClick={download}><Download size={15}/>Download</button>
    </div>
    <div className={compare ? 'grid min-w-0 gap-3 lg:grid-cols-2' : 'w-full min-w-0'}>
      {compare && <div className="min-w-0 rounded-xl border border-line bg-sunk p-3"><h4 className="mb-2 text-sm font-semibold">Verified reference</h4><DiagramFrame id={diagramId} caption={DIAGRAMS[diagramId]?.title || diagramId}/></div>}
      <div className="w-full min-w-0 overflow-hidden rounded-xl"><h4 className="mb-2 text-sm font-semibold">Your practice drawing</h4>
        <canvas ref={canvasRef} width="960" height="520" onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}
          className="block h-auto w-full max-w-full rounded-xl border border-dashed border-line bg-white touch-none" style={{ aspectRatio: '24 / 13' }} aria-label="Blank drawing canvas. Draw the selected reference diagram here."/>
      </div>
    </div>
  </section>;
}

export default function LearningMemorySystem() {
  const [tab, setTab] = useState('mindmaps');
  const [moduleNo, setModuleNo] = useState(1);
  const [topicProgress, setTopicProgress] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem(TOPIC_PROGRESS_KEY) || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
    catch { return {}; }
  });
  const [topic, setTopic] = useState('');
  const [quick, setQuick] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [diagramQuery, setDiagramQuery] = useState('');
  const [diagramModule, setDiagramModule] = useState('all');
  const [diagramId, setDiagramId] = useState(() => {
    const requested = new URLSearchParams(window.location.hash.split('?')[1] || '').get('diagram');
    return DIAGRAM_ENTRIES.some((item) => item.id === requested) ? requested : '';
  });
  const [referenceVisible, setReferenceVisible] = useState(true);
  const [diagramZoom, setDiagramZoom] = useState(1);
  const [graphModule, setGraphModule] = useState('all');
  const [relationshipType, setRelationshipType] = useState('all');
  const [graphSearch, setGraphSearch] = useState('');
  const [graphView, setGraphView] = useState('graph');
  const [graphZoom, setGraphZoom] = useState(1);
  const [selectedGraphNode, setSelectedGraphNode] = useState('');
  const [selectedRelationship, setSelectedRelationship] = useState(null);
  const [graphNodeOffsets, setGraphNodeOffsets] = useState({});
  const graphNodeDragRef = useRef(null);
  const graphViewportRef = useRef(null);
  const graphPanRef = useRef(null);
  const diagramViewportRef = useRef(null);
  const diagramPanRef = useRef(null);
  const [memoryStorageStatus, setMemoryStorageStatus] = useState('Progress saves on this device');
  const [answerId, setAnswerId] = useState(() => {
    const requested = new URLSearchParams(window.location.hash.split('?')[1] || '').get('answer');
    return LEARNING_MEMORY_ANSWERS.some((answer) => answer.id === requested) ? requested : `core10:${requested || QUESTIONS[0]?.id || ''}`;
  });
  const [memoryMode, setMemoryMode] = useState('understand');
  const [recallText, setRecallText] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [memory, setMemory] = useState(safeRead);
  const [answerSearch, setAnswerSearch] = useState('');
  const [librarySearch, setLibrarySearch] = useState('');
  const [librarySource, setLibrarySource] = useState('all');
  const [libraryModule, setLibraryModule] = useState('all');
  const activeModule = CNR_MODULES.find((item) => item.number === moduleNo) || CNR_MODULES[0];
  const activeQuestion = LEARNING_MEMORY_ANSWERS.find((item) => item.id === answerId) || LEARNING_MEMORY_ANSWERS[0];
  const outline = useMemo(() => answerOutline(activeQuestion?.sections || []), [activeQuestion]);
  const activeDiagram = DIAGRAM_ENTRIES.find((item) => item.id === diagramId) || DIAGRAM_ENTRIES[0];
  const topicMatches = activeModule.topics.filter((item) => item.toLowerCase().includes(topic.toLowerCase()));
  const diagrams = DIAGRAM_ENTRIES.filter((item) => (diagramModule === 'all' || String(item.module) === diagramModule) && (!diagramQuery || `${item.title} ${item.caption || ''} ${item.questionTitle || ''}`.toLowerCase().includes(diagramQuery.toLowerCase())));
  const graphEdges = RELATIONSHIPS.filter((edge) => (graphModule === 'all' || String(edge.module) === graphModule) && (relationshipType === 'all' || edge.type === relationshipType) && (!graphSearch || `${edge.a} ${edge.b} ${edge.reason}`.toLowerCase().includes(graphSearch.toLowerCase())));
  const selectedGraphEdge = graphEdges.find((edge) => selectedGraphNode === edge.a || selectedGraphNode === edge.b);
  const selectedGraphQuestions = selectedGraphEdge ? findRelationshipQuestions(selectedGraphEdge) : [];
  const selectedGraphAnswers = LEARNING_MEMORY_ANSWERS.filter((answer) => selectedGraphQuestions.some((question) => answer.sourceId === question.graphCode || answer.question === question.question));
  const selectedGraphDiagrams = DIAGRAM_ENTRIES.filter((diagram) => selectedGraphQuestions.some((question) => question.id === diagram.questionId || question.id === diagram.answerId || question.graphNodeId === `paper:${diagram.answerId}` || question.graphNodeId === `five:${diagram.answerId}`));
  const topicRelationships = RELATIONSHIPS.filter((edge) => Boolean(topic) && edge.module === moduleNo && [edge.a, edge.b].some((label) => label.toLowerCase() === topic.toLowerCase() || label.toLowerCase().includes(topic.toLowerCase()) || topic.toLowerCase().includes(label.toLowerCase())));
  const topicRelatedQuestions = [...new Map(topicRelationships.flatMap(findRelationshipQuestions).map((question) => [question.graphNodeId, question])).values()];
  const topicRelatedDiagrams = DIAGRAM_ENTRIES.filter((diagram) => topicRelatedQuestions.some((question) => question.id === diagram.questionId || question.id === diagram.answerId || question.graphNodeId === `paper:${diagram.answerId}` || question.graphNodeId === `five:${diagram.answerId}`));
  const progress = memory[answerId] || {};
  const queue = Object.entries(memory).filter(([id, item]) => item?.nextReview && item.nextReview <= dateKey() && LEARNING_MEMORY_ANSWERS.some((answer) => answer.id === id)).map(([id, item]) => ({ question: LEARNING_MEMORY_ANSWERS.find((answer) => answer.id === id), ...item })).filter((item) => item.question);
  const studiedCount = LEARNING_MEMORY_ANSWERS.filter((answer) => memory[answer.id]?.attempts > 0).length;
  const rememberedCount = LEARNING_MEMORY_ANSWERS.filter((answer) => memory[answer.id]?.status === 'remembered').length;
  const needsRevisionCount = LEARNING_MEMORY_ANSWERS.filter((answer) => ['partial', 'review'].includes(memory[answer.id]?.status)).length;
  useEffect(() => {
    try {
      localStorage.setItem(MEMORY_KEY, serializeMemoryWithFallback(memory));
      setMemoryStorageStatus('Progress saved on this device');
    } catch {
      setMemoryStorageStatus('Progress could not be saved. Export or free device storage before closing this page.');
    }
  }, [memory]);
  useEffect(() => {
    try { localStorage.setItem(TOPIC_PROGRESS_KEY, JSON.stringify(topicProgress)); } catch { /* storage may be unavailable or full */ }
  }, [topicProgress]);
  useEffect(() => { if (activeModule.topics.length && !activeModule.topics.includes(topic)) setTopic(activeModule.topics[0]); }, [moduleNo]);
  useEffect(() => { if (!diagramId && DIAGRAM_ENTRIES.length) setDiagramId(DIAGRAM_ENTRIES[0].id); }, [diagramId]);
  const relatedQuestions = QUESTIONS.filter((question) => question.module === moduleNo);
  const topicProgressId = `${moduleNo}:${topic || activeModule.topics[0]}`;
  const topicCompleted = Boolean(topicProgress[topicProgressId]);
  const completedTopics = activeModule.topics.filter((item) => topicProgress[`${moduleNo}:${item}`]).length;
  const toggleTopicComplete = () => setTopicProgress((current) => ({ ...current, [topicProgressId]: !current[topicProgressId] }));
  const relatedDiagrams = DIAGRAM_ENTRIES.filter((item) => item.module === moduleNo);
  const selectModule = (number) => { setModuleNo(number); setExpanded(false); setQuick(false); };
  const startGraphPan = (event) => {
    if (event.button !== 0 || event.target.closest('[role="button"], a')) return;
    const viewport = graphViewportRef.current;
    if (!viewport) return;
    graphPanRef.current = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
  };
  const moveGraphPan = (event) => {
    if (!graphPanRef.current || !graphViewportRef.current) return;
    graphViewportRef.current.scrollLeft = graphPanRef.current.left - (event.clientX - graphPanRef.current.x);
    graphViewportRef.current.scrollTop = graphPanRef.current.top - (event.clientY - graphPanRef.current.y);
  };
  const stopGraphPan = () => { graphPanRef.current = null; };
  const startDiagramPan = (event) => {
    if (event.button !== 0 || event.target.closest('button, a')) return;
    const viewport = diagramViewportRef.current;
    if (!viewport) return;
    diagramPanRef.current = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
  };
  const moveDiagramPan = (event) => {
    if (!diagramPanRef.current || !diagramViewportRef.current) return;
    diagramViewportRef.current.scrollLeft = diagramPanRef.current.left - (event.clientX - diagramPanRef.current.x);
    diagramViewportRef.current.scrollTop = diagramPanRef.current.top - (event.clientY - diagramPanRef.current.y);
  };
  const stopDiagramPan = () => { diagramPanRef.current = null; };
  const startGraphNodeDrag = (event, nodeId) => {
    event.stopPropagation();
    const offset = graphNodeOffsets[nodeId] || { dx: 0, dy: 0 };
    graphNodeDragRef.current = { nodeId, startX: event.clientX, startY: event.clientY, dx: offset.dx, dy: offset.dy };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveGraphNodeDrag = (event) => {
    const drag = graphNodeDragRef.current;
    if (!drag) return;
    const svg = event.currentTarget.ownerSVGElement;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const viewHeight = Math.max(180, graphEdges.length * 118 + 24);
    const scaleX = 1220 / Math.max(1, rect.width);
    const scaleY = viewHeight / Math.max(1, rect.height);
    const dx = Math.max(-100, Math.min(100, drag.dx + (event.clientX - drag.startX) * scaleX));
    const dy = Math.max(-48, Math.min(48, drag.dy + (event.clientY - drag.startY) * scaleY));
    setGraphNodeOffsets((current) => ({ ...current, [drag.nodeId]: { dx, dy } }));
  };
  const stopGraphNodeDrag = () => { graphNodeDragRef.current = null; };
  const scheduleRevision = (days) => {
    setMemory((current) => {
      const previous = current[answerId] || {};
      return { ...current, [answerId]: { ...previous, nextReview: addDays(dateKey(), days), difficulty: days === 0 ? 'hard' : days === 1 ? 'medium' : days >= 7 ? 'easy' : 'standard' } };
    });
  };
  const assessment = (status) => {
    const now = Date.now();
    const old = memory[answerId] || {};
    const attempt = (old.attempts || 0) + 1;
    const days = status === 'remembered' ? INTERVALS[Math.min(attempt - 1, INTERVALS.length - 1)] : status === 'partial' ? 1 : 0;
    setMemory((current) => ({ ...current, [answerId]: { ...old, status, studiedAt: now, lastStudied: dateKey(now), attempts: attempt, recallText, nextReview: addDays(dateKey(now), days), history: [...(old.history || []).slice(-9), { at: now, status }] } }));
    setRevealed(false);
    setRecallText('');
  };
  const openQuestion = (id) => { window.location.hash = `/q/${id}`; };
  const downloadDiagram = () => {
    const root = document.querySelector('[data-learning-diagram] svg');
    if (!root) return;
    const blob = new Blob([root.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
    anchor.href = url; anchor.download = `cnr-${diagramId}.svg`; anchor.click(); URL.revokeObjectURL(url);
  };
  const tabItems = [['mindmaps','Visual Mind Maps'],['diagrams','Diagram Learning Studio'],['relationships','Question Relationship Explorer'],['library','Complete Q&A Library'],['memory','Answer Memory Builder'],['queue','Revision Queue']];
  return <main className="mx-auto max-w-7xl px-4 py-7 sm:px-7 sm:py-9">
    <p className="eyebrow">BCV755B · visual learning and retrieval practice</p>
    <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Visual Learning & Memory</h1><p className="mt-2 max-w-3xl text-sm text-mute">Four connected study tools built from the existing syllabus, answer banks and registered SVG diagrams. Progress is stored locally on this device.</p></div><span className="chip">No login · Offline-ready assets</span></div>
    <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Learning tools">{tabItems.map(([id,label])=><button key={id} role="tab" aria-selected={tab===id} onClick={()=>setTab(id)} className={tab===id?'rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white':'rounded-xl border border-line bg-panel px-3 py-2 text-sm font-semibold text-mute hover:text-ink'}>{label}</button>)}</div>

    {tab==='mindmaps' && <section className="mt-5 space-y-4">
      <div className="flex flex-wrap gap-2">{CNR_MODULES.map((item)=><button key={item.number} onClick={()=>selectModule(item.number)} aria-pressed={moduleNo===item.number} className={moduleNo===item.number?'rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white':'rounded-xl border border-line bg-panel px-4 py-2 text-sm font-semibold'}>M{item.number} · {item.title} <span className="ml-1 opacity-75">{CNR_MODULES.find((entry)=>entry.number===item.number).topics.filter((entry)=>topicProgress[`${item.number}:${entry}`]).length}/{item.topics.length}</span></button>)}</div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
        <section className="card min-w-0 p-3 sm:p-5"><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h2 className="text-lg font-bold">Module {moduleNo} · {activeModule.title}</h2><p className="text-xs text-mute">Exact topic labels from the BCV755B syllabus register</p></div><div className="flex flex-wrap gap-2"><button className="btn-ghost" onClick={()=>setQuick((value)=>!value)}>{quick?'Full view':'Quick revision'}</button><button className="btn-ghost" onClick={()=>setExpanded((value)=>!value)}>{expanded?'Collapse all':'Expand all'}</button><button className="btn-ghost" aria-label="Zoom in" onClick={()=>setMapZoom((value)=>Math.min(2,+(value+.15).toFixed(2)))}><Plus size={14}/>Zoom in</button><button className="btn-ghost" aria-label="Zoom out" onClick={()=>setMapZoom((value)=>Math.max(.55,+(value-.15).toFixed(2)))}><Minus size={14}/>Zoom out</button><button className="btn-ghost" onClick={()=>setMapZoom(.75)}>Fit to screen</button><button className="btn-ghost" onClick={()=>setMapZoom(1)}>Reset view</button></div></div><SyllabusMap module={activeModule} selected={topic} onSelect={setTopic} expanded={expanded} setExpanded={setExpanded} quick={quick} zoom={mapZoom}/></section>
        <aside className="card p-4"><p className="eyebrow">Topic details</p><h3 className="mt-1 text-lg font-bold">{topic || activeModule.topics[0]}</h3><p className="mt-2 text-sm leading-6 text-mute">{activeModule.description}</p><p className="mt-3 text-xs font-semibold uppercase tracking-wide text-mute">Syllabus context</p><p className="mt-1 text-sm leading-6">{activeModule.syllabus}</p><div className="mt-3 rounded-xl bg-sunk p-3"><div className="flex items-center justify-between gap-2"><span className="text-xs font-semibold">Topic revision status</span><span className="text-xs text-mute">{completedTopics}/{activeModule.topics.length} completed</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{width:`${activeModule.topics.length ? completedTopics / activeModule.topics.length * 100 : 0}%`}}/></div><button type="button" onClick={toggleTopicComplete} aria-pressed={topicCompleted} className="btn-ghost mt-3 w-full">{topicCompleted?'Mark topic as not completed':'Mark topic as revised'}</button></div><div className="mt-4 border-t border-line pt-3"><p className="text-xs font-semibold text-mute">Related existing questions</p>{relatedQuestions.length?relatedQuestions.map((question)=><a key={question.graphNodeId} href={'#'+question.graphRoute} className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-sunk p-2.5 text-sm hover:text-brand"><span>{question.code} · {question.title}</span><ArrowRight size={14}/></a>):<p className="mt-2 text-xs text-mute">No ten-mark question is currently registered for this module. See its existing five-mark answer bank.</p>}</div><div className="mt-3"><p className="text-xs font-semibold text-mute">Related diagrams</p>{relatedDiagrams.slice(0,5).map((item)=><button key={item.id+item.module} onClick={()=>{setDiagramId(item.id);setTab('diagrams');}} className="mt-1 block text-left text-sm text-brand hover:underline">{item.title}</button>)}</div><div className="mt-4 border-t border-line pt-3"><p className="text-xs font-semibold text-mute">Verified topic relationships</p>{topicRelationships.length ? topicRelationships.map((edge)=><div key={edge.a+edge.b} className="mt-2 rounded-lg bg-sunk p-2.5"><p className="text-xs font-semibold">{edge.a} ↔ {edge.b}</p><p className="mt-1 text-xs text-mute">{edge.reason}</p></div>) : <p className="mt-2 text-xs text-mute">No separately curated relationship is registered for this exact topic yet; no question is guessed from the module alone.</p>}{topicRelatedQuestions.length>0&&<div className="mt-2"><p className="text-xs font-semibold text-mute">Questions matched to these relationships</p>{topicRelatedQuestions.map((question)=><a key={question.graphNodeId} href={'#'+question.graphRoute} className="mt-1 block text-xs font-semibold text-brand hover:underline">{question.graphCode} · {question.graphTitle}</a>)}</div>}{topicRelatedDiagrams.length>0&&<div className="mt-2"><p className="text-xs font-semibold text-mute">Diagrams linked to these questions</p>{topicRelatedDiagrams.map((diagram)=><button key={diagram.module+diagram.id} onClick={()=>{setDiagramId(diagram.id);setTab('diagrams');}} className="mt-1 block text-xs font-semibold text-brand hover:underline">{diagram.title}</button>)}</div>}</div></aside>
      </div>
      <div className="sr-only" aria-live="polite">{topicMatches.length} matching syllabus topics</div>
    </section>}

    {tab==='diagrams' && <section className="mt-5 space-y-4">
      <div className="card grid gap-3 p-4 sm:grid-cols-[1fr_190px]"><label className="relative"><Search size={16} className="absolute left-3 top-3 text-mute"/><input value={diagramQuery} onChange={(e)=>setDiagramQuery(e.target.value)} placeholder="Search diagram, topic or question…" className="h-11 w-full rounded-xl border border-line bg-sunk pl-9 pr-3 text-sm"/></label><select aria-label="Filter diagrams by module" value={diagramModule} onChange={(e)=>setDiagramModule(e.target.value)} className="h-11 rounded-xl border border-line bg-sunk px-3 text-sm"><option value="all">All modules</option>{CNR_MODULES.map((item)=><option key={item.number} value={item.number}>Module {item.number}</option>)}</select></div>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)]"><aside className="card min-w-0 max-h-[620px] overflow-x-hidden overflow-y-auto p-3"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-mute">{diagrams.length} registered diagram entries</p>{diagrams.map((item,index)=><button key={item.module+item.id+index} onClick={()=>{setDiagramId(item.id);setDiagramZoom(1);}} className={activeDiagram?.id===item.id&&activeDiagram?.module===item.module?'mb-1 w-full rounded-lg bg-brand/10 p-3 text-left text-sm text-brand':'mb-1 w-full rounded-lg p-3 text-left text-sm hover:bg-sunk'}><b className="block">M{item.module} · {item.title}</b><span className="mt-1 block text-xs text-mute">{item.questionTitle || item.answerId || 'Registered academic diagram'}</span></button>)}</aside>
      <div className="card min-w-0 max-w-full overflow-hidden p-3 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-2"><div className="min-w-0"><p className="eyebrow">Module {activeDiagram?.module || '—'} · verified existing asset</p><h2 className="break-words text-xl font-bold">{activeDiagram?.title || 'Select a diagram'}</h2></div><div className="flex max-w-full flex-wrap gap-1"><button className="btn-ghost" onClick={()=>setDiagramZoom((v)=>Math.max(.65,v-.15))} aria-label="Zoom out"><Minus size={15}/></button><span className="px-2 py-2 text-xs tabular-nums">{Math.round(diagramZoom*100)}%</span><button className="btn-ghost" onClick={()=>setDiagramZoom((v)=>Math.min(2.5,v+.15))} aria-label="Zoom in"><Plus size={15}/></button><button className="btn-ghost" onClick={()=>setDiagramZoom(1)} aria-label="Reset zoom"><RotateCcw size={15}/></button><button className="btn-ghost" onClick={downloadDiagram}><Download size={15}/></button><button className="btn-ghost" onClick={()=>window.print()}><Printer size={15}/></button></div></div>
        <div ref={diagramViewportRef} onPointerDown={startDiagramPan} onPointerMove={moveDiagramPan} onPointerUp={stopDiagramPan} onPointerCancel={stopDiagramPan} onLostPointerCapture={stopDiagramPan} className="mt-3 max-h-[min(72vh,760px)] min-w-0 max-w-full overflow-auto rounded-xl border border-line bg-sunk p-2 cursor-grab active:cursor-grabbing" data-learning-diagram aria-label="Diagram pan and zoom viewport">{referenceVisible&&activeDiagram&&<div className="min-w-0" style={{width:`${diagramZoom*100}%`,minWidth:diagramZoom>1?`${diagramZoom*760}px`:'100%'}}><DiagramFrame id={activeDiagram.id} caption={activeDiagram.caption || activeDiagram.title}/></div>}</div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-sunk p-3"><p className="text-xs font-bold uppercase text-mute">Purpose and explanation</p><p className="mt-1 text-sm">{activeDiagram?.caption || activeDiagram?.title || 'Choose a diagram to see its explanation.'}</p><p className="mt-2 text-xs text-mute">The original registered SVG is reused. No labels are invented or redrawn.</p></div><div className="rounded-xl bg-sunk p-3"><p className="text-xs font-bold uppercase text-mute">Question and source reference</p>{activeDiagram?.questionId?<a href={`#/q/${activeDiagram.questionId}`} className="mt-1 block text-sm text-brand">{activeDiagram.questionTitle || activeDiagram.questionId} →</a>:<p className="mt-1 text-sm">{activeDiagram?.answerId || 'Related five-mark answer bank'}</p>}<p className="mt-2 text-xs text-mute">Module {activeDiagram?.module} · BCV755B academic resource collection. A page number is shown only when the source data provides one.</p></div></div>
        <div className="mt-3 flex flex-wrap items-center gap-2"><button className="btn-ghost" onClick={()=>setReferenceVisible((v)=>!v)}>{referenceVisible?<EyeOff size={15}/>:<Eye size={15} />}{referenceVisible?'Hide reference':'Reveal reference'}</button><button className="btn-ghost" onClick={()=>setReferenceVisible(true)}><Maximize2 size={15}/>Show reference</button></div>{activeDiagram&&<DrawingPad diagramId={activeDiagram.id} />}
      </div></div>
    </section>}

    {tab==='relationships' && <section className="mt-5 space-y-4">
      <div className="card grid gap-3 p-4 md:grid-cols-[1fr_170px_190px_auto]"><label className="relative"><Search size={16} className="absolute left-3 top-3 text-mute"/><input value={graphSearch} onChange={(e)=>setGraphSearch(e.target.value)} placeholder="Search connected concepts…" className="h-11 w-full rounded-xl border border-line bg-sunk pl-9 pr-3 text-sm"/></label><select aria-label="Filter relationship module" value={graphModule} onChange={(e)=>setGraphModule(e.target.value)} className="h-11 rounded-xl border border-line bg-sunk px-3 text-sm"><option value="all">All modules</option>{CNR_MODULES.map((item)=><option key={item.number} value={item.number}>Module {item.number}</option>)}</select><select aria-label="Filter relationship type" value={relationshipType} onChange={(e)=>setRelationshipType(e.target.value)} className="h-11 rounded-xl border border-line bg-sunk px-3 text-sm"><option value="all">All relationship types</option>{[...new Set(RELATIONSHIPS.map((edge)=>edge.type))].map((type)=><option key={type} value={type}>{type.replaceAll('-',' ')}</option>)}</select><button className="btn-ghost" onClick={()=>{setGraphSearch('');setGraphModule('all');setRelationshipType('all');setSelectedRelationship(null);}}>Reset</button></div>
      <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex gap-2" role="group" aria-label="Graph presentation"><button className={graphView==='graph'?'btn-primary':'btn-ghost'} onClick={()=>setGraphView('graph')}>Relationship graph</button><button className={graphView==='list'?'btn-primary':'btn-ghost'} onClick={()=>setGraphView('list')}>Accessible list</button></div>{graphView==='graph'&&<div className="flex gap-2" role="group" aria-label="Graph zoom controls"><button className="btn-ghost" onClick={()=>setGraphZoom((z)=>Math.max(.65,+(z-.15).toFixed(2)))} aria-label="Zoom out graph">−</button><span className="self-center text-xs tabular-nums text-mute">{Math.round(graphZoom*100)}%</span><button className="btn-ghost" onClick={()=>setGraphZoom((z)=>Math.min(1.8,+(z+.15).toFixed(2)))} aria-label="Zoom in graph">+</button><button className="btn-ghost" onClick={()=>{setGraphZoom(1);setSelectedGraphNode('');setGraphNodeOffsets({});graphViewportRef.current?.scrollTo({left:0,top:0,behavior:'smooth'});}}>Fit graph</button></div>}</div>
      {graphView==='graph'&&graphEdges.length>0&&<div ref={graphViewportRef} onPointerDown={startGraphPan} onPointerMove={moveGraphPan} onPointerUp={stopGraphPan} onPointerCancel={stopGraphPan} onLostPointerCapture={stopGraphPan} className="card max-h-[72vh] overflow-auto p-3 cursor-grab active:cursor-grabbing" aria-label="Interactive question relationship graph"><svg role="img" aria-label="Knowledge graph connecting syllabus concepts to related concepts and existing questions" viewBox={`0 0 1220 ${Math.max(180,graphEdges.length*118+24)}`} style={{width:'100%',minWidth:'820px',height:'auto',transform:`scale(${graphZoom})`,transformOrigin:'top left'}}>
        {graphEdges.map((edge,index)=>{const y=18+index*118;const question=findRelationshipQuestions(edge)[0];const active=selectedGraphNode===edge.a||selectedGraphNode===edge.b;const muted=!!selectedGraphNode&&!active;const label=(value)=>value.length>37?value.slice(0,34)+'…':value;const aOffset=graphNodeOffsets[`a:${edge.a}`]||{dx:0,dy:0};const bOffset=graphNodeOffsets[`b:${edge.b}`]||{dx:0,dy:0};return <g key={`${edge.a}-${edge.b}`} opacity={muted ? 0.28 : 1}>
          <path d={`M${330+aOffset.dx} ${y+35+aOffset.dy} H${430+bOffset.dx} V${y+35+bOffset.dy} H850`} stroke={active?'#22c5d9':'currentColor'} strokeOpacity={active?1:.35} strokeWidth={active?3:1.8} fill="none"/>
          <g transform={`translate(${aOffset.dx} ${aOffset.dy})`} role="button" tabIndex="0" aria-label={`Select concept ${edge.a}. Drag to reposition`} onPointerDown={(event)=>startGraphNodeDrag(event,`a:${edge.a}`)} onPointerMove={moveGraphNodeDrag} onPointerUp={stopGraphNodeDrag} onPointerCancel={stopGraphNodeDrag} onClick={()=>setSelectedGraphNode(edge.a)} onKeyDown={(event)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();setSelectedGraphNode(edge.a);}}} style={{cursor:'pointer'}}><rect x="12" y={y} width="318" height="70" rx="13" fill={selectedGraphNode===edge.a?'rgba(34,197,217,.2)':'var(--panel, #10243b)'} stroke={selectedGraphNode===edge.a?'#22c5d9':'currentColor'} strokeOpacity=".5"/><text x="28" y={y+19} fill="#22c5d9" fontSize="10" fontWeight="700">MODULE {edge.module} · CONCEPT</text><text x="28" y={y+43} fill="currentColor" fontSize="13" fontWeight="650">{label(edge.a)}</text></g>
          <g transform={`translate(${bOffset.dx} ${bOffset.dy})`} role="button" tabIndex="0" aria-label={`Select concept ${edge.b}. Drag to reposition`} onPointerDown={(event)=>startGraphNodeDrag(event,`b:${edge.b}`)} onPointerMove={moveGraphNodeDrag} onPointerUp={stopGraphNodeDrag} onPointerCancel={stopGraphNodeDrag} onClick={()=>setSelectedGraphNode(edge.b)} onKeyDown={(event)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();setSelectedGraphNode(edge.b);}}} style={{cursor:'pointer'}}><rect x="430" y={y} width="330" height="70" rx="13" fill={selectedGraphNode===edge.b?'rgba(34,197,217,.2)':'var(--panel, #10243b)'} stroke={selectedGraphNode===edge.b?'#22c5d9':'currentColor'} strokeOpacity=".5"/><text x="446" y={y+19} fill="#22c5d9" fontSize="10" fontWeight="700">{edge.type.toUpperCase()}</text><text x="446" y={y+43} fill="currentColor" fontSize="13" fontWeight="650">{label(edge.b)}</text></g>
          {question&&<a href={'#'+question.graphRoute} aria-label={`Open ${question.graphCode}: ${question.graphTitle}`}><rect x="850" y={y} width="350" height="70" rx="13" fill="rgba(34,197,217,.08)" stroke="#22c5d9" strokeOpacity=".7"/><text x="866" y={y+20} fill="#22c5d9" fontSize="10" fontWeight="700">RELATED QUESTION · {question.graphCode}</text><text x="866" y={y+44} fill="currentColor" fontSize="12" fontWeight="650">{label(question.graphTitle)}</text></a>}
          <text x="12" y={y+91} fill="currentColor" opacity=".65" fontSize="10">{edge.reason.length>150?edge.reason.slice(0,147)+'…':edge.reason}</text>
        </g>;})}
      </svg></div>}
      {graphView==='graph'&&selectedGraphEdge&&<aside className="card p-4" aria-live="polite"><p className="eyebrow">Selected relationship · Module {selectedGraphEdge.module}</p><h3 className="mt-1 font-semibold">{selectedGraphEdge.a} ↔ {selectedGraphEdge.b}</h3><p className="mt-2 text-sm leading-6 text-mute">{selectedGraphEdge.reason}</p><div className="mt-3 flex flex-wrap gap-2">{selectedGraphQuestions.map((question)=><a key={question.graphNodeId} href={'#'+question.graphRoute} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-brand hover:bg-sunk">{question.graphCode} · {question.graphTitle}</a>)}</div>{!selectedGraphQuestions.length&&<p className="mt-2 text-xs text-mute">No directly matched question record is registered for this relationship. The graph does not substitute an unrelated module question.</p>}{selectedGraphAnswers.length>0&&<div className="mt-3"><p className="text-xs font-semibold text-mute">Matching authored answers</p>{selectedGraphAnswers.map((answer)=><a key={answer.id} href={`#/learning-memory?answer=${encodeURIComponent(answer.id)}`} className="mt-1 block text-xs font-semibold text-brand hover:underline">{answer.sourceId} · {answer.title} ({answer.marks} marks)</a>)}</div>}{selectedGraphDiagrams.length>0&&<div className="mt-3"><p className="text-xs font-semibold text-mute">Matching registered diagrams</p>{selectedGraphDiagrams.map((diagram)=><button key={diagram.module+diagram.id} onClick={()=>{setDiagramId(diagram.id);setTab('diagrams');}} className="mt-1 block text-xs font-semibold text-brand hover:underline">{diagram.title}</button>)}</div>}</aside>}
      {graphView==='list'&&<div className="grid gap-3 md:grid-cols-2">{graphEdges.map((edge,index)=><article key={edge.a+edge.b} className={selectedRelationship===index?'card border-brand p-4':'card p-4'}><div className="flex items-center justify-between gap-2"><span className="eyebrow">Module {edge.module} · {edge.type.replaceAll('-',' ')}</span><button className="text-xs text-brand" onClick={()=>setSelectedRelationship(index)} aria-pressed={selectedRelationship===index}>Highlight</button></div><div className="mt-3 flex items-center gap-2"><span className="rounded-lg bg-sunk p-2 text-sm font-semibold">{edge.a}</span><ArrowRight size={16} className="shrink-0 text-brand"/><span className="rounded-lg bg-sunk p-2 text-sm font-semibold">{edge.b}</span></div><p className="mt-3 text-sm leading-6 text-mute">{edge.reason}</p><div className="mt-3 flex flex-wrap gap-2">{findRelationshipQuestions(edge).map((question)=><a key={question.id} href={'#'+question.graphRoute} className="text-xs font-semibold text-brand hover:underline">{question.graphCode} · {question.graphTitle}</a>)}</div></article>)}</div>}
      {!graphEdges.length&&<div className="card p-8 text-center text-sm text-mute">No verified relationships match these filters.</div>}
      {graphView==='graph'&&<p className="text-xs text-mute">Select a concept to highlight its connection. Question nodes open the existing answer page. Switch to Accessible list for the full keyboard and screen-reader friendly relationship details.</p>}
    </section>}

    {tab==='library' && <section className="mt-5 space-y-4">
      <div className="card p-4 sm:p-5">
        <p className="eyebrow">Complete source-ordered question index</p>
        <h2 className="mt-1 text-xl font-bold">Every question. Its original paper. Its existing answer.</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-mute">Browse the existing website collections without changing their wording, marks, answer content or source identity. Paper subquestions stay in their original Q-number order; IA alternatives and repeated model-paper questions remain separate.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_220px_170px]">
          <label className="relative"><Search size={16} className="absolute left-3 top-3 text-mute"/><input value={librarySearch} onChange={(e)=>setLibrarySearch(e.target.value)} placeholder="Search every question or topic…" className="h-11 w-full rounded-xl border border-line bg-sunk pl-9 pr-3 text-sm"/></label>
          <select aria-label="Filter question collection" value={librarySource} onChange={(e)=>setLibrarySource(e.target.value)} className="h-11 rounded-xl border border-line bg-sunk px-3 text-sm"><option value="all">All collections</option>{QUESTION_LIBRARY_GROUPS.map((group)=><option key={group.id} value={group.id}>{group.title}</option>)}</select>
          <select aria-label="Filter questions by module" value={libraryModule} onChange={(e)=>setLibraryModule(e.target.value)} className="h-11 rounded-xl border border-line bg-sunk px-3 text-sm"><option value="all">All modules</option>{CNR_MODULES.map((item)=><option key={item.number} value={item.number}>Module {item.number}</option>)}</select>
        </div>
      </div>
      {QUESTION_LIBRARY_GROUPS.filter((group)=>librarySource==='all'||group.id===librarySource).map((group)=>{
        const records=group.records.filter((record)=>(libraryModule==='all'||String(record.module)===libraryModule)&&(!librarySearch||[record.sourceQuestionId,record.question,record.title,record.topic,record.id].filter(Boolean).join(' ').toLowerCase().includes(librarySearch.toLowerCase())));
        if(!records.length)return null;
        return <section key={group.id} className="card overflow-hidden">
          <div className="border-b border-line p-4 sm:p-5"><div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="text-lg font-bold">{group.title}</h3><p className="mt-1 text-sm text-mute">{group.description}</p></div><span className="chip">{records.length} questions shown</span></div><a href={'#'+group.route} className="mt-3 inline-flex text-sm font-semibold text-brand hover:underline">Open original collection and full answers <ArrowRight size={14}/></a></div>
          <ol className="divide-y divide-line">
            {records.map((record,index)=><li key={record.id} className="p-4 sm:px-5">
              <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="eyebrow">{record.sourceQuestionId || record.id}</span><span className="text-xs text-mute">Module {record.module}</span>{record.originalMarks!=null&&<span className="text-xs text-mute">{record.originalMarks} original marks</span>}{record.conceptGroup&&<span className="text-xs text-mute">Related topic group</span>}</div><p className="mt-2 text-sm font-medium leading-6">{record.question}</p>{record.answerSections?.length>0&&<details className="mt-3 rounded-xl border border-line bg-sunk p-3"><summary className="cursor-pointer text-sm font-semibold">Read existing answer ({record.answerSections.length} sections)</summary><div className="mt-3 space-y-4 text-sm leading-6">{record.answerSections.map((section)=><section key={section.id}><h4 className="font-bold">{section.title}</h4><div className="mt-2 space-y-2">{section.blocks?.length>0?<Blocks blocks={section.blocks}/>:null}</div></section>)}</div>{record.reviewReason&&<p className="mt-3 text-xs text-mute">{record.reviewReason}</p>}</details>}{record.answerSections?.length===0&&record.kind==="five-mark-paper"&&<p className="mt-2 text-xs text-mute">No authored answer body is registered yet; open the source bank to see its review status.</p>}{record.source?.category==='supplementary-model-paper'&&<p className="mt-1 text-xs text-mute">Supplementary model-paper source · not an official university-paper collection</p>}{record.repeatGroup&&<p className="mt-1 text-xs font-semibold text-brand">Repeated in the original paper · retained as a separate record</p>}</div><a href={'#'+(record.route||group.route)} className="btn-ghost shrink-0">Open answer <ArrowRight size={14}/></a></div>
            </li>)}
          </ol>
        </section>;
      })}
      <div className="card p-4"><p className="text-sm text-mute">Coverage shows the 70 paper-derived subquestions, 10 core ten-mark answers, IA-1 and IA-2, and the separate 80-record five-mark answer bank (70 paper-derived + 10 core companion answers). The five-mark bank intentionally repeats its 70 source-paper records as a distinct marks-specific learning collection; these are not 70 additional unique questions.</p><a href="#/five-mark-answers" className="mt-2 inline-flex text-sm font-semibold text-brand hover:underline">Open complete five-mark answer bank <ArrowRight size={14}/></a></div>
    </section>}

    {tab==='memory' && <section className="mt-5 space-y-4">
      <div className="card grid gap-3 p-4 sm:grid-cols-[1fr_280px]"><div><p className="eyebrow">Answer memory builder</p><h2 className="text-lg font-bold">Understand · Remember · Recall</h2><p className="mt-1 text-sm text-mute">All supported answer formats are available here: core and additional 10-mark, 2-mark, five-mark, IA-1 and IA-2 answers. Original answer content remains the source of truth.</p><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"><div className="rounded-xl bg-sunk p-3"><b className="block text-xl">{LEARNING_MEMORY_ANSWERS.length}</b><span className="text-xs text-mute">Available answers</span></div><div className="rounded-xl bg-sunk p-3"><b className="block text-xl">{studiedCount}</b><span className="text-xs text-mute">Studied</span></div><div className="rounded-xl bg-sunk p-3"><b className="block text-xl">{rememberedCount}</b><span className="text-xs text-mute">Remembered</span></div><div className="rounded-xl bg-sunk p-3"><b className="block text-xl">{needsRevisionCount}</b><span className="text-xs text-mute">Needs revision</span></div></div></div><label className="relative"><Search size={16} className="absolute left-3 top-3 text-mute"/><input value={answerSearch} onChange={(e)=>setAnswerSearch(e.target.value)} placeholder="Find an existing answer…" className="h-11 w-full rounded-xl border border-line bg-sunk pl-9 pr-3 text-sm"/></label></div>
      <div className="card p-3"><div className="flex flex-wrap gap-2">{LEARNING_MEMORY_ANSWERS.filter((answer)=>!answerSearch||`${answer.sourceId} ${answer.sourceLabel} ${answer.title} ${answer.question}`.toLowerCase().includes(answerSearch.toLowerCase())).map((answer)=><button key={answer.id} onClick={()=>{setAnswerId(answer.id);setRevealed(false);setRecallText('');}} className={answerId===answer.id?'rounded-lg bg-brand px-3 py-2 text-left text-xs font-semibold text-white':'rounded-lg border border-line px-3 py-2 text-left text-xs'}><span className="font-bold">{answer.sourceId}</span> · {answer.title} <span className="text-mute">({answer.marks}m)</span><span className="mt-1 block text-[10px] font-normal opacity-75">{memory[answer.id]?.lastStudied ? `Last studied ${memory[answer.id].lastStudied} · ${memory[answer.id].status || 'in progress'}` : 'Not studied yet'}</span></button>)}</div></div>
      {activeQuestion&&<div className="card p-4 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-2"><div><p className="eyebrow">{activeQuestion.sourceLabel} · Module {activeQuestion.module} · {activeQuestion.marks} marks</p><h3 className="mt-1 text-lg font-bold">{activeQuestion.question}</h3></div><span className="chip">{progress.attempts||0} recall attempts</span></div>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Answer memory mode">{[['understand','Understand'],['remember','Remember'],['recall','Recall']].map(([id,label])=><button key={id} role="tab" aria-selected={memoryMode===id} onClick={()=>{setMemoryMode(id);setRevealed(false);}} className={memoryMode===id?'btn-primary':'btn-ghost'}>{label}</button>)}</div>
        {memoryMode==='understand'&&<div className="reading mt-5 space-y-4">{activeQuestion.sections.map((section)=><section key={section.id}><h4 className="mb-2 text-base font-bold">{section.title}</h4><Blocks blocks={section.blocks||[]}/>{(section.subsections||[]).map((sub)=><div key={sub.title} className="mt-4 border-l-2 border-brand/30 pl-4"><h5 className="mb-2 font-semibold">{sub.title}</h5><Blocks blocks={sub.blocks||[]}/></div>)}</section>)}<p className="border-t border-line pt-3 text-xs text-mute">Source: {activeQuestion.sourceLabel} · <a className="text-brand" href={'#'+activeQuestion.route}>Open original collection</a></p></div>}
        {memoryMode==='remember'&&<div className="mt-5 space-y-3">{outline.map((section,index)=><article key={section.title} className="rounded-xl bg-sunk p-3"><h4 className="font-semibold">{index+1}. {section.title}</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{section.points.map((point,i)=><li key={i}>{point}</li>)}</ul>{section.diagrams.length>0&&<p className="mt-2 text-xs font-semibold text-brand">Diagrams: {section.diagrams.map((id)=>DIAGRAMS[id]?.title||id).join(' · ')}</p>}</article>)}</div>}
        {memoryMode==='recall'&&<div className="mt-5"><p className="text-sm text-mute">Without opening the original answer, reproduce its headings, essential terms, lists and diagram names below.</p><textarea value={recallText} onChange={(e)=>setRecallText(e.target.value)} rows={9} placeholder="Write your recalled answer outline here…" className="mt-3 w-full rounded-xl border border-line bg-sunk p-3 text-sm"/><div className="mt-3 flex flex-wrap gap-2"><button className="btn-primary" onClick={()=>setRevealed(true)} disabled={!recallText.trim()}>Reveal verified outline</button><button className="btn-ghost" onClick={()=>{setRecallText('');setRevealed(false);}}>Clear attempt</button></div>{revealed&&<div className="mt-4 rounded-xl border border-line p-3"><h4 className="font-semibold">Verified memory outline</h4>{outline.map((section)=><p key={section.title} className="mt-2 text-sm"><b>{section.title}</b> — {section.points.slice(0,3).join(' ')}</p>)}<div className="mt-4 flex flex-wrap gap-2"><button className="btn-primary" onClick={()=>assessment('remembered')}><Check size={15}/>Remembered completely</button><button className="btn-ghost" onClick={()=>assessment('partial')}>Remembered partially</button><button className="btn-ghost" onClick={()=>assessment('review')}>Need more revision</button></div></div>}</div>}
        <div className="mt-5 border-t border-line pt-3">
          <p className="mb-2 text-xs text-mute" role="status">{memoryStorageStatus}</p>
          <p className="text-xs text-mute">Status: {progress.status||'Not studied'} · Last studied: {progress.lastStudied||'—'} · Next revision: {progress.nextReview||'—'} · Attempts: {progress.attempts||0} · Difficulty: {progress.difficulty||'standard'}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2"><label className="text-xs font-semibold text-mute">Difficulty <select aria-label="Set answer difficulty" value={progress.difficulty||'standard'} onChange={(event)=>setMemory((current)=>({...current,[answerId]:{...(current[answerId]||{}),difficulty:event.target.value}}))} className="ml-2 rounded-lg border border-line bg-sunk px-2 py-1 text-ink"><option value="easy">Easy</option><option value="standard">Standard</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label><span className="text-xs font-semibold text-mute">Set next revision:</span>{[[0,'Today'],[1,'Tomorrow'],[3,'3 days'],[7,'7 days'],[14,'14 days']].map(([days,label])=><button key={days} type="button" className="btn-ghost" onClick={()=>scheduleRevision(days)}>{label}</button>)}</div>
        </div>
      </div>}
    </section>}

    {tab==='queue'&&<section className="mt-5"><div className="card p-5"><p className="eyebrow">Local revision queue</p><h2 className="text-xl font-bold">Answers due for revision</h2><p className="mt-1 text-sm text-mute">Intervals: 1, 3, 7 and 14 days after a complete recall. Partial recall and difficult answers are scheduled for the next day or today.</p>{queue.length?queue.map((item)=><div key={item.question.id} className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-3"><div><p className="font-semibold">{item.question.sourceId} · {item.question.title}</p><p className="text-xs text-mute">{item.question.sourceLabel} · Due {item.nextReview} · {item.attempts||0} attempts · {item.status}</p></div><button className="btn-primary" onClick={()=>{setAnswerId(item.question.id);setMemoryMode('recall');setTab('memory');setRevealed(false);}}><Brain size={15}/>Recall now</button></div>):<div className="mt-4 rounded-xl bg-sunk p-5 text-center"><CircleHelp size={24} className="mx-auto text-mute"/><p className="mt-2 font-semibold">No answers due right now</p><p className="mt-1 text-sm text-mute">Complete a recall attempt and assess it to schedule revision.</p></div>}</div></section>}
  </main>;
}
