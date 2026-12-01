import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const modules = [1, 2, 3, 4, 5].map((n) => read(`./answers5/module${n}.js`));
const registry = read('../diagrams/index.js');
const frame = read('../components/DiagramFrame.jsx');
const kit = read('../diagrams/kit.jsx');
const bankPage = read('../pages/SolvedQuestionBank.jsx');
const conceptMap = read('../components/QuestionConceptMap.jsx');
const globalCss = read('../styles/global.css');

const idsByModule = modules.map((source) => [...source.matchAll(/diagram\(['"]([^'"]+)['"]/g)].map((match) => match[1]));
const usedIds = [...new Set(idsByModule.flat())];
const registeredIds = [...registry.matchAll(/^\s{2}([A-Za-z]\w*): \{ title:/gm)].map((match) => match[1]);

test('all diagram references in the five Premium Solved Question Bank modules resolve', () => {
  assert.equal(idsByModule.length, 5);
  for (const [index, ids] of idsByModule.entries()) {
    assert.ok(ids.length > 0, `Module ${index + 1} should retain topic-specific diagrams`);
    for (const id of ids) assert.ok(registeredIds.includes(id), `Unregistered diagram ${id} in Module ${index + 1}`);
  }
  assert.equal(usedIds.length, 27);
});

test('module-wise diagram coverage includes the audited academic topics', () => {
  const required = [
    ['landUseClassification', 'deforestationImpacts', 'soilErosion', 'soilFoodSecurity', 'landUsePlanning'],
    ['watershedManagement', 'rainwaterRecharge', 'water', 'riverLinking', 'seawaterIngress'],
    ['airPollutionSources', 'airPollutionImpacts', 'esp', 'cyclone', 'baghouse', 'scrubber', 'ozone'],
    ['biodiversityLevels', 'biodiversityValues', 'biodiversityThreats', 'foodWeb', 'conservation'],
    ['greenhouse', 'climateImpacts', 'eiaNotification'],
  ];
  required.forEach((expected, index) => {
    for (const id of expected) assert.ok(idsByModule[index].includes(id), `Missing ${id} from Module ${index + 1}`);
  });
});

test('SVG primitives expose accessible title and description and the viewer supports responsive print and zoom', () => {
  assert.match(frame, /<title id=\{titleId\}>/);
  assert.match(frame, /<desc id=\{descriptionId\}>/);
  assert.match(frame, /aria-describedby=\{uid \+ '-caption'\}/);
  assert.match(frame, /window\.print\(\)/);
  assert.match(frame, /setZoom\(true\)/);
  assert.doesNotMatch(frame, /min-w-\[600px\]/);
  assert.match(globalCss, /\.dg \{ width: 100%; height: auto; display: block; \}/);
});

test('Premium Solved Question Bank keeps written modes and renders complete answer-derived concept maps', () => {
  assert.match(bankPage, /presentation === 'original'/);
  assert.match(bankPage, /presentation === 'structured'/);
  assert.match(bankPage, /presentation === 'diagrammatic'/);
  assert.match(bankPage, /QuestionConceptMap question=/);
  assert.match(conceptMap, /buildConceptBranches/);
  assert.match(conceptMap, /ArrowDown/);
  assert.match(conceptMap, /grid-cols-1 items-start gap-4 md:grid-cols-2/);
  assert.match(conceptMap, /bg-\\[#061426\\]/);
  assert.match(conceptMap, /downloadSvg/);
  assert.match(conceptMap, /How to Draw in VTU Exam/);
  assert.match(bankPage, /<Blocks blocks=\\{section\\.blocks\\} \\/>/);
});

test('Indian EIA diagram distinguishes Category B screening and conditional public consultation', () => {
  const climate = read('../diagrams/ModuleConcepts.jsx');
  assert.match(climate, /Screening/);
  assert.match(climate, /Category B proposals only/);
  assert.match(climate, /Public consultation/);
  assert.match(climate, /Where applicable/);
  assert.match(climate, /Environmental Management Plan/);
});
