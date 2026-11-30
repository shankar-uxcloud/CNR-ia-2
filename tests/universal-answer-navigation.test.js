import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('shared answer navigation discovers rendered headings instead of maintaining per-answer heading lists', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  assert.match(component, /querySelectorAll/);
  assert.match(component, /MutationObserver/);
  assert.match(component, /IntersectionObserver/);
  assert.match(component, /slugify/);
  assert.match(component, /used\\.has\\(id\\)/);
  assert.match(component, /items\\.length > 0/);
  assert.match(component, /aria-label=\\{label\\}/);
});

test('reading progress is measured against the answer root and updated without scroll-driven React state', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  assert.match(component, /getBoundingClientRect\\(\\)/);
  assert.match(component, /rect\\.height - window\\.innerHeight/);
  assert.match(component, /requestAnimationFrame/);
  assert.match(component, /aria-valuenow/);
  assert.match(component, /progressRef\\.current\\.style\\.width/);
  assert.match(component, /percentRef\\.current\\.textContent/);
  assert.match(component, /removeEventListener\\('scroll'/);
  assert.match(component, /cancelAnimationFrame/);
});

test('section navigation supports keyboard buttons, reduced motion, sticky offsets and browser history', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  const css = read('src/components/UniversalAnswerNavigation.css');
  assert.match(component, /navigate\\(item\\)/);
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /pushState/);
  assert.match(component, /popstate/);
  assert.match(css, /scroll-margin-top/);
  assert.match(css, /focus/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test('core answer page uses the shared navigation for every selected 2, 5 and 10 mark format', () => {
  const page = read('src/pages/Answer.jsx');
  assert.match(page, /UniversalAnswerNavigation/);
  assert.match(page, /core-answer-/);
  assert.match(page, /answerMode === 'two'/);
  assert.match(page, /answerMode === 'five'/);
  assert.match(page, /structuredSections\\.map/);
});

test('all existing answer collections attach navigation to their answer content roots', () => {
  const pages = [
    ['src/pages/FiveMarkAnswers.jsx', 'five-mark-reading-'],
    ['src/pages/IA1.jsx', 'ia1-reading-'],
    ['src/pages/IA2.jsx', 'ia2-reading-'],
    ['src/pages/JuneJuly2026.jsx', 'contentId={item.id}'],
    ['src/pages/DecJan2026.jsx', 'UniversalAnswerNavigation'],
    ['src/pages/ModelQuestionPaper21CV654.jsx', 'model-reading-'],
    ['src/pages/VisualStructuralAnswers.jsx', 'visual-reading-'],
  ];
  for (const [path, marker] of pages) {
    const page = read(path);
    assert.ok(page.includes('UniversalAnswerNavigation'), path + ' must use the shared reader');
    assert.ok(page.includes(marker), path + ' must target the correct answer content root');
  }
});

test('answer navigation excludes page chrome and hides the TOC when no real headings exist', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  assert.match(component, /\\.no-print,\\[hidden\\],\\[aria-hidden=/);
  assert.match(component, /data-answer-nav-ignore/);
  assert.match(component, /items\\.length > 0/);
  assert.match(component, /aria-label="Answer reading progress"/);
});

test('universal navigation styling is theme-token based and responsive', () => {
  const css = read('src/components/UniversalAnswerNavigation.css');
  assert.match(css, /var\\(--c-brand\\)/);
  assert.match(css, /var\\(--c-panel\\)/);
  assert.match(css, /@media \\(max-width:640px\\)/);
  assert.match(css, /@media print/);
});
