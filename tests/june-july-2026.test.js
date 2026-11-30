import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = readFileSync(new URL('../src/data/juneJuly2026.js', import.meta.url), 'utf8');
const page = readFileSync(new URL('../src/pages/JuneJuly2026.jsx', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8');
const shell = readFileSync(new URL('../src/components/Shell.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/pages/JuneJuly2026.css', import.meta.url), 'utf8');

test('June/July 2026 paper includes all five modules and all 20 independently answered subquestions', () => {
  assert.equal((data.match(/answer\('q\d+[ab]'/g) || []).length, 20);
  for (let n = 1; n <= 10; n++) {
    assert.ok(data.includes(`Q${n}(`), `missing question ${n}`);
    assert.ok(data.includes(`q${n}a`) && data.includes(`q${n}b`), `missing subquestion for ${n}`);
  }
  for (let n = 1; n <= 5; n++) assert.ok(data.includes(`{ id: ${n}, title:`), `missing module ${n}`);
});

test('source references use the supplied notes and identify the Q9-Q10 module correction', () => {
  assert.ok(data.includes('BCV755B Full Notes, PDF pp.'));
  assert.ok(data.includes('do not provide a detailed thermal-plant case study'));
  assert.ok(page.includes('notes explicitly label the corresponding global-warming/EIA syllabus as Module 5'));
});

test('study tools persist progress, bookmarks and reading size and provide search and print', () => {
  for (const marker of ['BOOKMARK_KEY','COMPLETE_KEY','FONT_KEY','localStorage.setItem','setSearch','Print answer','Print paper + answers','scrollIntoView']) assert.ok(page.includes(marker), 'missing feature: '+marker);
});

test('page is routed and appears in the primary navigation', () => {
  assert.ok(app.includes('/question-papers/june-july-2026'));
  assert.ok(shell.includes('June/July 2026 Question Paper'));
});

test('responsive and print styles are present', () => {
  for (const marker of ['@media(max-width:700px)','@media(max-width:380px)','@media print','break-inside:avoid','max-width:680px']) assert.ok(styles.includes(marker), 'missing style: '+marker);
});


test('paper transcription preserves the printed Q9-Q10 heading and original phrasing', () => {
  assert.ok(data.includes("paperHeading: 'Module - 3 (as printed on page 2)'"));
  assert.ok(page.includes('Study mapping: Module {group.module}'));
  assert.ok(data.includes('Explain brief the various problems and solution of it.'));
  assert.ok(data.includes('Briefly discuss : i) Forest and Lotic Ecosystem ii Biotic and Abiotic components.'));
});

test('expand and collapse all operate on the currently visible answers', () => {
  assert.ok(page.includes('visible.every((item) => collapsed.includes(item.id))'));
  assert.ok(page.includes('visible.map((item) => item.id)'));
});

test('academic diagrams identify source PDF pages and disclose when no figure number is printed', () => {
  for (const marker of ['PDF p. 17','PDF p. 27','PDF pp. 45–46','PDF pp. 47–50','no numbered source figure']) {
    assert.ok(page.includes(marker), 'missing diagram provenance: '+marker);
  }
});

test('June/July navigator is generated from the separate twenty-answer examination collection', () => {
  assert.ok(page.includes('<HorizontalQuestionNavigator groups={questionNavigatorGroups}'));
  assert.ok(page.includes('hashRoute="/question-papers/june-july-2026"'));
  assert.ok(page.includes("EXAM_ANSWERS.filter((item) => item.question.startsWith('Q' + number + '('))"));
  assert.ok(page.includes('onNavigate={handleQuestionNavigatorNavigate}'));
  assert.ok(page.includes('observationKey={moduleFilter + \' :\' + search}') || page.includes("observationKey={moduleFilter + ':' + search}"));
  assert.equal([...data.matchAll(/answer\('q\d+[ab]'/g)].length,20);
});
