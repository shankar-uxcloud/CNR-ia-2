# Premium Dark Mode

## Theme architecture
- Reuses the existing `settings.theme` field in the `vtu-examprep-v1` study record; no duplicate preference store is created.
- `light` and `dark` are explicit choices. `system` resolves from `prefers-color-scheme` and updates while the app is open.
- The HTML pre-paint script resolves the stored choice before React mounts, avoiding a saved-dark-to-light flash. The StudyProvider synchronizes root attributes and browser theme color.
- The existing neon accent palette and interface material modes remain independent axes. Shared dark surfaces and legacy aliases are centralized in `premium-dark-mode.css`.

## Color tokens
| Role | Value |
|---|---|
| Background | `#0B0D12` |
| Surface | `#121722` |
| Elevated surface | `#192231` |
| Secondary surface | `#202B3B` |
| Primary text | `#F5F7FC` |
| Secondary text | `#D0D8E5` |
| Muted text | `#A7B3C5` |
| Accent | `#8AB4FF` |
| Accent hover / focus | `#A9C7FF` |
| Border | `#354257` |
| Success / warning / error | `#65D6A5` / `#FFD27A` / `#FF8585` |

## Components updated
The shared semantic layer covers the application shell, cards, panels, form controls, dialogs, tables, code surfaces, status regions, source links and diagram containers. Existing routes continue to use the same settings provider and aliases. Individual route-specific diagrams and legacy components still need visual inspection; this PR does not claim every SVG or route has already passed manual review.

## Accessibility contrast results
Automated tests calculate contrast for primary, secondary, muted and link text against the dark canvas/surface. Focus indicators use a high-visibility outline and halo. Disabled controls remain legible and status roles retain textual labels. This is a token-level check, not a claim that every legacy component has passed a full WCAG audit.

## Responsive verification
The scheme chooser uses three columns where space allows and becomes a single column on narrow screens. Existing responsive layout and PWA viewport settings are preserved. Checks at 320, 360, 375, 390, 414, 430, 768 and desktop, and installed-PWA standalone checks, remain manual sign-off items.

## Screenshots
No browser screenshots are attached because a browser/device automation session was not available during implementation. Representative dashboard, learning hub, question-paper, IA, five-mark answer and diagram screenshots in both schemes are still required for visual sign-off.

## Test and build results
The added Node test suite checks stored preference validation, OS preference updates, pre-paint resolution, chooser semantics and WCAG contrast for core text tokens. The first CI attempt exposed three pre-existing source-contract tests that assumed only explicit light/dark preferences; those assertions were updated to include the new resolved system preference. The updated commit is awaiting a fresh CI run.
