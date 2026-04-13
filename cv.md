---
layout: layout.liquid
title: CV
templateEngineOverride: liquid
---

{%- capture cv_content -%}

<article class="cv-shell">
    <header class="cv-shell__toolbar print:hidden">
        <div class="flex items-center gap-4">
            <span class="cv-shell__icon" aria-hidden="true">⌂</span>
            <div>
                <h1 class="heading-5 mb-0">Matt Greenfield CV</h1>
                <p class="text-base text-gray-600">Senior Frontend Developer</p>
            </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 sm:justify-end">
            {% include "components/button.liquid", type: "button", onclick: "window.print()", class: "cv-shell__action", label: "Print" %}
        </div>
    </header>

    <div class="cv-shell__content">
        <section class="grid gap-8 border-b border-black/10 pb-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-10 print:pb-0 print:border-0">
            <section class="space-y-4">
                <div class="print:hidden">
                {% include "components/badge.liquid", label: "About me" %}
                </div>
                <p>I build fast, scalable frontend systems and the products they power. I’m comfortable working without a perfect brief, taking ownership of outcomes and turning ideas into production-ready features.</p>
                <p>I enjoy working as a product engineer, partnering closely with design and product to shape solutions, test ideas, and improve user outcomes. More recently, I’ve been exploring AI-assisted and agentic development workflows to speed up iteration and enable teams to experiment more effectively.</p>
            </section>
            <section class="font-sans print:hidden md:border-l md:border-black/10 md:pl-8">
                <div class="cv-quote__mark" aria-hidden="true">❝</div>
                <p class="heading-2 leading-tight">Use the platform, question everything and put the user first.</p>
            </section>
        </section>

        <section>
            <h2 id="work-history" class="heading-2 print:mt-0">Work History</h2>
            <ul class="divide-y">
            {%- for job in collections.job reversed -%}
                {%- if job.data.slug and job.data.name -%}
                    {%- capture cv_work_left -%}
                    <div class="flex items-center gap-3">
                        {%- assign filename = "assets/images/" | append: job.data.slug | append: '.png' -%}
                        {%- capture alt -%}The {{ job.data.name }} logo{%- endcapture -%}
                        <div class="cv-story-logo-media">
                            {%- image filename, alt, '180px' -%}
                        </div>
                        <h3 class="heading-3 mb-0 print:mt-0">{{ job.data.name }}</h3>
                    </div>
                    {%- endcapture -%}

                    {%- capture cv_work_right -%}
                    <div class="space-y-4">
                        {%- assign cv_job_summary = job.data.summary | default: job.templateContent | strip_html | strip_newlines -%}
                        <p>{{ cv_job_summary }}</p>
                        <p class="subheading print:mb-0">{{ job.data.job }} · {{ job.date | date }} - {% if job.data.endDate %}{{ job.data.endDate | date }}{% else %}present{% endif %}</p>
                        <div class="print:hidden">
                        {% include "components/button.liquid", type: "button", onclick: "this.closest('.cv-work-item').querySelector('dialog').showModal()", label: "More details" %}
                        </div>
                    </div>

                    <dialog class="cv-modal m-auto inset-0 max-h-[calc(100vh-2.5rem)] w-[min(52rem,calc(100vw-2rem))] rounded-[18px] border border-black/15 bg-[var(--color-page-bg)] p-0 text-[var(--color-text)]" onclick="if (event.target === this) this.close()">
                        <article class="p-5 sm:p-8">
                            <header class="mb-4 flex items-start justify-between gap-4 border-b border-black/10 pb-4">
                                <div>
                                    <h4 class="mb-1 text-2xl">{{ job.data.name }}</h4>
                                    <p class="text-base text-gray-600">{{ job.data.job }} · {{ job.date | date }} - {% if job.data.endDate %}{{ job.data.endDate | date }}{% else %}present{% endif %}</p>
                                </div>
                                <form method="dialog">
                                    <button type="submit" class="inline-flex rounded-xl border border-black/20 px-4 py-1.5 text-base transition-colors hover:bg-black/5">Close</button>
                                </form>
                            </header>
                            <div class="space-y-4 text-lg">{{ job.templateContent }}</div>
                            {%- if job.data.images and job.data.images.size > 0 -%}
                            <div class="mt-6 grid gap-4 sm:grid-cols-2">
                                {%- for path in job.data.images -%}
                                {% assign filename = "assets/images/" | append: path %}
                                {%- capture screenshotAlt -%}A screenshot of work completed at {{ job.data.name }}{%- endcapture -%}
                                <figure class="cv-modal__gallery-item">
                                    {% image filename, screenshotAlt, '900px' %}
                                </figure>
                                {%- endfor -%}
                            </div>
                            {%- endif -%}
                        </article>
                    </dialog>
                    {%- endcapture -%}

                {% include "components/split-list-item.liquid", id: job.data.slug, left: cv_work_left, right: cv_work_right %}
                {%- endif -%}
            {%- endfor -%}
            </ul>
        </section>

        <section class="grid gap-8 pb-2 print:grid-cols-[auto_1fr] md:grid-cols-[auto_1fr] md:gap-10">
            <section>
                <h2 id="contact-info" class="heading-3">Contact</h2>
                <ul class="cv-contact-list">
                    <li><strong class="subheading">Phone</strong><a href="tel:07891799914">07891 799 914</a></li>
                    <li><strong class="subheading">Email</strong><a href="mailto:gmattgreenfield@gmail.com">gmattgreenfield@gmail.com</a></li>
                    <li><strong class="subheading">Web</strong><a href="https://www.mattgreenfield.com">mattgreenfield.com</a></li>
                    <li><strong class="subheading">LinkedIn</strong><a href="https://www.linkedin.com/in/matt-greenfield-43737653/">/in/matt-greenfield-43737653</a></li>
                </ul>
            </section>

            <section>
                <h2 class="heading-3">Core Skills</h2>
                <ul class="flex flex-wrap gap-x-2 gap-y-3">
                    <li class="badge">TypeScript</li>
                    <li class="badge">React</li>
                    <li class="badge">Performance Optimization</li>
                    <li class="badge">Vue</li>
                    <li class="badge">Design Systems</li>
                    <li class="badge">Preact</li>
                    <li class="badge">Component Architecture</li>
                    <li class="badge">Experimentation</li>
                    <li class="badge">Multi-tenant Frontends</li>
                    <li class="badge">Analytics</li>
                    <li class="badge">CI/CD</li>
                    <li class="badge">Developer Tooling</li>
                    <li class="badge">AI-assisted Development</li>
                </ul>
            </section>
        </section>
    </div>

</article>

{%- endcapture -%}
{% include "components/card.liquid", class: "paper-card", flush: true, content: cv_content %}
