import test from 'node:test';
import assert from 'node:assert/strict';
import { STARTUP_SHOWCASE_MODULES, STARTUP_SHOWCASE_TIMELINE } from '../src/data/startupShowcase.js';

test('startup showcase derives all five modules from the official CNR catalogue', () => {
  assert.deepEqual(STARTUP_SHOWCASE_MODULES.map((module) => module.number), [1, 2, 3, 4, 5]);
  assert.deepEqual(STARTUP_SHOWCASE_MODULES.map((module) => module.title), [
    'Land', 'Water', 'Air', 'Biodiversity', 'Global warming',
  ]);
  for (const module of STARTUP_SHOWCASE_MODULES) {
    assert.ok(module.description, 'module ' + module.number + ' needs its real catalogue description');
    assert.ok(module.topics.length > 0, 'module ' + module.number + ' needs actual syllabus topics');
    assert.equal(module.topicCount, module.topics.length);
  }
});

test('question counts and representative questions come from the existing 5-mark and 10-mark banks', () => {
  for (const module of STARTUP_SHOWCASE_MODULES) {
    assert.ok(module.questionCounts.fiveMark > 0, 'module ' + module.number + ' should expose its existing 5-mark source questions');
    assert.equal(module.questionCounts.total, module.questionCounts.fiveMark + module.questionCounts.tenMark);
    assert.ok(module.representativeQuestion?.text, 'module ' + module.number + ' needs an actual question preview');
    assert.ok(module.representativeQuestion.answerPreview, 'module ' + module.number + ' needs an actual answer preview');
  }
  assert.equal(STARTUP_SHOWCASE_MODULES[0].questionCounts.tenMark, 0);
  assert.equal(STARTUP_SHOWCASE_MODULES[1].questionCounts.tenMark, 0);
  assert.ok(STARTUP_SHOWCASE_MODULES[0].questionCounts.fiveMark > 0);
  assert.ok(STARTUP_SHOWCASE_MODULES[1].questionCounts.fiveMark > 0);
  for (const module of STARTUP_SHOWCASE_MODULES.slice(2)) {
    assert.ok(module.questionCounts.tenMark > 0);
  }
});

test('diagram previews reference real diagram blocks from existing answers', () => {
  for (const module of STARTUP_SHOWCASE_MODULES) {
    assert.ok(module.diagramPreview?.id, 'module ' + module.number + ' should expose an available answer diagram');
    assert.ok(module.diagramPreview?.caption, 'module ' + module.number + ' diagram should retain its real caption');
  }
  assert.ok(STARTUP_SHOWCASE_MODULES.some((module) => module.diagramPreview.id === 'soilFoodSecurity'));
  assert.ok(STARTUP_SHOWCASE_MODULES.some((module) => module.diagramPreview.id === 'basinImbalance'));
});

test('the cinematic sequence maps each module to the requested percentage window', () => {
  assert.deepEqual(STARTUP_SHOWCASE_TIMELINE.map((stage) => [stage.start, stage.end]), [
    [1, 20], [21, 40], [41, 60], [61, 70], [71, 80], [81, 100],
  ]);
  assert.deepEqual(STARTUP_SHOWCASE_TIMELINE.slice(0, 5).map((stage) => stage.moduleNumbers[0]), [1, 2, 3, 4, 5]);
  assert.deepEqual(STARTUP_SHOWCASE_TIMELINE[5].moduleNumbers, [1, 2, 3, 4, 5]);
});
