import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../src/pages/DecJan2026.jsx', import.meta.url), 'utf8');
const answers = readFileSync(new URL('../src/data/decJan2026Additional.js', import.meta.url), 'utf8');
const styles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const component = readFileSync(new URL('../src/components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');
const router = readFileSync(new URL('../src/lib/router.js', import.meta.url), 'utf8');

test('December/January navigator uses its own twenty original answer records and all module groups', () => {
  for (const id of ['q1-a','q1-b','q2-a','q2-b','q3-a','q3-b']) assert.ok(page.includes('id="'+id+'"'));
  const dataIds = [...answers.matchAll(/id:'([0-9]+[a-z])'/g)].map((match) => match[1]);
  const ids = ['q1-a','q1-b','q2-a','q2-b','q3-a','q3-b',...dataIds.map((id) => { const [,n,p]=id.match(/^([0-9]+)([a-z])$/); return 'q'+n+'-'+p; })];
  assert.equal(ids.length,20);
  assert.equal(new Set(ids).size,20);
  assert.ok(page.includes('questionNavItems.filter((item) => item.label.startsWith(number + ' + "')')" + '))'));
  assert.ok(page.includes('onActiveChange={handleNavigatorActiveChange}'));
});

test('shared navigator preserves answer jumps, active observer, hash and browser history behavior', () => {
  for (const marker of ['IntersectionObserver','pushState','replaceState','popstate','hashchange','scrollIntoView','Previous','Next','Back to navigator']) assert.ok(component.includes(marker));
  assert.ok(component.includes("window.matchMedia('(prefers-reduced-motion: reduce)')"));
  assert.ok(router.includes("if (/^q[0-9]+-[a-z]$/.test(path)) return '/dec-jan-2026';"));
});

test('horizontal navigator is a single scrollable strip with responsive, theme-aware glass styling', () => {
  for (const marker of ['horizontal-question-track','horizontal-question-group-separator','scrollBy','scrollTo','getBoundingClientRect','aria-current']) assert.ok(component.includes(marker));
  for (const marker of ['overflow-x:auto','scroll-snap-type:x proximity','-webkit-overflow-scrolling:touch','flex-wrap:nowrap','@media(max-width:640px)','@media(max-width:380px)','@media(prefers-reduced-motion:reduce)','@media(prefers-reduced-transparency:reduce)']) assert.ok(styles.includes(marker));
  assert.ok(styles.includes('.question-answer-anchor { scroll-margin-top: 7rem; }'));
});
