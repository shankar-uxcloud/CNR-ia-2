import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { getPdfViewerUrl, normalizePdfReferences } from '../src/lib/sourceReference.js';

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
