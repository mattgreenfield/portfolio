---
layout: layout.liquid
title: Matt Greenfield CV
permalink: /cv/
templateEngineOverride: liquid
eleventyExcludeFromCollections: true
noindex: true
skills:
  - TypeScript
  - React
  - Performance Optimisation
  - Vue
  - Design Systems
  - Preact
  - Component Architecture
  - Experimentation
  - Multi-tenant Frontends
  - Analytics
  - CI/CD
  - Developer Tooling
  - AI-assisted Development
---

{%- comment -%}
Hidden, print-first CV. The footer "Print or save my CV" button links here with ?print,
which opens the browser's print dialog on load. On screen it's a plain document with a
print button; in print the site header shows the logo and URL and the footer is hidden.
{%- endcomment -%}

<article class="mx-auto max-w-3xl space-y-12 print:max-w-none print:space-y-6 print:text-sm" x-init="new URLSearchParams(location.search).has('print') && $nextTick(() => window.print())">
  <header class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h1 class="heading-1 mb-2">Matt Greenfield</h1>
      <p class="subheading m-0">Software Engineering Manager · Brighton, UK</p>
    </div>
    <div class="print:hidden">{% include "components/button.liquid", type: "button", x_on_click: "window.print()", label: "Print or save as PDF" %}</div>
  </header>

  <ul class="flex flex-wrap gap-x-6 gap-y-2 text-base print:text-sm">
    <li><a class="link" href="mailto:gmattgreenfield@gmail.com">gmattgreenfield@gmail.com</a></li>
    <li><a class="link" href="tel:07891799914">07891 799 914</a></li>
    <li><a class="link" href="https://www.mattgreenfield.com">mattgreenfield.com</a></li>
    <li><a class="link" href="https://www.linkedin.com/in/matt-greenfield-43737653/">linkedin.com/in/matt-greenfield-43737653</a></li>
  </ul>

  <section class="space-y-4 text-lg print:space-y-2 print:text-sm" aria-labelledby="cv-about">
    <h2 id="cv-about" class="heading-3 mb-4 print:mb-2">About Me</h2>
    <p>I’m a senior frontend developer focused on small SaaS product teams, especially where the brief is still evolving and delivery speed matters. I turn ambiguous ideas into fast, maintainable frontend systems that can keep up with product change.</p>
    <p>My strongest work sits at the intersection of product and engineering: experimentation, performance, component architecture, and practical tooling that helps teams ship with confidence. I partner closely with design and product to move quickly without building long-term complexity.</p>
  </section>

  <section aria-labelledby="cv-work">
    <h2 id="cv-work" class="heading-3 mb-6 print:mb-3">Work History</h2>
    <ol class="space-y-8 print:space-y-4">
      {%- for job in collections.job reversed -%}
        {%- if job.data.slug and job.data.name -%}
          <li class="grid items-baseline gap-1 break-inside-avoid sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8 print:grid-cols-[8rem_minmax(0,1fr)] print:gap-6">
            <p class="m-0 font-semibold text-muted">{{ job.date | date: "yyyy" }} to {% if job.data.endDate %}{{ job.data.endDate | date: "yyyy" }}{% else %}now{% endif %}</p>
            <div>
              <h3 class="heading-4 mb-1">{{ job.data.name }}</h3>
              <p class="subheading mb-2">{{ job.data.job }}</p>
              <p class="m-0">{{ job.data.summary }}</p>
            </div>
          </li>
        {%- endif -%}
      {%- endfor -%}
    </ol>
  </section>

  <section class="break-inside-avoid" aria-labelledby="cv-skills">
    <h2 id="cv-skills" class="heading-3 mb-4 print:mb-2">Core Skills</h2>
    <ul class="flex flex-wrap gap-2">
      {%- for skill in skills -%}
        <li class="rounded-full border border-rule px-3 py-1 text-sm font-semibold print:px-2 print:py-0.5 print:text-xs">{{ skill }}</li>
      {%- endfor -%}
    </ul>
  </section>
</article>
