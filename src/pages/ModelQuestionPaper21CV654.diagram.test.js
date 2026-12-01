import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MODEL_21CV654 } from '../data/modelQuestionPaper21cv654.js';
import { VISUAL_STRUCTURAL_ANSWERS } from '../data/visualStructuralAnswers.js';

const page = readFileSync(new URL('./ModelQuestionPaper21CV654.jsx', import.meta.url), 'utf8');
const diagramStyles = readFileSync(new URL('./ModelQuestionPaper21CV654.diagram.css', import.meta.url), 'utf8');

test('all thirty 21CV654 subquestions have a distinct diagrammatic answer record', () => {
  const diagrams = VISUAL_STRUCTURAL_ANSWERS.filter((item) => item.id.startsWith('21cv654-'));
  const byCode = new Map(diagrams.map((item) => [item.sourceQuestionId, item]));
  const sourceParts = MODEL_21CV654.flatMap((group) => group.parts);
  assert.equal(sourceParts.length, 30);
  assert.equal(diagrams.length, 30);
  assert.equal(byCode.size, 30);
  for (const part of sourceParts) {
    const diagram = byCode.get(part.code);
    assert.ok(diagram, part.code + ' has no diagram');
    assert.ok(diagram.question, part.code + ' diagram source question is missing');
    assert.ok(diagram.visualSections.length >= 1, part.code + ' has no concept branches');
    assert.ok(diagram.visualGraph.nodes.length >= 3, part.code + ' has too few nodes');
    assert.ok(diagram.visualGraph.edges.length >= 2, part.code + ' has too few directional links');
  }
});

test('21CV654 solved page exposes diagram mode without replacing original or structured answers', () => {
  assert.ok(page.includes("setPresentationFor(id,'diagram')"));
  assert.ok(page.includes('VisualStructureRenderer item={{...visualByCode.get(p.code), question:p.question}} type="tree"'));
  assert.ok(page.includes('question:p.question'), 'diagram must display the exact solved-page question text');
  assert.ok(page.includes("presentationFor(id) === 'original'"));
  assert.ok(page.includes("presentationFor(id) === 'diagram'"));
  assert.ok(page.includes('p.marks'));
  assert.ok(page.includes('SOURCE_COVERAGE'));
});

test('diagram presentation uses a dark, responsive, colour-coded concept-map canvas', () => {
  assert.match(diagramStyles, /linear-gradient\(145deg,#050b18/);
  assert.match(diagramStyles, /--visual-cyan:#22d3ee/);
  assert.match(diagramStyles, /--visual-violet:#c084fc/);
  assert.match(diagramStyles, /@media\(max-width:640px\)/);
  assert.match(diagramStyles, /@media print/);
});
