import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/styles/premium-sitewide.css', import.meta.url), 'utf8');
const navigatorStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const navigator = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data/decJan2026Additional.js', import.meta.url), 'utf8');

test('Dec-Jan paper retains six authored anchors and fourteen data-driven answers', () => {
  const authored = [...page.matchAll(/id="(q[1-3]-[ab])" data-question-anchor/g)].map((match) => match[1]);
  assert.deepEqual(authored, ['q1-a', 'q1-b', 'q2-a', 'q2-b', 'q3-a', 'q3-b']);
  assert.equal((data.match(/^\s*id:\s*'\d+[a-z]'/gm) || []).length, 14);
  assert.match(page, /additionalDecJanAnswers\.map\(\(answer\)/);
});

test('question labels and shared ANSWER treatment cover authored and mapped content', () => {
  for (const label of ['1)a)', '1)b)', '2)a)', '2)b)', '3)a)', '3)b)']) assert.ok(page.includes(label));
  assert.match(page, /answer\.id\.match\(\//);
  assert.match(styles, /unified premium question and answer reading system/);
  assert.match(styles, /content: "ANSWER"/);
  assert.match(styles, /--study-font-scale/);
});

test('layout uses theme tokens, responsive overflow handling and print rules', () => {
  const required = ['var(--surface-primary)', 'var(--text-secondary)', '@media (max-width: 639px)', '@media print', 'overflow-x: auto', 'scroll-margin-top: 7.25rem'];
  for (const token of required) assert.ok(styles.includes(token), 'missing layout support: ' + token);
});

test('shared horizontal question navigation behavior remains present', () => {
  assert.ok(page.includes('<HorizontalQuestionNavigator groups={questionNavigatorGroups}'));
  for (const token of ['horizontal-question-track', 'horizontal-question-group-separator', 'navigateTo', 'IntersectionObserver', 'popstate', 'hashchange', 'Viewing:']) assert.ok(navigator.includes(token), 'missing navigation feature: ' + token);
  for (const token of ['.horizontal-question-navigator', '.horizontal-question-chip', 'overflow-x:auto', 'scroll-snap-type:x proximity']) assert.ok(navigatorStyles.includes(token), 'missing navigator styling: ' + token);
});
