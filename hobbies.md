---
layout: layout.liquid
title: Hobbies
path: /hobbies
templateEngineOverride: liquid
---

{%- capture hobbies_intro -%}

<section class="px-1 sm:px-2">
  <p class="subheading">Hobbies</p>
  <h1 class="heading-1">Away from work</h1>
  <p class="">
    I like playing my drums, walking my dog with my family and eating pizza.
  </p>
</section>
{%- endcapture -%}

{%- capture hobbies_links -%}

  <article >
    <h2 class="heading-2">Socials</h2>
    <ul class="mt-4 space-y-2 text-lg">
      <li><a class="link" target="_blank" rel="noopener noreferrer" href="https://github.com/mattgreenfield">Github</a></li>
      <li><a class="link" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/matt-greenfield-43737653/">LinkedIn</a></li>
      <li><a class="link" target="_blank" rel="noopener noreferrer" href="https://www.strava.com/athletes/175413">Strava</a></li>
      <li><a class="link" href="mailto:gmattgreenfield@gmail.com">Email</a></li>
    </ul>
  </article>
{%- endcapture -%}

<div class="space-y-8">
  {% include "components/card.liquid", class: "paper-card", content: hobbies_intro %}
  {% include "components/card.liquid", class: "paper-card", content: hobbies_links %}
  <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <figure class="large-nav__item">
      {% image "assets/images/hobbies_01.png", "Matt playing the drums with his mouth open", '900px' %}
    </figure>
    <figure class="large-nav__item">
      {% image "assets/images/hobbies_02.png", "Matt running in shorts and a coat while smiling", '900px' %}
    </figure>
    <figure class="large-nav__item">
      {% image "assets/images/hobbies_03.png", "A young Matt in front of a giant pizza", '900px' %}
    </figure>
  </section>  
</div>
