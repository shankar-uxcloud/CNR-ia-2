import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('shared reader discovers semantic headings and refreshes when answer content changes', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  for (const token of ['querySelectorAll', 'h2, h3, h4, h5', 'data-answer-heading', 'MutationObserver', 'IntersectionObserver', 'slugify', 'used.has(id)']) {
    assert.ok(component.includes(token), 'Missing heading discovery behaviour: ' + token);
  }
  assert.ok(component.includes("items.length > 0"), 'The TOC should only render when real headings exist');
});

test('reading progress is scoped to the answer root and updates without scroll-driven React state', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  for (const token of ['getBoundingClientRect()', 'rect.height - window.innerHeight', 'requestAnimationFrame', 'aria-valuenow', 'progressRef.current.style.width', 'percentRef.current.textContent', "removeEventListener('scroll'", 'cancelAnimationFrame']) {
    assert.ok(component.includes(token), 'Missing reading-progress behaviour: ' + token);
  }
});

test('section navigation supports keyboard access, reduced motion, sticky offsets and browser history', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  const css = read('src/components/UniversalAnswerNavigation.css');
  for (const token of ['<button type="button"', 'prefers-reduced-motion: reduce', 'pushState', 'popstate', 'scrollIntoView', 'target.focus']) {
    assert.ok(component.includes(token), 'Missing navigation behaviour: ' + token);
  }
  for (const token of ['scroll-margin-top', ':focus', 'prefers-reduced-motion:reduce']) {
    assert.ok(css.includes(token), 'Missing navigation styling: ' + token);
  }
});

test('core answer page uses shared navigation for 2, 5 and 10 mark answer formats', () => {
  const page = read('src/pages/Answer.jsx');
  for (const token of ['UniversalAnswerNavigation', 'core-answer-', "answerMode === 'two'", "answerMode === 'five'", 'structuredSections.map']) {
    assert.ok(page.includes(token), 'Missing core answer integration: ' + token);
  }
});

test('all existing answer collections attach the shared reader to their answer content roots', () => {
  const pages = [
    ['src/pages/FiveMarkAnswers.jsx', 'five-mark-reading-'],
    ['src/pages/IA1.jsx', 'ia1-reading-'],
    ['src/pages/IA2.jsx', 'ia2-reading-'],
    ['src/pages/JuneJuly2026.jsx', 'contentId={item.id}'],
    ['src/pages/DecJan2026.jsx', "contentId={'q' + answer.id.slice"],
    ['src/pages/ModelQuestionPaper21CV654.jsx', 'model-reading-'],
    ['src/pages/VisualStructuralAnswers.jsx', 'visual-reading-'],
  ];
  for (const [path, marker] of pages) {
    const page = read(path);
    assert.ok(page.includes('UniversalAnswerNavigation'), path + ' must use the shared reader');
    assert.ok(page.includes(marker), path + ' must target the correct answer content root');
  }
});

test('page chrome is excluded and answers without headings retain progress but no misleading TOC', () => {
  const component = read('src/components/UniversalAnswerNavigation.jsx');
  for (const token of ['.no-print,[hidden],[aria-hidden="true"]', 'data-answer-nav-ignore', 'items.length > 0', 'Answer reading progress']) {
    assert.ok(component.includes(token), 'Missing answer-root filtering: ' + token);
  }
});

test('universal navigation styling uses theme tokens and supports responsive and print layouts', () => {
  const css = read('src/components/UniversalAnswerNavigation.css');
  for (const token of ['var(--c-brand)', 'var(--c-panel)', '@media (max-width:640px)', '@media print']) {
    assert.ok(css.includes(token), 'Missing theme or responsive styling: ' + token);
  }
});
