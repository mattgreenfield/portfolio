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

<div class="space-y-10 lg:space-y-28 md:space-y-12">
<header
class="mb-52 mt-10 text-center sm:mt-20 mx-auto max-w-xl"
x-data="homeHero"
@scroll.window.throttle.16ms="handleScroll"
>   
    <h1 class="heading-xl font-black">Welcome <br/> to Matt</h1>
    <p class="max-w-5xl mx-auto mb-8">I like working in small, collaborative teams, working alongside design and UX departments in component-driven, Agile workflows. I’m that guy that actually enjoys writing CSS!</p>
</header>

<section data-rules-section class="relative">
    <h2>My Rules and Philosophies</h2>
    <ul class="relative z-10 flex flex-col">
    {%- for item in rules -%}
    <li data-rule-item class="max-w-lg my-28 even:self-end">
        <h3 class="heading-1">{{ item.title }}</h3>
        <p class="heading-3">{{ item.quote }}</p>
        <p>{{ item.description }}</p>
    </li>
    {%- endfor -%}
    </ul>
</section>

<section aria-label="Primary sections" class="grid gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-8">
    <a href="/blog" class="large-nav__item bg-red">
        <div class="absolute font-black text-9xl">
            <p>MASSIVE WORDS</p>
            <p>MASSIVE WORDS</p>
            <p>MASSIVE WORDS</p>
        </div>
        <span class="subheading">Blog</span>
    </a>
    <a href="/cv" class="large-nav__item bg-green">
        <ul class="grid gap-2 grid-cols-3 absolute top-1/2 -translate-y-1/2 left-0 p-12">
        {%- for job in collections.job reversed -%}
            <li id="{{ job.data.slug }}">
                {%- assign filename = "assets/images/" | append: job.data.slug | append: '.png' -%}
                {%- capture alt -%}The {{ job.data.name }} logo{%- endcapture -%}
                {%- image filename, alt, '180px' -%}
            </li>
        {%- endfor -%}
        </ul>
        <span class="subheading">Jobs</span>
    </a>
    <a href="/hobbies" class="large-nav__item bg-blue">
        <span class="subheading">Hobbies</span>
    </a>
</section>
</div>
