import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const modules = [1, 2, 3, 4, 5].map((n) => read(`./answers5/module${n}.js`));
const registry = read('../diagrams/index.js');
const frame = read('../components/DiagramFrame.jsx');
const kit = read('../diagrams/kit.jsx');
const bankPage = read('../pages/SolvedQuestionBank.jsx');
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

test('diagrammatic answer mode places diagrams before the written explanation without replacing it', () => {
  assert.match(bankPage, /Diagram-first view/);
  assert.match(bankPage, /section\.blocks\.filter\(\(block\) => block\.type === 'diagram'\)/);
  assert.match(bankPage, /section\.blocks\.filter\(\(block\) => block\.type !== 'diagram'\)/);
  assert.match(bankPage, /<Blocks blocks=\{section\.blocks\} \/>/);
});

test('Indian EIA diagram distinguishes Category B screening and conditional public consultation', () => {
  const climate = read('../diagrams/ModuleConcepts.jsx');
  assert.match(climate, /Screening/);
  assert.match(climate, /Category B proposals only/);
  assert.match(climate, /Public consultation/);
  assert.match(climate, /Where applicable/);
  assert.match(climate, /Environmental Management Plan/);
});
