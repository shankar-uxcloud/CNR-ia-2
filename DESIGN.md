# CNR-IA-2 Design System

## 1. Overview

CNR-IA-2 adopts a Google AI-inspired direction: quiet neutral foundations, editorial hierarchy, spacious composition, lightweight controls and restrained accent colour. This is an adaptation for a VTU Conservation of Natural Resources study platform, not a Google product clone. Existing routes, academic datasets, marks, module mappings, bookmarks, reading preferences, theme settings and PWA behavior remain application-owned.

The unified layer is loaded after the existing page and responsive styles so it can normalize shared visual primitives without replacing the React + Vite + Tailwind architecture.

## 2. Tokens and foundations

The implementation lives in `src/styles/google-ai-design-system.css`. Semantic roles use the `--ds-*` namespace and bridge into established application aliases (`--bg-primary`, `--surface-primary`, `--text-primary`, `--border-color`, `--cyber-accent`, etc.).

- **Colour:** canvas, muted canvas, surface, raised/soft surface, primary/secondary/muted text, border/strong border, accent/strong/soft accent, accent foreground, success, warning, danger, info, focus and overlay. Light surfaces use cool near-white; dark surfaces use charcoal rather than pitch black.
- **Typography:** interface `--ds-font-interface` prefers Google Sans Flex / Google Sans when available and falls back to Inter/system UI. Academic prose uses Source Serif 4 / Georgia; code uses Roboto Mono / system monospace. Display, page title, section, subheading, body, secondary, label and caption sizes are separately tokenized.
- **Spacing:** `--ds-space-1` through `--ds-space-16` provide a 4px base with an 8px-led rhythm.
- **Radius:** control (12px), card (18px), panel (24px) and pill.
- **Elevation:** subtle, raised and dialog shadows.
- **Motion:** fast, standard and emphasis durations. Reduced-motion preferences disable nonessential animation and transitions.
- **Theme compatibility:** light, dark and Eye Comfort semantic values are provided. Existing Standard, Glass, Nebula OS and Holographic OS mode selectors and saved preference contract are retained; accent palettes remain supported through semantic aliases.

No new runtime dependency or remote font download is required. Font stacks degrade gracefully if the named families are not installed.

## 3. Anatomy and variants

- **Application shell:** existing header, sidebar, mobile navigation, breadcrumbs and page container retain their behavior; the unified layer normalizes their surfaces, borders, active navigation and focus treatments.
- **Cards:** neutral surface, consistent border and medium radius; hover uses subtle border/elevation rather than large glow.
- **Buttons and controls:** preserve existing component variants and handlers; primary controls use the semantic accent, secondary/ghost controls use neutral surfaces, and form controls inherit interface typography and theme surfaces.
- **Academic answers:** reading regions use a dedicated readable serif stack, controlled width and line-height; headings use the interface stack. Tables, blockquotes, code blocks and source links receive consistent tokens.
- **Navigation:** current route receives a soft accent surface and a clear leading indicator.
- **Dialogs and dropdowns:** shared panel radius, border, shadow and bounded viewport behavior.
- **Diagrams:** existing SVG semantic meaning colours remain independent of UI chrome tokens.

## 4. States and interactions

The layer styles existing default, hover, active, disabled and focus-visible states without replacing application event handlers. Existing loading skeletons and status roles remain in place. Status utility classes support success, warning, error/danger and informational feedback. Menus and dialogs retain their existing Escape and outside-click behavior in their owning components.

## 5. Accessibility

- Visible focus rings use the semantic focus token and are reinforced in forced-colors mode.
- Interactive controls have a 44px minimum block size in the unified layer.
- Controls inherit legible interface typography; placeholders use the muted text token.
- Reduced-motion preferences suppress nonessential animation, transition and smooth scrolling.
- Dialogs, navigation, tables and answer content keep their existing semantic markup and ARIA contracts.
- Responsive tables and code remain horizontally scrollable inside their own content region rather than forcing page-level overflow.
- Contrast-sensitive semantic states use dedicated foreground/background roles instead of accent-only meaning.

## 6. Content guidelines

- Preserve original VTU question wording, marks, module mappings, source references and academic answer depth.
- Use concise interface labels; reserve uppercase tracking for short metadata labels.
- Use headings to express answer structure, not decorative styling.
- Keep long-form academic content within the reading measure; use tables for comparisons and diagrams for processes or relationships.
- Use code typography only for identifiers, paths and literal code.

## 7. Anti-patterns

- Do not use accent colour for every surface or every heading.
- Do not apply large-radius pills to all cards or controls.
- Do not use glow, blur, gradients or motion as a substitute for hierarchy.
- Do not put long academic prose in condensed interface typography.
- Do not hide focus indicators, rely on hover-only affordances, or communicate status by colour alone.
- Do not introduce arbitrary one-off colours where a semantic token exists.
- Do not alter academic datasets or route behavior as part of a visual refresh.

## 8. Responsive behavior

The shared layer preserves the 320px minimum supported width, constrains content to the viewport, keeps reading regions and cards shrinkable, and makes tables/code scroll within their own regions. Mobile page gutters account for safe-area insets; dialogs, dropdowns and navigation remain bounded by dynamic viewport dimensions. Tablet receives a dedicated horizontal gutter. Existing responsive foundations continue to own page-specific grid and navigation breakpoints.

Target viewport QA widths: 320, 360, 375, 390, 414, 430 and 768px, plus desktop.

## 9. QA checklist

- [ ] Run `npm test` and inspect every failing test.
- [ ] Run `npm run build`.
- [ ] Inspect desktop and all seven target widths; verify no page-level horizontal overflow.
- [ ] Inspect light, dark, and Eye Comfort modes plus the existing accent palettes.
- [ ] Check dashboard, learning hub, Knowledge Universe, modules/resources, question papers, IA-1/IA-2, 2/5/10-mark answers, solved banks and study utilities.
- [ ] Keyboard-test navigation, menus, dialogs, forms and buttons; confirm focus visibility and Escape behavior.
- [ ] Inspect tables, diagrams, long answers, bookmarks and reading settings.
- [ ] Verify service-worker registration, offline shell/cache behavior and GitHub Pages base-path deployment.
- [ ] Capture before/after screenshots at representative mobile and desktop widths.
- [ ] Review the complete diff and confirm academic content and routes are unchanged.
