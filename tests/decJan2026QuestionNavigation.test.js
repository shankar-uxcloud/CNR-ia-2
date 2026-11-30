import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const answers = readFileSync(new URL('../src/data/decJan2026Additional.js', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const router = readFileSync(new URL('../src/lib/router.js', import.meta.url), 'utf8');

test('question navigator exposes all six existing Q1–Q3 subquestions', () => {
  for (const id of ['q1-a', 'q1-b', 'q2-a', 'q2-b', 'q3-a', 'q3-b']) {
    assert.ok(page.includes('id="' + id + '"'), 'Missing question anchor: ' + id);
  }
});

test('Q4–Q10 anchors are generated from the existing answer data IDs', () => {
  for (const id of ['4a', '4b', '5a', '5b', '6a', '6b', '7a', '7b', '8a', '8b', '9a', '9b', '10a', '10b']) {
    assert.ok(answers.includes("id:'" + id + "'"), 'Missing existing answer data: ' + id);
  }
  assert.ok(page.includes('answer.id.match('));
  assert.match(page, /questionNavItems = \[\.\.\.coreQuestionNavItems, \.\.\.additionalDecJanAnswers\.map/);
});

test('question navigation supports hash refresh, history, active observation and reduced motion', () => {
  const component = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
  assert.match(component, /window\.history\.pushState/);
  assert.match(component, /window\.addEventListener\('popstate'/);
  assert.match(component, /window\.addEventListener\('hashchange'/);
  assert.match(component, /new IntersectionObserver/);
  assert.match(component, /prefers-reduced-motion: reduce/);
  assert.match(component, /scrollIntoView/);
});

test('shared horizontal navigator is semantic, labelled, keyboard accessible and scrollable', () => {
  const component = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
  assert.match(page, /<HorizontalQuestionNavigator groups=\{questionNavigatorGroups\}/);
  assert.match(component, /aria-label="Question paper navigation"/);
  assert.match(component, /aria-current=\\{activeId === item\\.id \\? 'location' : undefined\\}/);
  assert.match(styles, /\.horizontal-question-track[\s\S]*?overflow-x:auto/);
  assert.match(styles, /\.horizontal-question-chip:focus-visible/);
  assert.match(styles, /@media\(max-width:640px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
});

test('all question groups remain a single horizontal strip with touch scrolling and separators', () => {
  const component = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
  for (const marker of ['horizontal-question-track', 'horizontal-question-group-separator', 'scrollBy', 'scrollTo', 'getBoundingClientRect']) assert.ok(component.includes(marker));
  assert.match(styles, /scroll-snap-type:x proximity/);
  assert.match(styles, /-webkit-overflow-scrolling:touch/);
  assert.match(styles, /flex-wrap:nowrap/);
  assert.match(styles, /prefers-reduced-transparency:reduce/);
});

test('previous/next, answer anchors, hash history and observer tracking are retained', () => {
  const component = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
  for (const marker of ['IntersectionObserver', 'pushState', 'replaceState', 'popstate', 'hashchange', 'scrollIntoView', 'Previous', 'Next', 'Back to navigator']) assert.ok(component.includes(marker));
});

