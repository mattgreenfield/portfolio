---
layout: layout.liquid
title: Hobbies
path: /hobbies
templateEngineOverride: liquid
---

{%- capture hobbies_content -%}

  <section class="hobbies-hero rounded-3xl border border-black/10 px-5 py-8 sm:px-8 sm:py-10">
    <p class="mb-2 text-sm uppercase tracking-[0.18em] text-gray-600">Away from work</p>
    <h1 class="heading-1">Drums, running, side projects, and making things for fun.</h1>
    <p class="max-w-3xl text-lg leading-relaxed sm:text-xl">
      I like hobbies that feel creative and physical. Most weeks that means time on the kit, getting miles in, and tinkering with small web ideas.
    </p>
  </section>

  <section class="mt-8 grid gap-4 md:grid-cols-2">
    <article class="hobbies-panel rounded-3xl border border-black/10 bg-white/65 p-5 sm:p-7">
      <h2 class="heading-2">Socials</h2>
      <ul class="mt-4 space-y-2 text-lg">
        <li><a class="link" target="__blank" href="https://github.com/mattgreenfield">Github</a></li>
        <li><a class="link" target="__blank" href="https://www.linkedin.com/in/matt-greenfield-43737653/">LinkedIn</a></li>
        <li><a class="link" target="__blank" href="https://www.strava.com/athletes/175413">Strava</a></li>
        <li><a class="link" href="mailto:gmattgreenfield@gmail.com">Email</a></li>
      </ul>
    </article>

    <article class="hobbies-panel rounded-3xl border border-black/10 bg-white/65 p-5 sm:p-7">
      <h2 class="heading-2">Cool Stuff</h2>
      <ul class="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed">
        <li>Building side projects like a football word game and this portfolio.</li>
        <li>Keeping a regular running rhythm to clear my head.</li>
        <li>Collecting ideas for UI motion and interaction details from real products.</li>
      </ul>
    </article>

  </section>

  <section class="hobbies-gallery-section mt-10">
    <h2 class="heading-2">Drumming Photos</h2>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <figure class="hobbies-gallery__item">
        {% image "assets/images/hobbies_01.png", "Matt playing the drums with his mouth open", '900px' %}
      </figure>
      <figure class="hobbies-gallery__item">
        {% image "assets/images/hobbies_02.png", "Matt running in shorts and a coat while smiling", '900px' %}
      </figure>
      <figure class="hobbies-gallery__item">
        {% image "assets/images/hobbies_03.png", "A young Matt in front of a giant pizza", '900px' %}
      </figure>
    </div>
  </section>
{%- endcapture -%}
{% include "components/card.liquid", class: "paper-card", content: hobbies_content %}
