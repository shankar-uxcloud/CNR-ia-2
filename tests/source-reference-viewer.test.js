import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPdfViewerUrl, normalizePdfReferences } from '../src/lib/sourceReference.js';
import { getAnswerSourceReferences, getCoreAnswerSourceReferences } from '../src/data/answerSourceReferences.js';

test('normalizes one verified repository PDF and retains its page', () => {
  const refs = normalizePdfReferences([{ title: 'Module 2', repositoryPath: 'resources/notes/module-2/Module 2.pdf', page: 12 }]);
  assert.equal(refs.length, 1);
  assert.equal(refs[0].page, 12);
  assert.equal(refs[0].title, 'Module 2');
});

test('supports multiple references and ignores invalid or external paths', () => {
  const refs = normalizePdfReferences([
    { repositoryPath: 'resources/notes/module-1/one.pdf' },
    { repositoryPath: 'resources/notes/module-2/two.pdf' },
    { repositoryPath: 'https://example.com/file.pdf' },
    { repositoryPath: 'resources/../private.pdf' },
    { repositoryPath: 'resources/file.docx' },
  ]);
  assert.equal(refs.length, 2);
});

test('handles missing page metadata without inventing a page', () => {
  const [ref] = normalizePdfReferences([{ repositoryPath: 'resources/notes/module-1/one.pdf' }]);
  assert.equal(ref.page, null);
  assert.match(getPdfViewerUrl(ref, { fitWidth: true, baseUrl: '/CNR-ia-2/', baseURI: 'https://example.test/' }), /#page=1&zoom=page-width$/);
});

test('builds GitHub Pages-safe page, zoom and fit-width URLs', () => {
  const [ref] = normalizePdfReferences([{ repositoryPath: 'resources/notes/module 1/notes.pdf' }]);
  const url = getPdfViewerUrl(ref, { page: 7, zoom: 130, baseUrl: '/CNR-ia-2/', baseURI: 'https://shankar-uxcloud.github.io/' });
  assert.equal(url, 'https://shankar-uxcloud.github.io/CNR-ia-2/resources/notes/module%201/notes.pdf#page=7&zoom=130');
  const fit = getPdfViewerUrl(ref, { page: 3, fitWidth: true, baseUrl: '/CNR-ia-2/', baseURI: 'https://shankar-uxcloud.github.io/' });
  assert.match(fit, /#page=3&zoom=page-width$/);
});

test('rejects unsafe PDF paths and clamps zoom', () => {
  assert.equal(getPdfViewerUrl({ repositoryPath: '../secret.pdf' }), null);
  const [ref] = normalizePdfReferences([{ repositoryPath: 'resources/source.pdf' }]);
  assert.match(getPdfViewerUrl(ref, { zoom: 999 }), /zoom=200$/);
});

test('service worker caches iframe PDF navigations as runtime assets for offline use', async () => {
  const worker = await readFile(new URL('../src/pwa/sw.js', import.meta.url), 'utf8');
  assert.match(worker, /request\.mode === 'navigate' && request\.destination !== 'iframe'/);
  assert.match(worker, /const cached = await cache\.match\(request\)/);
  assert.match(worker, /await cache\.put\(request, response\.clone\(\)\)/);
});

test('maps core answers to their catalogued module PDF without inventing a page', () => {
  const refs = getCoreAnswerSourceReferences({
    module: 3,
    answer: { source: { doc: 'Module 3 notes (original DOCX)', refs: ['Module 3 – Q7'] } },
  });
  assert.equal(refs.length, 2);
  assert.equal(refs[0].repositoryPath, 'resources/notes/module-3/BCV755B Module 3.pdf');
  assert.equal(refs[1].repositoryPath, 'resources/notes/BCV755B Full Notes.pdf');
  assert.equal(refs[1].page, 23);
  assert.match(refs[1].description, /pages 23–31/);
  assert.equal(refs[0].module, 3);
  assert.equal(refs[0].page, null);
  assert.match(refs[0].description, /exact PDF page have not been independently verified/);
});

test('maps recorded solved-bank source pages to the original question-bank PDF', () => {
  const refs = getAnswerSourceReferences({
    module: 2,
    sourcePages: [1, 2],
    sourceQuestionId: 'studocu-m2-q01',
    examRefs: ['MQP 2021'],
  });
  assert.equal(refs.length, 4);
  assert.equal(refs[0].repositoryPath, 'resources/notes/module-2/BCV755B Module 2.pdf');
  assert.equal(refs[0].page, null);
  assert.equal(refs[1].repositoryPath, 'resources/notes/BCV755B Full Notes.pdf');
  assert.equal(refs[1].page, 14);
  assert.equal(refs[2].repositoryPath, 'resources/[studocu.com] - CNR BCV755B Question Bank.pdf');
  assert.equal(refs[2].page, 1);
  assert.equal(refs[3].page, 2);
});

test('links paper-derived answers to their original paper without borrowing notes pages', () => {
  const refs = getAnswerSourceReferences({
    module: 4,
    source: {
      title: 'June / July 2026 paper',
      file: 'resources/question-papers/June-July 2026.pdf',
    },
    sourceQuestionId: 'Q7(a)',
    sourcePages: [8],
  });
  assert.equal(refs.length, 4);
  assert.equal(refs[2].repositoryPath, 'resources/[studocu.com] - CNR BCV755B Question Bank.pdf');
  assert.equal(refs[2].page, 8);
  assert.equal(refs[3].repositoryPath, 'resources/question-papers/June-July 2026.pdf');
  assert.equal(refs[3].page, null);
});

test('wires source comparison into core, five-mark and solved-question answer pages', async () => {
  const [core, five, solved] = await Promise.all([
    readFile(new URL('../src/pages/Answer.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/FiveMarkAnswers.jsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/SolvedQuestionBank.jsx', import.meta.url), 'utf8'),
  ]);
  assert.match(core, /getCoreAnswerSourceReferences\(q\)/);
  assert.match(five, /getAnswerSourceReferences\(/);
  assert.match(solved, /sourcePages:\s*question\.sourcePages/);
  assert.equal([core, five, solved].every((source) => source.includes('SourceReferenceViewer')), true);
});
