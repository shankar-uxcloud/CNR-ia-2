# Visual Learning & Memory System — Execution Checklist

Branch: `feat/complete-visual-learning-memory-system`
Pull request: #249 (draft)
Base: `main`

Status meanings: NOT STARTED · IN PROGRESS · IMPLEMENTED · VERIFIED · BLOCKED

This checklist is deliberately conservative. A rendered interface or a passing build does not prove an interaction requirement.

## Phase 0 — Repository audit

- [x] IN PROGRESS — Inspect repository structure (413 tracked paths; source, data, diagrams, pages, tests, resources and workflows identified).
- [x] IMPLEMENTED — Identify existing routing architecture (`src/lib/router.js`, `src/App.jsx`).
- [x] IMPLEMENTED — Inspect sidebar/navigation architecture (`src/components/Shell.jsx`, grouped navigation).
- [x] IMPLEMENTED — Inspect five-module syllabus data (`src/data/cnrAcademic.js`, `CNR_MODULES`).
- [x] IMPLEMENTED — Unified namespaced answer catalogue covers existing core/additional 10-mark, 2-mark, five-mark paper/core, IA-1 and IA-2 authored answer records.
- [x] IMPLEMENTED — Inspect registered diagram architecture (`src/diagrams/index.js`, `DiagramFrame.jsx`).
- [ ] IN PROGRESS — Complete source-reference/page-metadata audit across all question IDs and answer banks; the relationship graph and memory catalogue now share the unified namespaced answer records.
- [x] IMPLEMENTED — Inspect existing persistence and theme infrastructure (`src/lib/study.jsx`, existing local keys).
- [ ] IN PROGRESS — Complete viewport-by-viewport responsive and PWA/offline audit.
- [x] IMPLEMENTED — Inspect package scripts, dependencies and CI workflow (`npm test`, `npm run build`).

## Phase 1 — Visual Mind Maps

- [x] IMPLEMENTED — Five module selector entries sourced from `CNR_MODULES`.
- [x] IMPLEMENTED — Module topic labels use the syllabus topic arrays rather than a duplicate topic dataset.
- [x] IMPLEMENTED — Central module node and topic-node SVG layout.
- [x] IMPLEMENTED — Topic selection and contextual topic panel.
- [x] IMPLEMENTED — Topic nodes show secondary branches only when an explicitly curated syllabus relationship exists; no unverified subtopics are generated.
- [x] IMPLEMENTED — Individual topics surface only exact question/answer matches from curated syllabus relationships; unrelated module questions are not substituted.
- [x] IMPLEMENTED — Module-level related-question and related-diagram links where the existing data exposes them.
- [x] IMPLEMENTED — Mouse drag-pan and scroll navigation are available; touch uses native viewport scrolling.
- [x] IMPLEMENTED — Zoom in/out controls and fit-to-screen control.
- [x] IMPLEMENTED — Dedicated reset-view control.
- [ ] IN PROGRESS — Expand/collapse and quick revision modes (topic visibility works; interaction completeness needs verification).
- [ ] IN PROGRESS — Dark/light theme verification.
- [ ] NOT STARTED — Desktop/tablet/mobile interaction verification.
- [x] IMPLEMENTED — Topic completion is persisted per module/topic in a separate local key and reflected in module completion counts.

## Phase 2 — Diagram Learning Studio

- [x] IMPLEMENTED — Reuse existing `DIAGRAMS` registry and `DiagramFrame`; no replacement of original assets.
- [x] IMPLEMENTED — Discover module-associated diagrams from core answers and five-mark banks.
- [x] IMPLEMENTED — Search and module filters.
- [x] IMPLEMENTED — Diagram title, module, caption and related question/answer metadata where available.
- [ ] IN PROGRESS — Source document and page-number display only where exact source metadata exists.
- [x] IMPLEMENTED — Existing viewer's zoom/fullscreen-modal and print controls are reused.
- [x] IMPLEMENTED — Additional zoom controls and SVG download action.
- [x] IMPLEMENTED — Diagram viewport supports mouse drag-pan, scroll navigation and zoom; pointer behaviour still requires browser QA.
- [x] IMPLEMENTED — Hide/reveal reference controls retain the practice workspace; browser interaction remains part of manual QA.
- [x] IMPLEMENTED — Pointer-based drawing canvas for mouse, stylus and touch.
- [x] IMPLEMENTED — Colour and brush-size controls.
- [x] IMPLEMENTED — Undo, redo and clear controls.
- [x] IMPLEMENTED — Local practice save and PNG download.
- [x] IMPLEMENTED — Optional side-by-side layout compares the learner canvas with the existing registered reference diagram.
- [x] IMPLEMENTED — Multiple diagram-specific drawing records, legacy single-record migration, bounded retention, and quota failure handling with unit tests.
- [ ] NOT STARTED — Multi-device synchronization (intentionally local-only; no backend is introduced).
- [x] IMPLEMENTED — Every registered diagram exposes a direct Practice in Studio link; the studio opens the requested registered diagram and retains existing question/answer references where supplied.
- [x] IMPLEMENTED — Shared DiagramFrame adds a back-link from every existing answer diagram into its matching studio entry.
- [ ] NOT STARTED — Fullscreen, print, download and mobile drawing interaction verification.

## Phase 3 — Question Relationship Explorer

- [x] IMPLEMENTED — Curated relationships with written academic justifications based on the module syllabus.
- [x] IMPLEMENTED — Module, relationship-type and text filters.
- [x] IMPLEMENTED — Keyboard-accessible connected-topic list.
- [x] IMPLEMENTED — Links to real question IDs from the existing `QUESTIONS` dataset.
- [x] IMPLEMENTED — Interactive SVG graph links curated concept nodes to exact matching existing question records.
- [x] IMPLEMENTED — SVG connector paths link concept nodes; module labels/grouping are shown on each relationship row.
- [x] IMPLEMENTED — Graph zoom, scroll-pan and fit-to-screen controls.
- [x] IMPLEMENTED — Individual concept nodes can be dragged within bounded offsets; connectors follow moved nodes and Fit graph resets their positions.
- [x] IMPLEMENTED — Selecting a concept highlights every visible relationship edge containing that concept and dims unrelated edges.
- [x] IMPLEMENTED — Selected relationship detail panel links exact matched questions, authored answer records and registered diagrams; topic-level panels use the same curated matches.
- [x] IMPLEMENTED — Question nodes open their existing answer route; selected relationships also expose matching authored-answer deep links.
- [x] IMPLEMENTED — Relationship graph indexes all authored answer records from the unified catalogue and uses each record's existing route; final per-record source-link audit remains a release check.
- [ ] NOT STARTED — Responsive graph and alternative-list interaction testing.

## Phase 4 — Answer Memory Builder

- [x] IMPLEMENTED — Understand mode renders the complete existing main-bank answer sections and diagrams using existing `Blocks`.
- [x] IMPLEMENTED — Remember outline derives section headings, answer block content and diagram IDs from the original answer data.
- [x] IMPLEMENTED — Recall workspace with blank writing area and reveal action.
- [x] IMPLEMENTED — Self-assessment options: complete, partial and needs revision.
- [x] IMPLEMENTED — Local recall attempt count, last-studied date, status, history and next-review date.
- [x] IMPLEMENTED — Revision queue with 1/3/7/14-day intervals for successful recall and earlier scheduling for difficult recall.
- [x] IMPLEMENTED — Existing answer pages have a deep link into the builder.
- [x] IMPLEMENTED — Unified namespaced answer catalogue includes core/additional 10-mark, 2-mark, five-mark paper/core, IA-1 and IA-2 records.
- [x] IMPLEMENTED — Memory dashboard shows available, studied, remembered and needs-revision totals.
- [x] IMPLEMENTED — Every supported answer entry in the memory catalogue displays its last-studied date/status or Not studied yet.
- [x] IMPLEMENTED — Per-answer difficulty override and manual today/tomorrow/3/7/14-day revision scheduling.
- [x] IMPLEMENTED — Memory reads validate/migrate legacy core IDs and ignore malformed records; serialization bounds recall/history and surfaces quota failures. Unit tests cover bounded serialization and drawing storage quota behavior.
- [ ] NOT STARTED — Regression verification for every existing answer mode, citation, bookmark and reading-progress state.

## Phase 5 — Integration and UX

- [x] IMPLEMENTED — Dedicated route `/learning-memory`.
- [x] IMPLEMENTED — Grouped sidebar entry without replacing existing navigation.
- [x] IMPLEMENTED — Answer-page deep link preserves the selected main-bank question ID.
- [ ] NOT STARTED — Complete 11-step learning journey verification from mind map through recall queue.
- [x] IMPLEMENTED — Shared diagram frames link into the studio; the unified memory catalogue and graph detail panels link back to existing answer records.
- [ ] IN PROGRESS — Avoid sidebar clutter; verify both mobile and desktop navigation.
- [ ] IN PROGRESS — Namespaced answer and diagram query deep links are supported; browser-back behavior across tab changes still needs runtime verification.

## Phase 6 — Design and accessibility

- [ ] IN PROGRESS — Align all workspace surfaces with existing design tokens and components.
- [ ] NOT STARTED — Full keyboard navigation and focus management audit.
- [ ] NOT STARTED — Screen-reader semantics and SVG accessible descriptions audit.
- [ ] NOT STARTED — Reduced-motion verification.
- [ ] NOT STARTED — Empty, loading and error states for every workspace.
- [ ] NOT STARTED — Desktop, tablet and mobile visual QA.
- [ ] NOT STARTED — Contrast and light/dark theme verification.
- [ ] NOT STARTED — Performance and large-diagram usability checks.

## Phase 7 — Persistence, PWA and performance

- [x] IMPLEMENTED — No authentication, paid API, external AI or backend dependency added.
- [x] IMPLEMENTED — Answer memory uses a separate namespaced localStorage key; existing study key is not overwritten.
- [x] IMPLEMENTED — Drawing practice is saved locally.
- [x] IMPLEMENTED — Memory reads validate/migrate legacy core IDs, ignore malformed records, bound recall/history and surface quota errors; drawing migration/quota behavior has unit tests.
- [x] IMPLEMENTED — Drawing retention and recall text/history serialization are bounded; storage failures are surfaced in the UI.
- [ ] NOT STARTED — Offline route and asset verification for the new page.
- [ ] NOT STARTED — Lazy-loading and bundle-size impact audit.
- [ ] NOT STARTED — PWA install/update regression test.
- [ ] NOT STARTED — Confirm existing bookmarks, reading progress, themes and backups remain intact.

## Phase 8 — Testing

- [x] IMPLEMENTED — Add focused static regression tests in `tests/visual-learning-memory-system.test.js`.
- [x] VERIFIED — Current PR CI run #925 on commit `d17ea2a`: install, `npm test`, and `npm run build` all completed successfully. The unified all-answer graph-index follow-up is queued for its own CI run.
- [ ] IN PROGRESS — Runtime tests for topic selection, route deep links, canvas drawing, undo/redo and persistence (storage unit coverage added; browser interaction still required).
- [ ] IN PROGRESS — Graph interaction and filter tests (static and storage coverage added; pointer interaction still requires browser verification).
- [x] IMPLEMENTED — Catalogue and persistence tests cover namespaced records, legacy migration, bounded history and review scheduling controls.
- [ ] NOT STARTED — Full responsive/mobile verification.
- [ ] NOT STARTED — Existing-route, PYQ, 2/5/10-mark, bookmarks, reading progress, themes, PWA and offline regression audit.

## Phase 9 — Git and delivery

- [x] VERIFIED — Dedicated completion branch: `feat/complete-visual-learning-memory-system`.
- [x] IMPLEMENTED — Draft pull request updated: #249 (base `main`).
- [x] IMPLEMENTED — Changes are isolated from `main`.
- [ ] IN PROGRESS — Functional implementation and CI test/build gates are complete; manual browser, responsive, accessibility, theme and offline release gates remain.
- [x] IMPLEMENTED — PR #249 body updated with feature scope, current CI evidence and remaining manual release gates.
- [ ] NOT STARTED — Convert draft PR to ready only after all required checks and interaction audits pass.
- [ ] NOT STARTED — Merge only after review and verified completion.

## Current delivery decision

**FUNCTIONAL IMPLEMENTATION COMPLETE — MANUAL RELEASE VERIFICATION REMAINS.**

Do not merge or deploy this PR as a completed implementation until all remaining requirements above are addressed and verified.


## Follow-up implementation update (2026-12-08)

- Added a tested local drawing-storage adapter with multiple per-diagram saves, legacy single-record migration, bounded retention and quota-safe pruning.
- Added bounded recall-memory serialization and visible persistence status/error feedback.
- Added graph viewport panning and a selected-relationship detail panel; existing graph filters and accessible list remain available.
- Added topic-level relationship/question links only when a curated syllabus edge and matching source question are present. No module-only fallback is used.
- Added a per-answer difficulty override alongside manual revision scheduling.
- Browser runtime, screen-reader, reduced-motion, mobile touch and full offline checks remain open and are not marked verified by static CI.

- Added bounded drag-to-reposition for relationship graph concept nodes; connector paths follow moved nodes and Fit graph resets the layout.
- Selected graph relationships now surface exact matching authored answer records and registered diagrams; the answer deep link accepts namespaced IDs.


## Unified answer graph and latest integration (2026-12-08)

- The relationship explorer indexes the unified `LEARNING_MEMORY_ANSWERS` catalogue, including authored additional 10-mark, 2-mark, five-mark, IA-1 and IA-2 variants.
- Graph nodes use each catalogue record's existing route; selected relationship panels link to exact namespaced answers and matching registered diagrams.
- The diagram viewport supports mouse drag-pan; every answer picker item displays its last-studied state.
- Browser runtime, responsive/mobile, accessibility, theme and PWA/offline checks remain release gates; automated tests/build are not treated as substitutes.
