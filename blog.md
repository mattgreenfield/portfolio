---
layout: layout.liquid
title: Blog
path: /blog
pagination:
  data: collections.blog
  size: 8
  alias: posts
permalink: "{% if pagination.pageNumber == 0 %}/blog/{% else %}/blog/page/{{ pagination.pageNumber | plus: 1 }}/{% endif %}"
---

<section>
  <div class="mb-8">
    <h1 class="heading-1">Blog</h1>
  </div>
  <ul class="border-t border-black/10">
    {%- for post in posts -%}
      {%- assign summary = post.data.excerpt | default: post.templateContent | strip_html | strip_newlines | truncatewords: 34 -%}
      <li class="border-b border-black/10">
        <a class="blog-story-link block py-8 no-underline transition-colors sm:py-10" href="{{ post.url }}">
          <h2 class="heading-2">{{ post.data.title }}</h2>
          <p class="mb-3 max-w-4xl text-lg leading-relaxed sm:text-xl">{{ summary }}</p>
          <p class="text-base text-gray-600">{{ post.date | date }}</p>
        </a>
      </li>
    {%- endfor -%}
  </ul>

{%- if pagination.pages.length > 1 -%}

<nav class="mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-black/10 pt-6 sm:mt-10 sm:justify-between" aria-label="Blog pages">
{%- if pagination.href.previous -%}
{% include "components/button.liquid", label: "Previous", href: pagination.href.previous, class: "inline-flex items-center text-base" %}
{%- else -%}
<span class="inline-flex cursor-not-allowed items-center rounded-xl border border-black/20 px-4 py-2 text-base opacity-50">Previous</span>
{%- endif -%}

      <ol class="flex items-center gap-2">
        {%- for entry in pagination.pages -%}
          {%- assign pageNumber = forloop.index -%}
          <li>
            {%- if pagination.pageNumber == forloop.index0 -%}
              <span class="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-black/80 bg-black px-3 text-base text-white" aria-current="page">{{ pageNumber }}</span>
            {%- else -%}
              {% include "components/button.liquid", label: pageNumber, href: pagination.hrefs[forloop.index0], class: "inline-flex min-h-10 min-w-10 items-center justify-center px-3 text-base" %}
            {%- endif -%}
          </li>
        {%- endfor -%}
      </ol>

      {%- if pagination.href.next -%}
        {% include "components/button.liquid", label: "Next", href: pagination.href.next, class: "inline-flex items-center text-base" %}
      {%- else -%}
        <span class="inline-flex cursor-not-allowed items-center rounded-xl border border-black/20 px-4 py-2 text-base opacity-50">Next</span>
      {%- endif -%}
    </nav>

{%- endif -%}

</section>
