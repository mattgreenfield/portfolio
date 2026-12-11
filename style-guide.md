---
layout: layout.liquid
title: Style Guide
permalink: /style-guide/
templateEngineOverride: liquid
eleventyExcludeFromCollections: true
noindex: true
---

{%- comment -%}
Hidden reference page for the site's visual language. Not linked from anywhere and
marked noindex. Everything here uses the real tokens and components, so it stays in
sync with the site and follows the theme switcher.
{%- endcomment -%}

<article class="space-y-24 sm:space-y-32">
  <header>
    <h1 class="heading-xl">Style Guide</h1>
    <p class="max-w-[60ch] text-xl">Big type and scroll motion suit a small site: each piece of content gets one moment to itself, so six jobs and a short letter fill a page without padding it out. The <a class="link" href="/">home page</a> uses all of it.</p>
  </header>

  <section class="grid gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
    <h2 class="heading-3">Principles</h2>
    <ul class="grid gap-x-10 gap-y-6 sm:grid-cols-2">
      <li><h3 class="heading-5 mb-1">Type is the picture</h3><p>Headings are set as posters. Where there’s no image, a word at 120px does the job. The footer sets my name full width on every page.</p></li>
      <li><h3 class="heading-5 mb-1">One moment per idea</h3><p>A scroll effect earns its place by marking a new idea. Never pin or slow the page for longer than the content needs.</p></li>
      <li><h3 class="heading-5 mb-1">Motion is an enhancement</h3><p>Native CSS scroll-driven animations inside <code>@supports</code>. With reduced motion, in print, or in an older browser, every page is complete and static.</p></li>
      <li><h3 class="heading-5 mb-1">Flat paper, slightly askew</h3><p>Flat colour and cards with a small tilt (−1.5° to 1.5°). No soft drop shadows, no cards inside cards. The work timeline stays straight.</p></li>
      <li><h3 class="heading-5 mb-1">Room to breathe</h3><p>Sections are separated by space, not dividers or banners. When in doubt, add space before adding a shape.</p></li>
      <li><h3 class="heading-5 mb-1">Accent sparingly</h3><p>At most one sticker per section. Orange marks the thing to notice or press, never decoration.</p></li>
    </ul>
  </section>

  <section class="grid gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
    <h2 class="heading-3">Colour</h2>
    <div>
      <p class="mb-6 max-w-[60ch]">Five tokens do almost everything, set in <code>variables.css</code>. Themes in <code>themes.css</code> only swap these, so type and layout never change between themes. These swatches show the current theme; try the theme switcher. Hex values are the default theme.</p>
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <li class="rounded-2xl border border-rule bg-paper p-4 pt-20 text-base text-ink"><strong class="block">paper</strong>#f2ecdf</li>
        <li class="rounded-2xl border border-rule bg-card p-4 pt-20 text-base text-ink"><strong class="block">card</strong>#fffcf5</li>
        <li class="rounded-2xl bg-ink p-4 pt-20 text-base text-paper"><strong class="block">ink</strong>#1d2620</li>
        <li class="rounded-2xl bg-moss p-4 pt-20 text-base text-on-moss"><strong class="block">moss</strong>#3d5040</li>
        <li class="rounded-2xl bg-accent p-4 pt-20 text-base text-on-accent"><strong class="block">accent</strong>#f0641e</li>
      </ul>
      <p class="mt-6 max-w-[60ch]">Derived from those: <code>--faint</code> (unread letter words), <code>--muted</code> (labels) and <code>--rule</code> (borders). Text on colour uses <code>--on-moss</code> and <code>--on-accent</code>. In markup use the Tailwind names: <code>bg-paper</code>, <code>text-ink</code>, <code>bg-moss</code>, <code>text-on-moss</code>, <code>bg-accent</code>, <code>border-rule</code>, <code>text-muted</code>. Never hardcode greys or black; they break the dark themes.</p>
    </div>
  </section>

  <section class="grid gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
    <h2 class="heading-3">Type</h2>
    <dl class="divide-y divide-rule">
      <div class="grid gap-2 pb-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="heading-xl m-0">Heading XL</dt><dd class="m-0 text-base text-muted">Archivo 900 at 62.5% width, uppercase. <code>.heading-xl</code>. Section titles.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="heading-1 m-0">Heading 1</dt><dd class="m-0 text-base text-muted"><code>h1</code> or <code>.heading-1</code>. Job years.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="heading-2 m-0">Heading 2</dt><dd class="m-0 text-base text-muted"><code>h2</code> or <code>.heading-2</code>. Company names.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="heading-3 m-0">Heading 3</dt><dd class="m-0 text-base text-muted"><code>h3</code> or <code>.heading-3</code>. The last display size.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="heading-4 m-0">Heading 4</dt><dd class="m-0 text-base text-muted"><code>h4</code>–<code>h6</code> switch to Ridley Grotesk 600.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="m-0 font-display text-[clamp(1.6rem,1rem+2.6vw,2.9rem)] leading-[1.12] font-semibold font-stretch-80%">Letter text for the big statements.</dt><dd class="m-0 text-base text-muted">Archivo 600 at 80% width, sentence case. The letter paragraphs.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="m-0 text-2xl font-medium">Lead text in Ridley Grotesk.</dt><dd class="m-0 text-base text-muted">Ridley 500, <code>text-2xl</code>. Intros and short statements.</dd></div>
      <div class="grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="m-0">Body text stays Ridley Grotesk with a 1.55 line height and under 70 characters a line.</dt><dd class="m-0 text-base text-muted">Ridley 400. Blog posts and job dialogs.</dd></div>
      <div class="grid gap-2 pt-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-baseline sm:gap-6"><dt class="subheading m-0">Label text</dt><dd class="m-0 text-base text-muted"><code>.subheading</code>. Ridley 600, sentence case, muted.</dd></div>
    </dl>
  </section>

  <section class="grid gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
    <h2 class="heading-3">Motion</h2>
    <div class="min-w-0">
      <p class="mb-6 max-w-[60ch]">All in <code>assets/styles/motion.css</code>, using <code>animation-timeline</code> (supported in Chromium and Safari 26). With reduced motion, in print, or without support, the page shows its finished state.</p>
      <div class="overflow-x-auto">
        <table class="w-full min-w-[40rem] text-left text-base">
          <thead><tr class="border-b border-rule"><th class="py-3 pr-4">Class</th><th class="py-3 pr-4">Used on</th><th class="py-3 pr-4">Timeline</th><th class="py-3">Fallback</th></tr></thead>
          <tbody class="divide-y divide-rule">
            <tr><td class="py-3 pr-4"><code>.ink-fill</code> + <code>.ink-word</code></td><td class="py-3 pr-4">Letter text, word by word (words from the <code>inkWords</code> filter)</td><td class="py-3 pr-4">Paragraph view timeline, cover 18% to 56%</td><td class="py-3">Full ink</td></tr>
            <tr><td class="py-3 pr-4"><code>.motion-slap</code></td><td class="py-3 pr-4">Stickers</td><td class="py-3 pr-4"><code>view()</code>, entry 60% to cover 35%</td><td class="py-3">Static</td></tr>
            <tr><td class="py-3 pr-4"><code>.motion-stick</code></td><td class="py-3 pr-4">Hobby stickers</td><td class="py-3 pr-4"><code>view()</code>, entry 80% to cover 38%</td><td class="py-3">Static</td></tr>
            <tr><td class="py-3 pr-4"><code>.motion-deal</code></td></td><td class="py-3 pr-4">Stat and job cards</td><td class="py-3 pr-4"><code>view()</code>, entry 0% to 100%</td><td class="py-3">Static</td></tr>
            <tr><td class="py-3 pr-4"><code>.timeline-fill</code> + <code>.timeline-dot</code></td><td class="py-3 pr-4">Work history bar and dots</td><td class="py-3 pr-4">Bar fills as the list crosses the middle of the screen; each dot lights as it passes it</td><td class="py-3">Grey bar, ink dots</td></tr>
            <tr><td class="py-3 pr-4"><code>.motion-fan</code></td><td class="py-3 pr-4">Photo row (needs <code>--from</code>)</td><td class="py-3 pr-4"><code>view()</code>, entry 20% to cover 50%</td><td class="py-3">Static row</td></tr>
            <tr><td class="py-3 pr-4"><code>.name-letter</code></td><td class="py-3 pr-4">Footer name, letter by letter</td><td class="py-3 pr-4"><code>--page</code> (the content above the sticky footer), exit 0% to about 62%</td><td class="py-3">Static</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="grid gap-6 border-t border-rule pt-10 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-14">
    <h2 class="heading-3">Components</h2>
    <div class="space-y-10">
      <div class="flex flex-wrap items-center gap-4">
        {% include "components/button.liquid", type: "button", label: "Button" %}
        {% include "components/button.liquid", type: "button", label: "Ghost button", variant: "ghost" %}
        {% include "components/sticker.liquid", label: "Sticker" %}
        {% include "components/sticker.liquid", label: "Paper sticker", tone: "paper", rotate: 3 %}
      </div>
      <div class="flex flex-wrap items-center gap-6">
        {% include "components/hobby-sticker.liquid", name: "snare", width: 340, height: 330, rotate: -4 %}
        {% include "components/hobby-sticker.liquid", name: "pizza", width: 300, height: 340, rotate: 5 %}
        <p class="m-0 max-w-[40ch] text-base text-muted">Hobby stickers. Hover to curl the corner. SVGs in <code>assets/images/stickers/</code> share one scale and paper filter.</p>
      </div>
      <div class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {% include "components/stat-card.liquid", number: "12", label: "Card tone", note: "The default.", rotate: -1.5 %}
        {% include "components/stat-card.liquid", image: "assets/images/hobbies_01.png", alt: "Matt playing the drums with his mouth open", rotate: 1 %}
        {% include "components/stat-card.liquid", number: "6", label: "Moss tone", note: "For the one card that matters most.", tone: "moss", rotate: -1 %}
        {% include "components/stat-card.liquid", number: "3", label: "Accent tone", note: "Use sparingly.", tone: "accent", rotate: 1.5 %}
      </div>
      <p class="max-w-[60ch]">Parameters for each include are documented at the top of its file in <code>_includes/components/</code> and in <code>AGENTS.md</code>.</p>
    </div>
  </section>
</article>
