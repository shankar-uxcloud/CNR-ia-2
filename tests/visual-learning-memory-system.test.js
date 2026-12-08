import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FIVE_MARK_SOURCE_QUESTIONS } from '../src/data/fiveMarkQuestionSources.js';
import { FIVE_MARK_BANK } from '../src/data/fiveMarkBank.js';
import { FIVE_MARK_PAPER_BANK } from '../src/data/fiveMarkPaperBank.js';
import { QUESTIONS } from '../src/data/questions.js';
import { IA1_QUESTIONS } from '../src/data/internals/ia1.js';
import { IA2_QUESTIONS } from '../src/data/internals/ia2/index.js';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const page = read('src/pages/LearningMemorySystem.jsx');
const app = read('src/App.jsx');
const shell = read('src/components/Shell.jsx');
const answer = read('src/pages/Answer.jsx');
const syllabus = read('src/data/cnrAcademic.js');
const diagrams = read('src/diagrams/index.js');
const answerBank = read('src/data/answers5/index.js');

test('integrated learning system uses the existing five-module syllabus and answer banks', () => {
  assert.match(page, /CNR_MODULES, getModuleDiagrams/);
  assert.match(syllabus, /export const CNR_MODULES = \[/);
  for (const module of ['FIVE_MARK_MODULE_1_ANSWERS','FIVE_MARK_MODULE_2_ANSWERS','FIVE_MARK_MODULE_3_ANSWERS','FIVE_MARK_MODULE_4_ANSWERS','FIVE_MARK_MODULE_5_ANSWERS']) {
    assert.match(page, new RegExp(module));
    assert.match(answerBank, new RegExp(module));
  }
  assert.match(page, /CNR_MODULES\.map/);
});

test('the four requested workspaces and revision queue are routed and discoverable', () => {
  for (const tab of ['mindmaps','diagrams','relationships','memory','queue']) assert.ok(page.includes(`'${tab}'`));
  assert.match(app, /path === '\/learning-memory'/);
  assert.match(shell, /to: '\/learning-memory'/);
  assert.match(answer, /learning-memory\?answer=/);
});

test('diagram studio reuses registered diagram assets and existing diagram viewer', () => {
  assert.match(page, /DIAGRAMS/);
  assert.match(page, /getModuleDiagrams/);
  assert.match(page, /<DiagramFrame/);
  assert.match(page, /data-learning-diagram/);
  assert.match(diagrams, /soilFoodSecurity/);
  assert.match(diagrams, /landUsePlanning/);
  assert.match(diagrams, /basinImbalance/);
  assert.match(diagrams, /waterDistribution/);
  assert.match(diagrams, /riverLinking/);
  assert.match(diagrams, /seawaterIngress/);
});

test('drawing practice supports pointer input, undo, redo, local save and download', () => {
  for (const feature of ['onPointerDown={start}','onPointerMove={move}','Undo','Redo','Save locally','Download','toDataURL']) assert.ok(page.includes(feature), feature);
  assert.match(page, /readDrawingRecords/);
  assert.match(page, /writeDrawingRecord/);
});

test('relationship explorer uses explicitly justified syllabus connections and real question IDs', () => {
  assert.match(page, /const RELATIONSHIPS = \[/);
  assert.match(page, /reason:/);
  assert.match(page, /QUESTIONS\.filter/);
  assert.match(page, /Accessible list/);
  assert.match(page, /graphModule/);
  assert.match(page, /relationshipType/);
  assert.match(page, /graphSearch/);
});

test('answer memory reads existing answer sections without replacing their source content', () => {
  assert.match(page, /LEARNING_MEMORY_ANSWERS/);
  assert.match(page, /activeQuestion\.sections/);
  assert.match(page, /<Blocks blocks=/);
  assert.match(page, /Remembered completely/);
  assert.match(page, /Remembered partially/);
  assert.match(page, /Need more revision/);
  assert.match(page, /nextReview/);
  assert.match(page, /lastStudied/);
  assert.match(page, /attempts/);
  assert.match(page, /INTERVALS = \[1, 3, 7, 14\]/);
});

test('memory data uses a separate versioned local key and leaves existing study storage untouched', () => {
  assert.match(page, /cnr-learning-memory-v1/);
  assert.match(page, /JSON\.parse\(localStorage\.getItem/);
  const study = read('src/lib/study.jsx');
  assert.match(study, /const KEY = 'vtu-examprep-v1'/);
});

test('mind map zoom controls use a declared component state', () => {
  assert.match(page, /const \[mapZoom, setMapZoom\] = useState\(1\)/);
  assert.match(page, /zoom=\{mapZoom\}/);
  assert.match(page, /setMapZoom\(\.75\)/);
});

test('relationship explorer renders an interactive SVG concept-to-question graph', () => {
  assert.match(page, /aria-label="Interactive question relationship graph"/);
  assert.match(page, /Knowledge graph connecting syllabus concepts/);
  assert.match(page, /Select concept/);
  assert.match(page, /Zoom in graph/);
  assert.match(page, /Fit graph/);
  assert.match(page, /RELATED QUESTION/);
  assert.match(page, /graphView==='list'/);
  assert.match(page, /findRelationshipQuestions\(edge\)/);
  assert.match(page, /question\.graphRoute/);
});

test('complete question library preserves all source collections and original sequence', () => {
  assert.equal(FIVE_MARK_SOURCE_QUESTIONS.length, 70);
  assert.equal(FIVE_MARK_PAPER_BANK.length, 70);
  assert.equal(FIVE_MARK_BANK.length, 10);
  assert.equal(FIVE_MARK_PAPER_BANK.length + FIVE_MARK_BANK.length, 80);
  assert.equal(QUESTIONS.length, 10);
  assert.equal(QUESTIONS.length + IA1_QUESTIONS.length + IA2_QUESTIONS.length + FIVE_MARK_SOURCE_QUESTIONS.length + FIVE_MARK_PAPER_BANK.length + FIVE_MARK_BANK.length, 180);
  assert.equal(FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('December 2025 / January 2026')).length, 20);
  assert.equal(FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('June / July 2026')).length, 20);
  assert.equal(FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.source.title.includes('21CV654')).length, 30);
  assert.deepEqual(FIVE_MARK_SOURCE_QUESTIONS.slice(0, 6).map((item) => item.sourceQuestionId), ['Q1(a)', 'Q1(b)', 'Q2(a)', 'Q2(b)', 'Q3(a)', 'Q3(b)']);
  assert.equal(FIVE_MARK_SOURCE_QUESTIONS.filter((item) => item.repeatGroup === '21cv654-zoological-garden-repeat').length, 2);
  assert.ok(IA1_QUESTIONS.length > 0);
  assert.equal(IA2_QUESTIONS.length, 10);
  for (const source of ['dec-jan-2026','june-july-2026','21cv654','five-mark-answer-bank','core-study-bank','ia-1','ia-2']) assert.match(page, new RegExp("id: '" + source + "'"));
  assert.match(page, /Complete Q&A Library/);
  assert.match(page, /FIVE_MARK_PAPER_BANK/);
  assert.match(page, /FIVE_MARK_BANK/);
  assert.match(page, /Read existing answer/);
  assert.match(page, /Open answer/);
  assert.match(page, /Open complete five-mark answer bank/);
});

test('Visual Learning Studio exposes the same complete 180-entry question collection', () => {
  const visualStudio = read('src/pages/VisualStudio.jsx');
  for (const source of [
    'FIVE_MARK_SOURCE_QUESTIONS',
    'FIVE_MARK_PAPER_BANK',
    'FIVE_MARK_BANK',
    'IA1_QUESTIONS',
    'IA2_QUESTIONS',
    'QUESTIONS',
  ]) assert.match(visualStudio, new RegExp(source));
  for (const group of [
    'dec-jan-2026',
    'june-july-2026',
    '21cv654',
    'core',
    'ia-1',
    'ia-2',
    'five-mark-bank',
  ]) assert.match(visualStudio, new RegExp("id: '" + group + "'"));
  assert.match(visualStudio, /VISUAL_STUDIO_QUESTION_RECORDS = VISUAL_STUDIO_QUESTION_GROUPS\.flatMap/);
  assert.match(visualStudio, /All 180 Questions & Answers/);
  assert.match(visualStudio, /librarySearch/);
  assert.match(visualStudio, /libraryGroup/);
  assert.match(visualStudio, /Open answer \/ source/);
  assert.match(visualStudio, /answerSections: item\.answer/);
  assert.match(visualStudio, /Read existing answer/);
  assert.match(visualStudio, /<Blocks blocks=/);
  assert.match(visualStudio, /70 five-mark paper-derived records intentionally repeat/);
});

test('diagram viewer and drawing practice stay bounded by their responsive cards', () => {
  assert.match(page, /grid min-w-0 gap-4 lg:grid-cols-\[minmax\(0,260px\)_minmax\(0,1fr\)\]/);
  assert.match(page, /overflow-x-hidden overflow-y-auto/);
  assert.match(page, /max-h-\[min\(72vh,760px\)\].*overflow-auto/);
  assert.match(page, /width:\`\$\{diagramZoom\*100\}%\`/);
  assert.match(page, /max-w-full rounded-xl border border-dashed border-line bg-white touch-none/);
  assert.match(page, /aspectRatio: '24 \/ 13'/);
  assert.match(page, /getBoundingClientRect\(\)/);
  assert.match(page, /canvasRef\.current\.width \/ rect\.width/);
  assert.match(page, /writeDrawingRecord\(window\.localStorage/);
});

test('mind map zoom state is declared and referenced consistently', () => {
  assert.match(page, /const \[mapZoom, setMapZoom\] = useState\(1\)/);
  assert.match(page, /zoom=\{mapZoom\}/);
  assert.match(page, /setMapZoom\(\.75\)/);
  assert.equal((page.match(/const \[mapZoom, setMapZoom\] = useState\(1\)/g) || []).length, 1);
});

test('mind map supports mouse panning and persists per-topic revision completion', () => {
  assert.ok(page.includes('const startPan = (event)'));
  assert.ok(page.includes('const movePan = (event)'));
  assert.match(page, /cnr-learning-topic-progress-v1/);
  assert.match(page, /Mark topic as revised/);
  assert.match(page, /completedTopics/);
});

test('diagram practice provides a side-by-side reference comparison', () => {
  assert.match(page, /Compare side-by-side/);
  assert.match(page, /Verified reference/);
  assert.match(page, /Your practice drawing/);
});

test('memory progress migrates legacy answer IDs and allows per-answer review scheduling', () => {
  assert.match(page, /core10:/);
  assert.match(page, /scheduleRevision/);
  assert.match(page, /Set next revision/);
  assert.ok(page.includes('LEARNING_MEMORY_ANSWERS.some'));
});


test('learning memory uses bounded multi-diagram persistence and visible quota feedback', () => {
  assert.match(page, /readDrawingRecords/);
  assert.match(page, /writeDrawingRecord/);
  assert.match(page, /Device storage is unavailable or full/);
  assert.match(page, /serializeMemoryWithFallback/);
  assert.match(page, /memoryStorageStatus/);
});
test('relationship and mind-map topic panels expose only curated exact matches', () => {
  assert.match(page, /topicRelationships/);
  assert.match(page, /topicRelatedQuestions/);
  assert.match(page, /selectedGraphQuestions/);
  assert.match(page, /no question is guessed from the module alone/i);
  assert.match(page, /No directly matched question record is registered/);
});
test('graph viewport supports pointer panning and fit-to-screen reset', () => {
  assert.match(page, /startGraphPan/);
  assert.match(page, /moveGraphPan/);
  assert.match(page, /graphViewportRef\.current\?\.scrollTo/);
});
test('answer memory offers a manual difficulty override and visible persistence status', () => {
  assert.match(page, /Set answer difficulty/);
  assert.match(page, /memoryStorageStatus/);
});

test('mind-map secondary branches are derived only from curated syllabus relationships', () => {
  assert.match(page, /secondaryTopics = RELATIONSHIPS\.filter/);
  assert.match(page, /↳ \{secondaryTopics\.slice\(0,2\)\.join/);
});
test('drawing restore tolerates unavailable browser storage', () => {
  assert.match(page, /let hasSavedDrawing = false/);
  assert.match(page, /catch \{ \/\* storage can be disabled \*\/ \}/);
});

test('every existing answer diagram can open its matching Diagram Learning Studio entry', () => {
  const diagramFrame = read('src/components/DiagramFrame.jsx');
  assert.match(diagramFrame, /learning-memory\?diagram=\$\{encodeURIComponent\(id\)\}/);
  assert.match(page, /new URLSearchParams\(window\.location\.hash\.split\('\?'\)\[1\]/);
  assert.match(page, /DIAGRAM_ENTRIES\.some\(\(item\) => item\.id === requested\)/);
});

test('relationship graph nodes can be dragged and their connectors follow them', () => {
  assert.match(page, /startGraphNodeDrag/);
  assert.match(page, /moveGraphNodeDrag/);
  assert.match(page, /Drag to reposition/);
  assert.match(page, /aOffset\.dx/);
  assert.match(page, /bOffset\.dy/);
});
test('selected graph concepts connect to matching answer records and registered diagrams', () => {
  assert.match(page, /selectedGraphAnswers/);
  assert.match(page, /selectedGraphDiagrams/);
  assert.match(page, /learning-memory\?answer=\$\{encodeURIComponent\(answer\.id\)\}/);
  assert.match(page, /topicRelatedDiagrams/);
});

test('diagram viewport supports pointer drag-pan', () => {
  assert.match(page, /startDiagramPan/);
  assert.match(page, /moveDiagramPan/);
  assert.match(page, /diagramViewportRef/);
  assert.match(page, /Diagram pan and zoom viewport/);
});
test('answer memory picker shows last-studied status for each answer record', () => {
  assert.match(page, /Last studied \$\{memory\[answer\.id\]\.lastStudied\}/);
  assert.match(page, /Not studied yet/);
});

test('relationship explorer indexes all authored answer formats through the unified memory catalogue', () => {
  assert.match(page, /RELATIONSHIP_QUESTION_NODES = LEARNING_MEMORY_ANSWERS\.map/);
  assert.match(page, /graphRoute: item\.route/);
  assert.match(page, /graphSourceId/);
  assert.match(page, /item\.sections\.flatMap/);
  assert.match(page, /selectedGraphAnswers/);
});
