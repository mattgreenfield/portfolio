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
- Scroll-driven motion: `assets/styles/motion.css`
- Style guide (hidden, noindex): `style-guide.md` at `/style-guide/`. Keep it in step when tokens, type, motion or components change. Set `noindex: true` in front matter to hide any page from search engines.
- Alpine source TS: `assets/scripts/alpine.ts`
- Generated Alpine JS: `assets/scripts/alpine.js` (ignored in git)

## Components

They are some reusable components that should be used before creating custom ones. These components should use Tailwind directly in the HTML rather than custom classes and @apply.
When creating a new UI that is repeated, create a new component.

## Template/Rendering Conventions

- The site is a single page: `letter.md` is the home page (`/`). Job details come from the `jobs/` collection, which has `permalink: false` so jobs only appear in the home page dialogs. Add `compact: true` to a job's front matter to show it as a short row (dates, name, role and button, no tagline) in the timeline. The other pages are hidden (noindex, excluded from collections): the style guide, and the print-first CV at `/cv/`. The footer button links to `/cv/?print`, which opens the browser print dialog on load. Print layout uses `print:` utilities plus the `@page` rule in `index.css`. Old URLs are redirected in `_redirects`.
- Pages use `templateEngineOverride: liquid` (e.g. `letter.md`) to avoid Markdown wrapping/escaping include output.
- Component includes should avoid multiline HTML output that can be misinterpreted by Markdown contexts.
- Reusable components currently include:
  - `button.liquid` (`variant`: `solid` default, or `ghost` for use on coloured cards)
  - `card.liquid`
  - `sticker.liquid` (tilted pill; `label`, optional `href`, `rotate` in degrees, `tone`: `accent` or `paper`)
  - `stat-card.liquid` (tall tilted card; `number`, `label`, `note`, `tone`: `card`/`moss`/`accent`, `rotate`, or `image` + `alt` for a photo)
  - `hobby-sticker.liquid` (die-cut paper illustration from `assets/images/stickers/{name}.svg`; `name`, `width` + `height` (the SVG viewBox), `rotate`, `curl` (hover lift as a fraction of the width), `class` for placement). Corner curls on hover via `assets/styles/hobby-sticker.css`. The SVGs are plain art drawn at one scale (keep a ~25-unit margin round the art); the die-cut border comes from the `#sticker-paper` filter in `hobby-sticker-filters.liquid` (included once in the layout), coloured by the `--sticker-edge` token (`--card`, or `--ink` on the dark themes). Crease marks in the SVGs stay under 1/3 opacity so the filter doesn't grow the border round them.
  - `job-dialog.liquid`
  - `theme-picker.liquid` (popover menu of theme previews, in the sticky header)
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
  - `--font-body` (Ridley Grotesk, the text face)
  - `--font-heading` (Archivo variable, self-hosted, used at 62.5% width / 900 for display)
- `h1`–`h3` and `.heading-xl`/`.heading-1`–`.heading-3` are display headings: Archivo, condensed, uppercase. `h4`–`h6` and `.heading-4`–`.heading-6` use the text face.
- Colour tokens: `--paper`, `--card`, `--ink`, `--moss`, `--on-moss`, `--accent`, `--on-accent`, plus derived `--faint`, `--muted`, `--rule`.
- Default values live in `assets/styles/variables.css`.
- Theme-specific overrides live in `assets/styles/themes.css`. A theme only swaps colour tokens; type, layout and motion never change per theme. The one deliberate exception is the joke "Slop" theme (`assets/styles/theme-slop.css`), which also restyles headings, cards, stickers and buttons in the style of a generic AI poster. Keep it in its own file, scoped to `.theme--slop`. Its brush and splatter SVGs are in `assets/slop/` and its fonts (Knewave, Bangers, Permanent Marker, with licences) in `assets/fonts/slop/`; both only download when the theme is active. It relies on the hook classes `button`, `sticker` and `stat-card` in those components, so keep them. Theme class names must match the list in `_includes/components/theme-picker.liquid`, which is the single source of themes (Alpine reads the radio values). To add a theme, add its palette to `themes.css` and an entry to that list.
- Tokens are mapped to Tailwind in the `@theme inline` block in `assets/styles/index.css` (`bg-paper`, `text-ink`, `bg-moss`, `text-on-moss`, `bg-accent`, `border-rule`, `text-muted`, `font-display`, `rounded-card`). Never hardcode colours like `text-gray-600` or `border-black/10`; they break the dark themes.

## Styling Conventions

- Prefer reusable component classes and contextual selectors over one-off duplicated heading styles.
- Do not use Tailwind arbitrary selector variants like `[&...]` in class attributes; they are considered a hack here. Use plain classes, semantic selectors, or small CSS rules instead.
- Reusable card style is `.paper-card` in `assets/styles/card.css` (in the components layer, so utilities like `bg-moss` override it).
- Existing visual language should be preserved unless explicitly asked to redesign.

## Visual Language

- Type is the picture: big condensed uppercase headings do the work where there's no image. The footer sets the name full width on every page.
- Lots of space between sections. Separate with space, not dividers or banners.
- Flat colour, no soft drop shadows. Cards may tilt slightly (−1.5° to 1.5°); the work timeline stays straight.
- Accent sparingly: at most one sticker per section. The hobby illustration stickers by the letter are the exception: they're decoration, not accent.
- Motion uses native CSS scroll-driven animations only (`animation-timeline: view()`), from the classes in `motion.css`. It must be an enhancement: everything is complete and readable with reduced motion, in print, and in browsers without support.
- Ink-fill paragraphs: wrap the text with the `inkWords` filter and add `ink-fill` to the paragraph. Keep stickers and other includes outside the filtered string.

## User Working Preferences (Observed)

- Prefers practical incremental refactors over large rewrites.
- Prefers reusable components/includes when patterns repeat.
- Prefers cleaner architecture (single source of truth for JS/components/styles).
- Cares about avoiding over-nesting visual containers (e.g. no "cards inside cards" unless requested).
- Wants typography/theme controls to be variable-driven and theme-aware.
- Keep work history as a single timeline (bar and dots), not split into separate panels.

## Known Gotchas

- Liquid variable names can leak across includes; prefer component-scoped variable names (`heading_tag`, `component_tag`, etc.).
- If heading/button include markup becomes multiline in markdown-rendered contexts, escaped HTML can appear.
- `postcss.config.ts` currently triggers a non-blocking Node warning during build about module type.

## Language

- Always write in UK English (optimise, colour, behaviour, organisation, licence as a noun).
- This applies to all content, UI copy and comments. When editing existing content, convert US spellings to UK.
- Brand and product names keep their official casing (JavaScript, TypeScript, GitHub).

## Tone Of Voice

Draft guide, based on the home page letter and job content. New writing should follow it.

- First person, plain and direct. Write the way you'd explain it to a colleague.
- Confident, not boastful. Let specifics do the work: numbers, outcomes, trade-offs.
- Short sentences. Cut filler words ("really", "very", "in order to").
- Avoid buzzwords and hype ("synergy", "rockstar", "cutting-edge").
- Be honest about trade-offs and what didn't work.
- Warm and a little informal is fine; sarcasm and in-jokes aren't.
- Job titles and post titles use Title Case.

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
- ensure the writing style is consistent and there are no contradictions between the letter and the job content.
- check for broken links and broken HTML markup, missing closing tags for example.
