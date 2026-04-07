---json
{
    "layout": "layout.liquid",
    "title": "Matt Greenfield",
    "headerStrings": ["work for everyone", "work on all devices", "load fast", "convert", "just work"],
    "sideProjects": [
        { "title": "Football wordle", "href": "https://github.com/mattgreenfield/football-quiz" },
        { "title": "Portfolio", "href": "https://github.com/mattgreenfield/portfolio" }
    ],
    "favouriteThings": [
        {
            "name": "Drums",
            "image": "hobbies_01.png",
            "altText": "Matt playing the drums. His mouth is wide open",
            "dotClasses": "bottom-[90px] -left-8"
        },
        {
            "name": "Running",
            "image": "hobbies_02.png",
            "altText": "Matt running in shorts and a coat. He is smiling",
            "dotClasses": "-top-4 -left-4"
        },
        {
            "name": "Pizza",
            "image": "hobbies_03.png",
            "altText": "A 4 year old, sat in front of a giant pizza. His mouth is wide open in awe",
            "dotClasses": "top-10 -right-10"
        }
    ]   
}
---

<div class="space-y-10 lg:space-y-28 md:space-y-12">
<header 
class="mb-10 mt-10 sm:mt-20"
x-data="{ 
    scrolled: 0,
    strings: ['work for everyone', 'work on all devices', 'convert', 'just work' ],
    currentIndex: -1,
    headerScrollPerc: 0,
    toTop: 218.5,
    handleScroll(e) {
        this.setScrollPerc();
    },
    setScrollPerc() {
        const top = $root.getBoundingClientRect().top;
        if (top < -this.toTop ) return;
        this.headerScrollPerc = top / 1.2;
    },
    init() {
        this.toTop = window.pageYOffset + $root.getBoundingClientRect().top
        this.setScrollPerc();
        const incrementString = () => {
            if (this.currentIndex === this.strings.length - 1) {
                this.currentIndex = 0;
            }
            this.currentIndex = this.currentIndex + 1;
            window.setTimeout(incrementString, 2200);
        }
        incrementString();
    },
}"
@scroll.window.throttle.16ms="handleScroll"
>
    <div class="flex gap-10">
    <div class="mb-10">
        <h1 class="font-semibold text-xl sm:text-2xl md:text-4xl">
            <span class="sm:block">
                Hey, I’m Matt,
            </span>
            a frontend<br class="sm:hidden" /> developer creating <br class="hidden sm:block" />interfaces that&nbsp;<span class="relative block sm:inline h-[1em]">
            {%- for string in headerStrings -%}
                <span x-show="currentIndex === {{forloop.index0}}" x-cloak
                    class="absolute w-screen"
                    x-transition:enter="transition duration-1000"
                    x-transition:enter-start="transform translate-y-1/2 opacity-0"
                    x-transition:enter-end="transform translate-y-0 opacity-1"
                    x-transition:leave="transition duration-1000"
                    x-transition:leave-start="transform"
                    x-transition:leave-end="transform -translate-y-1/2 opacity-0"
                >{{ string }}.</span>
            {%- endfor -%}</span>
        </h1>
        <p class="max-w-screen-sm mb-8">I like working in small, collaborative teams, working alongside design and UX departments in component-driven, Agile workflows. I’m that guy that actually enjoys writing CSS!</p>
        <div class="flex gap-4">
            <a href="/cv" class="button"><span>Find out more</span></a>
        </div>
    </div>
    
    <!-- <div class="info-box">
        <h2 class="text-lg">I'm looking for work</h2>
        <p>I'm currently looking for remote or hybrid frontend developer roles in Sussex. <a class="font-semibold link" href="mailto:gmattgreenfield@gmail.com">Please get in touch</a></p>
    </div> -->
</header>

<section>
    <div class="flex justify-between">
        <h2 class="mb-4">Employment</h2>
        <div>
            <a href="/cv" class="link">View All</a>
        </div>
    </div>
    {%- assign jobs = collections.job | reverse -%}
    {%- assign job = jobs[0] -%}
    <div class="card">
        <div class="flex gap-4 items-start mb-2 flex-wrap">
            <div class="w-10 h-10">
            {%- assign filename = "assets/images/" | append: job.data.slug | append: '.png' -%}
            {%- capture alt -%}The {{ job.data.name }} logo{%- endcapture -%}
            {%- image filename, alt, '40px' -%}
            </div>
            <div>
                <h3 class="mb-0 leading-none text-lg">{{ job.data.name }}</h3>
                <span class="text-base">{{ job.data.job }}</span>
            </div>
            <div class="text-gray-500 -mt-2 ml-auto text-sm">
                {{ job.date | date }} -&nbsp;
                {%- if job.data.endDate -%}
                    {{ job.data.endDate | date }}
                {%- else -%}
                    present
                {%- endif -%}
            </div>
        </div>
        <div>{{ job.templateContent }}</div>
        <div class="text-center relative -bottom-6 -mt-56">
            <div class="not-sr-only bg-gradient-to-t from-white h-20"></div>
            <a href="/cv#upzelo" class=" bg-white link-with-arrow block w-full pb-5 pt-2">Read more about this role</a>
        </div>
    </div>
</section>
</div>
