import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./ModelQuestionPaper21CV654.jsx', import.meta.url), 'utf8');
const data = readFileSync(new URL('../data/modelQuestionPaper21cv654.js', import.meta.url), 'utf8');
const component = readFileSync(new URL('../components/HorizontalQuestionNavigator.jsx', import.meta.url), 'utf8');

test('21CV654 supplementary model-paper navigator derives all thirty original a/b/c question records', () => {
  assert.ok(page.includes('<HorizontalQuestionNavigator groups={questionNavigatorGroups}'));
  assert.ok(page.includes('hashRoute="/model-paper-21cv654"'));
  assert.ok(page.includes("g.parts.map(p=>({id:'answer-'+g.number+'-'+p.code"));
  assert.equal([...data.matchAll(/\{code:'\d+\([abc]\)'/g)].length,30);
  for (const letter of ['a','b','c']) assert.ok(data.includes("code:'1("+letter+")'"));
});

test('21CV654 navigator targets the existing answer article IDs and route-aware question hash', () => {
  assert.ok(page.includes('id={"answer-" + id}'));
  assert.ok(page.includes('21CV654 supplementary model-paper navigator'));
  assert.ok(component.includes('new URLSearchParams(window.location.hash.split(\'?\')[1] || \'\').get(\'question\')'));
  assert.ok(page.includes('scroll-mt-28'));
});
