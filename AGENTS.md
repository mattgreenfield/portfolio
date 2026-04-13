# Repo Context Notes

This file captures working context and conventions for this portfolio repo so future changes stay consistent.

"Use the platform" - this one's important. Always prefer using native browser features than creating something custom. use the latest features as we only need to support the latest 18 months of browsers.

Obey the first rule of aria - only use it when absolutley neccessary. Prefer semantic HTML.

## Project Stack

- Static site: Eleventy (11ty)
- Templates/content: Liquid + Markdown
- Styling: Tailwind v4 + custom CSS files in `assets/styles/`
- Interactivity: Alpine.js
- Language/tooling: TypeScript (for authored JS), ESLint, Prettier

## Build And Dev Workflow

- Build scripts TS first, then 11ty:
  - `npm run build` -> `npm run build:scripts` + `npx @11ty/eleventy`
- Dev server:
  - `npm run dev`
- Type check:
  - `npm run typecheck`
- Lint:
  - `npm run lint`
- Format:
  - `npm run format`

## Key Paths

- Layout: `_includes/layout.liquid`
- Components: `_includes/components/`
- Global styles entry: `assets/styles/index.css`
- Theme vars: `assets/styles/variables.css`, `assets/styles/themes.css`
- Alpine source TS: `assets/scripts/alpine.ts`
- Generated Alpine JS: `assets/scripts/alpine.js` (ignored in git)

## Components

They are some reusable components that should be used before creating custom ones. These components should use Tailwind directly in the HTML rather than custom classes and @apply.
When creating a new UI that is repeated, create a new component.

## Template/Rendering Conventions

- Some pages use `templateEngineOverride: liquid` (e.g. `cv.md`, `hobbies.md`) to avoid Markdown wrapping/escaping include output.
- Component includes should avoid multiline HTML output that can be misinterpreted by Markdown contexts.
- Reusable components currently include:
  - `button.liquid`
  - `badge.liquid`
  - `card.liquid`
- `components/card.liquid` supports:
  - `class`: optional class string (default `paper-card`)
  - `flush`: optional boolean (`true`) to add `paper-card--flush` and remove default card padding

## Heading Sizing Contract

- Use native heading elements (`h1`..`h6`) directly in templates.
- When a non-default visual size is needed, set a utility class:
  - `heading-xl`
  - `heading-1` ... `heading-6`
- Sizing is controlled by utility classes in `assets/styles/reset.css`:
  - `.heading-xl`, `.heading-1` ... `.heading-6`
- Native heading tags and heading classes share the same size rules.

## Typography And Theme Conventions

- Typography is tokenized via CSS vars:
  - `--font-body`
  - `--font-heading`
- Default values live in `assets/styles/variables.css`.
- Theme-specific overrides live in `assets/styles/themes.css`.
- Tailwind font families reference vars (not hardcoded stacks) in `tailwind.config.ts`.

## Styling Conventions

- Prefer reusable component classes and contextual selectors over one-off duplicated heading styles.
- Do not use Tailwind arbitrary selector variants like `[&...]` in class attributes; they are considered a hack here. Use plain classes, semantic selectors, or small CSS rules instead.
- Reusable card style is `.paper-card` in `assets/styles/card.css`.
- Existing visual language should be preserved unless explicitly asked to redesign.

## User Working Preferences (Observed)

- Prefers practical incremental refactors over large rewrites.
- Prefers reusable components/includes when patterns repeat.
- Prefers cleaner architecture (single source of truth for JS/components/styles).
- Cares about avoiding over-nesting visual containers (e.g. no "cards inside cards" unless requested).
- Wants typography/theme controls to be variable-driven and theme-aware.
- For CV layouts, keep work history in a single flow section (not split into separate side panels), with job rows as two-column items: left for logo/name/meta and right for summary/actions.
- For CV hero content, quote can sit in the second column of a two-column split, but avoid introducing nested card containers.

## Known Gotchas

- Liquid variable names can leak across includes; prefer component-scoped variable names (`heading_tag`, `component_tag`, etc.).
- If heading/button include markup becomes multiline in markdown-rendered contexts, escaped HTML can appear.
- `postcss.config.ts` currently triggers a non-blocking Node warning during build about module type.

## Current Content Caveat

- `cv.md` currently contains in-progress custom content sections (e.g. `BIG QUOTE HERE`, print button stub).
- Treat CV as actively being edited; avoid "cleaning up" placeholder content unless asked.

## When Unsure

- Ask before changing:
  - visual direction
  - semantic/content rewrites
  - component API contracts
  - theme typography decisions

## When reviewing code

- ensure Tailwind classes are used directly in the HTML rather than via @apply
- ensure there are no spelling mistakes
- fix any whitespace of formatting issues automatically
- run eslint
- ensure the writing style is consistent and there are no contradictions in the CV and blog posts.
- check for broken links and broken HTML markup, missing closing tags for example.
