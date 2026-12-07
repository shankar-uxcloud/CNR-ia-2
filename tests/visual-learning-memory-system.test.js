import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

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
  assert.match(page, /cnr-diagram-practice-v1/);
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
  assert.match(page, /activeQuestion\.answer\.sections/);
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
  assert.match(page, /href={`#\/q\/\$\{question\.id\}`}/);
});
