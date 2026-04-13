---json
{
    "layout": "layout.liquid",
    "title": "Matt Greenfield",
    "rules": [
        {
            "title": "Write code that’s easy to delete",
            "quote": "Code is a liability. Make it disposable.",
            "description": "Requirements change. Teams change. The best code isn’t the most clever — it’s the easiest to remove without breaking everything.",
            "image": ""
        },
        {
            "title": "Use the platform",
            "quote": "The browser is already a framework",
            "description": "HTML, CSS, and native APIs solve more problems than most libraries. The closer you stay to the platform, the more resilient and performant your code becomes.",
            "image": ""
        },
        {
            "title": "Prefer user needs over code simplicity",
            "quote": "Simple code is useless if the UX is wrong.",
            "description": "Clean code is valuable — but only if it serves the user. Sometimes the right UX is messy to implement. That’s fine.",
            "image": ""
        },
        {
            "title": "Question everything",
            "quote": "If it wasn’t proven, it’s an assumption.",
            "description": "Bugs, bad UX, and bad architecture often come from things nobody questioned.",
            "image": ""
        },
        {
            "title": "Be kind. Assume good intent.",
            "quote": "Strong opinions, loosely held — and respectfully shared.",
            "description": "Software is built by people. The best teams aren’t the smartest — they’re the safest to contribute in.",
            "image": ""
        },
        {
            "title": "Ship, learn, iterate",
            "quote": "Progress beats perfection.",
            "description": "",
            "image": ""
        },
        {
            "title": "Make the right thing the easy thing",
            "quote": "Good systems guide behaviour.",
            "description": "",
            "image": ""
        }
    ] 
}
---

<div class="space-y-16 lg:space-y-56 md:space-y-32">
<header class="mt-8 sm:mt-12">   
    <h1 class="heading-1 max-w-2xl mb-4">I build products on the web. With a focus on simplicity, performance, and continuous improvement.</h1>
    <div>
    {% include "components/button.liquid", href: "/cv", label: "View CV" %}
    </div>
</header>

<section class="grid gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-8">
    <a href="/blog" class="large-nav__item bg-red">
        <div class="absolute font-black text-9xl">
            <p>MASSIVE WORDS</p>
            <p>MASSIVE WORDS</p>
            <p>MASSIVE WORDS</p>
        </div>
        <span class="subheading p-4">Blog</span>
    </a>
    <a href="/cv" class="large-nav__item bg-green">
        <ul class="grid gap-2 grid-cols-3 absolute top-1/2 -translate-y-1/2 left-0 p-12">
        {%- for job in collections.job reversed -%}
            {%- if job.data.slug and job.data.name -%}
            <li id="{{ job.data.slug }}">
                {%- assign filename = "assets/images/" | append: job.data.slug | append: '.png' -%}
                {%- capture alt -%}The {{ job.data.name }} logo{%- endcapture -%}
                {%- image filename, alt, '180px' -%}
            </li>
            {%- endif -%}
        {%- endfor -%}
        </ul>
        <span class="subheading p-4">Jobs</span>
    </a>
    <a href="/hobbies" class="large-nav__item bg-blue">
        <span class="subheading p-4">Hobbies</span>
    </a>
</section>

<section class="relative">
    <!-- <h2 class="heading-xl ">I like to:</h2> -->
    <ul class="relative z-10 uppercase">
    {%- for item in rules -%}
    {%- assign item_margin_left = '0ch' -%}
    {%- case forloop.index0 -%}
        {%- when 1 -%}{%- assign item_margin_left = '12ch' -%}
        {%- when 2 -%}{%- assign item_margin_left = '3.5ch' -%}
        {%- when 4 -%}{%- assign item_margin_left = '11.5ch' -%}
        {%- when 6 -%}{%- assign item_margin_left = '4ch' -%}
    {%- endcase -%}
    <li class="heading-xl inline-block" style="margin-bottom: 0; font-weight: 900; line-height: 0.9; margin-left: {{ item_margin_left }};">
        {{ item.title }}.
    </li>
    {%- endfor -%}
    </ul>
</section>
<!-- 
<section data-rules-section class="relative">
    <h2 class="heading-xl ">I like to:</h2>
    <ul class="relative z-10 flex flex-col">
    {%- for item in rules -%}
    <li data-rule-item class="max-w-lg my-28 even:self-end">
        <h3 class="heading-1">{{ item.title }}</h3>
        <p class="heading-3">{{ item.quote }}</p>
        <p>{{ item.description }}</p>
    </li>
    {%- endfor -%}
    </ul>
</section> -->
</div>
