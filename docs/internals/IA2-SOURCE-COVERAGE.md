# IA-2 implementation source and coverage audit

## Repository audit findings

The PR base commit already contains the IA-1 implementation: `src/pages/Internals.jsx`, `src/pages/IA1.jsx`, `src/data/internals/ia1.js`, the IA-1 route and IA-1 regression tests. This PR preserves that architecture and data, adds the IA-2 route and a separate IA-2 data directory, and changes only the IA-2 assessment-centre card from Coming soon to Available. IA-1 content, route and answer records are not modified.

The repository already contains:
- Module 3, Module 4 and Module 5 BCV755B PDFs.
- Module 3, Module 4 and Module 5 presentations.
- The shared Resource Vault catalogue in `src/data/resourceCatalog.js`.
- Existing reusable answer block and diagram renderers.
- Existing ESP, cyclone, baghouse, wet scrubber, ozone, biodiversity conservation, greenhouse-effect, EIA and five biogeochemical-cycle diagrams.
- Source verification and five-mark audit documents.

## Important source-file limitation

The repository contains module-specific PDFs and presentations, but the file `BCV755B Full Notes.pdf` is not present in the current repository tree. The existing `docs/BCV755B-FOUR-PDF-VERIFICATION-REPORT.md` records that a 57-page full-notes PDF was previously inspected and gives viewer-page ranges:
- Module 3: 23–31
- Module 4: 32–46
- Module 5: 47–57

The per-question viewer-page references below are taken from that existing verification record. They are not a claim that the missing full-notes file was re-opened during this PR. Module-specific PDFs are linked through the Resource Vault catalogue; their internal page numbering has not been inferred.

The source coverage labels combine the existing repository source audits and answer-bank provenance. Direct final PDF-by-PDF academic sign-off remains a review item where indicated. No missing content is silently attributed to the supplied PDFs.

## IA-2 question-level source coverage

| Question | Module | Full-notes viewer pages from existing audit | Coverage | Limitation |
|---|---:|---:|---|---|
| Q1(a) Air-pollution-control equipment | 3 | 27–28 | SUPPORTED | Existing source audit and answer bank identify ESP, cyclone, baghouse and wet-scrubber coverage. |
| Q2(a) Ozone depletion | 3 | 30–31 | SUPPORTED | Existing source audit records the chlorine catalytic cycle and human/ecological effects. International treaty details should be checked against official treaty records. |
| Q3(a) Biodiversity levels and values | 4 | 32–34 | PARTIAL | Genetic/species/ecosystem levels and ecological/economic importance are covered; ethical and aesthetic value detail is supplementary. |
| Q3(b) Biodiversity threats and conservation | 4 | 35–38 | SUPPORTED | Threats and conservation measures are covered in the repository's Module 4 audit. |
| Q4(a) In-situ and ex-situ conservation | 4 | 39–40 | PARTIAL | Protected areas and ex-situ conservation are covered; botanical gardens and cryopreservation detail is supplementary. |
| Q4(b) Five biogeochemical cycles | 4 | — | SUPPLEMENTARY | The supplied notes do not sufficiently explain all five cycles. Diagrams are original study schematics, not copied PDF figures. |
| Q5(a) Global warming, greenhouse effect and indicators | 5 | 47–53 | SUPPORTED | Existing Module 5 answer/source audit covers greenhouse gases and climate indicators. |
| Q5(b) Global-warming effects in India | 5 | 47–53 | PARTIAL | General impacts are covered; India-specific contexts are supplementary and carry no unsupported statistics or event attribution. |
| Q6(a) Biodiversity and climate agreements | 5 | 52–54 | PARTIAL | CBD, CITES and Ramsar are covered; a complete climate-agreement overview is supplementary and needs official treaty verification. |
| Q6(b) EIA in India | 5 | 54–57 | PARTIAL | Statutory basis, project categories, public consultation and hydropower case material are covered; current legal sequence, thresholds and amendments need official-notification verification. |

## Question-count arithmetic discrepancy

The supplied prompt says nine subquestions and 27 variants. Its own complete question list contains:
- Q1(a): 1
- Q2(a): 1
- Q3(a–b): 2
- Q4(a–b): 2
- Q5(a–b): 2
- Q6(a–b): 2

That is **10 original subquestions**, not 9. To preserve all original wording and all six full questions, the implementation provides **10 question records × 3 formats = 30 answer variants**. No original subquestion is omitted to force the inconsistent 9/27 count.

## Assessment structure

The three alternative pairs are Q1 OR Q2, Q3 OR Q4, and Q5 OR Q6. Students choose one full question from each pair. Q1/Q2 carry one 5-mark subquestion; Q3/Q4/Q5/Q6 each carry two 5-mark subquestions. The resulting selection is 5 + 10 + 10 = 25 marks.

## IA-1 preservation

The existing IA-1 page and dataset are present in the PR base and remain separate. The IA-1 route, `IA1.jsx`, `ia1.js`, IA-1 answer content and IA-1 regression tests are not edited by this PR. The assessment centre retains the IA-1 card and makes only the IA-2 card available. IA-3 remains a future-ready placeholder.
