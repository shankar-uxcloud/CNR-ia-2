import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { IA2_METADATA, IA2_QUESTIONS, IA2_QUESTION_GROUPS, IA2_OR_PAIRS, IA2_ANSWER_BANKS, IA2_ANSWER_VARIANT_COUNT, IA2_SOURCE_CATALOG } from '../src/data/internals/ia2/index.js';
import { DRIVE_RESOURCES } from '../src/data/resourceCatalog.js';

const ids = IA2_QUESTIONS.map((question) => question.id);
const originalQuestionTexts = [
  'Explain the principle, working mechanism and applications of air-pollution-control equipment.',
  'What is ozone depletion? Explain its causes, effects and international measures for controlling ozone depletion.',
  'Define biodiversity and explain its three levels—genetic diversity, species diversity and ecosystem diversity. Discuss the ecological, economic, genetic, ethical and aesthetic values of biodiversity.',
  'Explain the major threats to biodiversity, including habitat destruction and fragmentation, pollution, overexploitation, invasive species and climate change. Suggest suitable measures for biodiversity conservation.',
  'Differentiate between in-situ and ex-situ conservation of biodiversity. Explain relevant methods and examples, including national parks, wildlife sanctuaries, biosphere reserves, zoos, botanical gardens, gene banks and cryopreservation.',
  'Explain the carbon, nitrogen, oxygen, phosphorus and water cycles with suitable diagrams. Discuss how biogeochemical cycles help maintain soil fertility, ecosystem productivity and ecological balance.',
  'Define global warming. Explain the greenhouse effect, major greenhouse gases and indicators of global warming.',
  'Explain the major effects of global warming, with suitable examples from India.',
  'Explain global efforts and international agreements for biodiversity conservation and climate action.',
  'Define Environmental Impact Assessment (EIA). Explain its objectives, need and major steps in India.',
];

test('IA-2 metadata and original question paper structure are preserved', () => {
  assert.equal(IA2_METADATA.title, 'INTERNAL ASSESSMENT – II');
  assert.equal(IA2_METADATA.subject, 'BCV755B – Conservation of Natural Resources');
  assert.equal(IA2_METADATA.academicYear, '2026–27 (Odd Semester)');
  assert.equal(IA2_METADATA.yearSemester, 'IV Year / VII Semester');
  assert.equal(IA2_METADATA.date, '04-11-2026');
  assert.equal(IA2_METADATA.duration, '1 Hour');
  assert.equal(IA2_METADATA.maximumMarks, 25);
  assert.equal(IA2_METADATA.instructions, 'Answer any three full questions.');
  assert.deepEqual([...new Set(IA2_QUESTIONS.map((q) => q.questionNo))], [1,2,3,4,5,6]);
  assert.deepEqual(IA2_QUESTIONS.map((q) => q.text), originalQuestionTexts);
  assert.ok(IA2_QUESTIONS.every((q) => q.originalMarks === 5));
  assert.deepEqual(IA2_OR_PAIRS, [[1,2],[3,4],[5,6]]);
  assert.deepEqual(IA2_QUESTION_GROUPS.map((group) => group.label), ['Q1','Q2','Q3','Q4','Q5','Q6']);
});

test('all supplied subquestions are retained: ten records and thirty variants', () => {
  // The prompt's stated count of nine conflicts with its own paper: 1+1+2+2+2+2 = 10.
  assert.equal(IA2_QUESTIONS.length, 10);
  assert.equal(IA2_ANSWER_VARIANT_COUNT, 30);
  assert.deepEqual(IA2_QUESTION_GROUPS.flatMap((group) => group.items.map((item) => item.id)), ids);
  for (const format of ['2','5','10']) {
    assert.deepEqual(Object.keys(IA2_ANSWER_BANKS[format]).sort(), [...ids].sort());
  }
  for (const id of ids) {
    assert.ok(IA2_ANSWER_BANKS['2'][id].text?.trim(), id + ' has a 2-mark answer');
    assert.equal(IA2_ANSWER_BANKS['2'][id].keyPoints.length, 2, id + ' has two scoring points');
    for (const format of ['5','10']) {
      const sections = IA2_ANSWER_BANKS[format][id].sections;
      assert.ok(sections.length >= 3, id + ' has structured ' + format + '-mark sections');
      assert.ok(sections.every((section) => section.blocks.length > 0), id + ' has non-empty ' + format + '-mark sections');
      assert.ok(!sections.some((section) => section.blocks.some((block) => block.type === 'section')), id + ' uses only supported shared answer block types');
    }
  }
});

test('all question records map to the requested modules and five-mark original allocation', () => {
  assert.deepEqual(IA2_QUESTIONS.map((q) => q.module), [3,3,4,4,4,4,5,5,5,5]);
  assert.ok(IA2_QUESTIONS.every((q) => q.originalMarks === 5));
});

test('source coverage is visible and gaps are not silently attributed to PDFs', () => {
  const statuses = new Set(IA2_QUESTIONS.map((q) => q.sourceCoverage));
  assert.deepEqual([...statuses].sort(), ['PARTIAL','SUPPLEMENTARY','SUPPORTED']);
  assert.equal(IA2_QUESTIONS.find((q) => q.id === 'ia2-q4b').sourceCoverage, 'SUPPLEMENTARY');
  assert.equal(IA2_QUESTIONS.find((q) => q.id === 'ia2-q5b').sourceCoverage, 'PARTIAL');
  assert.equal(IA2_QUESTIONS.find((q) => q.id === 'ia2-q6a').sourceCoverage, 'PARTIAL');
  assert.equal(IA2_QUESTIONS.find((q) => q.id === 'ia2-q6b').sourceCoverage, 'PARTIAL');
});

test('module resources point to existing Resource Vault entries', () => {
  const resourceIds = new Set(DRIVE_RESOURCES.map((resource) => resource.id));
  for (const module of [3,4,5]) {
    const source = IA2_SOURCE_CATALOG['module' + module];
    assert.ok(source.pdf, 'Module ' + module + ' PDF resource is catalogued');
    assert.ok(source.presentation, 'Module ' + module + ' presentation is catalogued');
    assert.ok(resourceIds.has(source.pdf.id));
    assert.ok(resourceIds.has(source.presentation.id));
  }
});

test('route, sidebar, source links, navigation, filters, bookmarks and copy are integrated', async () => {
  const [app, shell, page, css, diagrams, ia1Page, ia1Data, ia1Tests, internalsPage] = await Promise.all([
    readFile(new URL('../src/App.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/components/Shell.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/IA2.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/IA2.css', import.meta.url), 'utf8'),
    readFile(new URL('../src/diagrams/index.js', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/IA1.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/data/internals/ia1.js', import.meta.url), 'utf8'),
    readFile(new URL('./internals.test.js', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/Internals.jsx', import.meta.url), 'utf8'),
  ]);
  assert.match(app, /path === '\/internals\/ia-2'/);
  assert.match(app, /path === '\/internals\/ia-1'/);
  assert.match(ia1Page, /IA1_QUESTIONS/);
  assert.match(ia1Data, /IA1_GROUPS/);
  assert.match(ia1Tests, /IA-1 metadata/);
  assert.match(internalsPage, /route: '\/internals\/ia-2'/);
  assert.match(internalsPage, /Internal Assessment 3/);
  assert.match(internalsPage, /Coming soon/);
  assert.match(app, /path === '\/internals'/);
  assert.match(shell, /to: '\/internals\/ia-2', label: 'IA-2 · BCV755B'/);
  assert.match(page, /HorizontalQuestionNavigator/);
  assert.match(page, /hashRoute="\/internals\/ia-2"/);
  assert.match(page, /toggleBookmark/);
  assert.match(page, /copyText/);
  assert.match(page, /moduleFilter/);
  assert.match(page, /coverageFilter/);
  assert.match(page, /getIA2ResourceHref/);
  assert.match(page, /IA2_FULL_NOTES_AVAILABILITY/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /var\(--cyber-accent\)/);
  assert.match(css, /data-ui-mode='glass'/);
  for (const diagramId of ['esp','cyclone','baghouse','scrubber','ozone','conservation','carbon','nitrogen','oxygen','phosphorus','water','greenhouse','eia']) {
    assert.match(diagrams, new RegExp('\\b' + diagramId + ':'));
  }
});
