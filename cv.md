---
layout: layout.liquid
title: CV
templateEngineOverride: liquid
---

{%- capture cv_content -%}

<article class="cv-shell">
    <header class="cv-shell__toolbar">
        <div class="cv-shell__title">
            <span class="cv-shell__icon" aria-hidden="true">⌂</span>
            <div>
                <h1 class="heading-5">Matt Greenfield CV</h1>
                <p class="cv-shell__subtitle">Senior Frontend Developer</p>
            </div>
        </div>
        <div class="cv-shell__actions print:hidden">
            {% include "components/button.liquid", type: "button", onclick: "window.print()", class: "cv-shell__action", label: "Print" %}
        </div>
    </header>

    <div class="cv-shell__content">
        <section class="cv-shell__split">
            <section class="cv-keyfinding">
                {% include "components/badge.liquid", label: "Key Finding #2" %}
                <p>I am an experienced frontend developer who has worked with React and Vue (both with Typescript). I like working in small, collaborative teams alongside design and UX.</p>
                <p>Participants place enormous trust in recommendations from friends, family, and trusted colleagues, especially those who share similar styles of working and values.</p>
                <p>This is why I focus on clarity, strong collaboration, and practical outcomes over process theatre.</p>
            </section>

            <section class="cv-quote">
                <div class="cv-quote__mark" aria-hidden="true">❝</div>
                <p>I honestly believe social media influences and recommendations from friends, family, and trusted peers play a really big role in decision making.</p>
                <p>It matters even more when people share similar challenges, goals, and context. That kind of advice is actually real and specific.</p>
            </section>
        </section>

        <section class="cv-work-list">
            <h2 id="work-history" class="heading-2">Work History</h2>
            <ul class="divide-y">
            {%- for job in collections.job reversed -%}
                <li class="grid gap-5 border-b border-black/10 py-6 md:grid-cols-[auto_60%] md:gap-8 items-start" id="{{ job.data.slug }}">
                    <div class="flex items-center gap-3">
                        {%- assign filename = "assets/images/" | append: job.data.slug | append: '.png' -%}
                        {%- capture alt -%}The {{ job.data.name }} logo{%- endcapture -%}
                        <div class="cv-story-logo-media">
                            {%- image filename, alt, '180px' -%}
                        </div>
                        <h3 class="heading-3 mb-0">{{ job.data.name }}</h3>
                    </div>
                    <div>
                        <p>{{ job.templateContent | strip_html | strip_newlines | truncatewords: 34 }}</p>
                         <p class="subheading">{{ job.data.job }} · {{ job.date | date }} - {% if job.data.endDate %}{{ job.data.endDate | date }}{% else %}present{% endif %}</p>
                        {% include "components/button.liquid", type: "button", class: "cv-shell__action", onclick: "this.closest('.cv-work-item').querySelector('dialog').showModal()", label: "More details" %}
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
                </li>
            {%- endfor -%}
            </ul>
        </section>

        <section class="cv-meta">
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
                <ul class="cv-skill-list" aria-label="Core skills">
                    <li>React</li>
                    <li>Vue</li>
                    <li>Typescript</li>
                    <li>Design Systems</li>
                    <li>Accessibility</li>
                    <li>Performance</li>
                    <li>Unit Testing</li>
                    <li>Mentoring</li>
                </ul>
            </section>
        </section>
    </div>

</article>

{%- endcapture -%}
{% include "components/card.liquid", class: "paper-card", flush: true, content: cv_content %}
