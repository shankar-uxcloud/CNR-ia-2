import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the previous structural box animation is no longer mounted by the startup experience', () => {
  const source = read('src/components/StartupExperience.jsx');
  assert.doesNotMatch(source, /StructuralBoxes\.css|ci-box-system|ci-box-connectors|ci-box-junctions|ci-box-unit/);
  assert.doesNotMatch(source, /StructuralFramework|ci-structure-art|NETWORK_CONNECTIONS/);
  assert.match(source, /ActiveIntroduction/);
  assert.match(source, /ModuleCards/);
  assert.match(source, /PaperCards/);
  assert.match(source, /AnswerCoverage/);
});
