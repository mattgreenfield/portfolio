---
layout: layout.liquid
title: Components
path: /components
---

<section class="space-y-10">
  <h1 class="heading-1">Component Kitchen Sink</h1>
  <p class="max-w-3xl text-lg">Reusable Liquid includes for common UI building blocks used across the site.</p>

  <section class="space-y-4">
    <h2 class="heading-2">Headings</h2>
    <h2 class="heading-xl">Heading XL</h2>
    <h1 class="heading-1">Heading Level 1</h1>
    <h2 class="heading-2">Heading Level 2</h2>
    <h3 class="heading-3">Heading Level 3</h3>
    <h3 class="heading-1">Semantic h3 styled as heading-1</h3>
  </section>

  <section class="space-y-4">
    <h2 class="heading-2">Buttons</h2>
    <div class="flex flex-wrap items-center gap-3">
      {% include "components/button.liquid", href: "/cv", label: "Primary Link Button" %}
      {% include "components/button.liquid", type: "button", label: "Action Button" %}
    </div>
  </section>

  <section class="space-y-4">
    <h2 class="heading-2">Badges</h2>
    <div class="flex flex-wrap items-center gap-3">
      {% include "components/badge.liquid", label: "Default Badge" %}
      {% include "components/badge.liquid", class: "cv-badge", label: "Product Teams" %}
    </div>
  </section>

  <section class="space-y-4">
    <h2 class="heading-2">Cards</h2>
    {%- capture card_one -%}
      <div class="mb-2">
        <h3 class="heading-3">Paper Card</h3>
      </div>
      <p class="mb-0">Use the card include to wrap sections in the reusable paper style.</p>
    {%- endcapture -%}
    {% include "components/card.liquid", class: "paper-card", content: card_one %}

    {%- capture card_two -%}
      <div class="mb-2">
        <h3 class="heading-3">Custom Class Card</h3>
      </div>
      <p class="mb-4">Card include can take custom class names for page-specific variants.</p>
      {% include "components/button.liquid", href: "/hobbies", label: "See Hobbies" %}
    {%- endcapture -%}
    {% include "components/card.liquid", class: "paper-card cv-paper", content: card_two %}

  </section>
</section>
