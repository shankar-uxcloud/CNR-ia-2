# Visual Learning & Memory answer catalogue

The Answer Memory Builder reads the existing answer datasets through `src/lib/learningMemoryCatalog.js`. This layer is a view adapter only: it does not duplicate or rewrite the academic answer bodies.

## Included answer families

| Family | Source | Memory ID prefix | Content handling |
|---|---|---|---|
| Core 10-mark answers | `src/data/questions.js` | `core10:` | Existing answer sections and blocks |
| Additional 10-mark answers | `src/data/additionalTenMarkQuestions.js` | `additional10:` | Existing answer sections and blocks |
| Five-mark paper answers | `src/data/fiveMarkPaperBank.js` | `five-paper:` | Existing paper-bank answer sections |
| Five-mark core answers | `src/data/fiveMarkBank.js` | `five-core:` | Existing companion answer sections |
| Two-mark answers | `src/data/twoMarkAnswers.js` | `two:` | Existing short-answer sections |
| IA-1 answers | `src/data/internals/ia1.js` | `ia1:` | Existing 5-mark answer text split only at paragraph boundaries |
| IA-2 answers | `src/data/internals/ia2/index.js` | `ia2:` | Existing 2-, 5- and 10-mark variants |

## Persistence

- Answer progress remains isolated under `cnr-learning-memory-v1`.
- Namespaced IDs prevent collisions between paper, module and assessment variants.
- Existing unprefixed core IDs are migrated to the `core10:` namespace on read.
- Malformed or unknown records are ignored; attempts, history and recall text are bounded.
- Per-answer next-review dates can be adjusted without changing the source answer.
- Mind-map topic completion is stored separately under `cnr-learning-topic-progress-v1`.

## Relationship explorer matching

The relationship graph searches existing core and five-mark question text and topic tags for the exact syllabus concept phrases on each edge. It shows only matching source records; it does not substitute an arbitrary question from the same module. Graph node keys are namespaced separately from memory record IDs.

## Academic integrity

The catalogue preserves source question wording, module assignment, original marks and authored answer blocks. A display adapter may wrap plain-text IA-1 paragraphs in paragraph blocks, but does not paraphrase or generate missing content. Missing answer content remains absent rather than being invented.
