import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('./ModelQuestionPaper21CV654.jsx', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data/modelQuestionPaper21cv654.js', import.meta.url), 'utf8');

test('21CV654 supplementary model-paper navigator derives all thirty original a/b/c records', () => {
  assert.match(page, /HorizontalQuestionNavigator groups=\{questionNavigatorGroups\}/);
  assert.match(page, /groups\.map\(g=>\(\{id:'question-'/);
  assert.match(page, /g\.parts\.map\(p=>\(\{id:'answer-'/);
  assert.equal((data.match(/\{code:'\d+\([abc]\)'/g) || []).length, 30);
  for (const letter of ['a','b','c']) assert.ok(data.includes("code:'1(" + letter + ")'"));
});

test('21CV654 navigator targets the existing answer article IDs and preserves its supplementary label', () => {
  assert.match(page, /id=\{\"answer-\" \+ id\}/);
  assert.match(page, /21CV654 supplementary model-paper navigator/);
  assert.match(page, /const id=g\.number\+'-'\+p\.code/);
});
