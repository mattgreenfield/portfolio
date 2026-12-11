---
layout: layout.liquid
title: Hello
permalink: /
principles:
  - title: "Write code that’s easy to delete"
    quote: "Code is a liability. Make it disposable."
    description: "Requirements change. Teams change. The best code isn’t the most clever — it’s the easiest to remove without breaking everything."
  - title: "Use the platform"
    quote: "The browser is already a framework"
    description: "HTML, CSS, and native APIs solve more problems than most libraries. The closer you stay to the platform, the more resilient and performant your code becomes."
  - title: "Prefer user needs over code simplicity"
    quote: "Simple code is useless if the UX is wrong."
    description: "Clean code is valuable — but only if it serves the user. Sometimes the right UX is messy to implement. That’s fine."
  - title: "Question everything"
    quote: "If it wasn’t proven, it’s an assumption."
    description: "Bugs, bad UX, and bad architecture often come from things nobody questioned."
  - title: "Be kind. Assume good intent."
    quote: "Strong opinions, loosely held — and respectfully shared."
    description: "Software is built by people. The best teams aren’t the smartest — they’re the safest to contribute in."
  - title: "Ship, learn, iterate"
    quote: "Progress beats perfection."
  - title: "Make the right thing the easy thing"
    quote: "Good systems guide behaviour."
templateEngineOverride: liquid
---

<article class="space-y-32 sm:space-y-48 print:space-y-12">
  <h1 class="sr-only">Matt Greenfield, Software Engineering Manager in Brighton, UK</h1>

  <div class="relative xl:mx-[calc((64rem-min(100vw-5rem,90rem))/2)]">
  {%- comment -%} Hobby stickers. Below lg: two in a row above the letter, two below, shoe hidden. From lg both wrappers drop out of the layout (contents) and the stickers scatter down both sides of the centred text. From xl the box breaks out of the container (negative margins, capped at 90rem) so they sit further out while the text keeps its width. {%- endcomment -%}
  <div class="mb-12 flex items-center justify-center gap-x-6 lg:contents print:hidden">
    {% include "components/hobby-sticker.liquid", name: "dog", width: 320, height: 330, rotate: -8, class: "lg:absolute lg:top-0 lg:left-0" %}
    {% include "components/hobby-sticker.liquid", name: "snare", width: 340, height: 330, rotate: 6, class: "lg:absolute lg:top-[36%] lg:left-[1%]" %}
  </div>
  <div class="max-w-[24em] space-y-8 font-display lg:mx-auto lg:max-w-[60%] xl:max-w-[38rem] text-[clamp(1.6rem,1rem+2.6vw,2.9rem)] lg:text-[clamp(1.75rem,1rem+1.4vw,2.25rem)] leading-[1.12] font-semibold font-stretch-80% tracking-[-0.01em] sm:space-y-10 lg:space-y-7">
    {%- capture letter_p1 -%}I’ve been a frontend developer for the last 12-odd years, with a user-focused, product-led approach.{%- endcapture -%}
    {%- capture letter_p2 -%}Over the last three years I’ve moved into line management and full stack development. The latter helped, of course, by our good friend Claude.{%- endcapture -%}
    {%- capture letter_p3 -%}AI means anyone can now build a frontend that would have taken me weeks of hard work. So my job has changed. It’s now about owning the development process: setting up the skills and workflows that make sure the frontends other people build work well and meet the standards I’d expect.{%- endcapture -%}
    {%- capture letter_p4 -%}It’s a crazy time to be a dev, but I’d love to dig into it all with you.{%- endcapture -%}
    <p class="ink-fill">{{ letter_p1 | inkWords }} {% include "components/sticker.liquid", label: "Since 2014", rotate: -5, class: "ml-1 align-middle" %}</p>
    <p class="ink-fill">{{ letter_p2 | inkWords }}</p>
    <p class="ink-fill">{{ letter_p3 | inkWords }}</p>
    <p class="ink-fill">{{ letter_p4 | inkWords }} {% include "components/sticker.liquid", label: "Let’s talk", href: "#contact", rotate: -3, class: "ml-1 align-middle print:hidden" %}</p>
  </div>
  <div class="mt-12 flex items-center justify-center gap-x-6 lg:contents print:hidden">
    {% include "components/hobby-sticker.liquid", name: "mustang", width: 319, height: 868, rotate: 7, curl: 0.62, class: "lg:absolute lg:top-[4%] lg:right-[2%]" %}
    {% include "components/hobby-sticker.liquid", name: "pizza", width: 300, height: 340, rotate: -9, class: "lg:absolute lg:top-[72%] lg:right-[1%]" %}
    {% include "components/hobby-sticker.liquid", name: "shoe", width: 380, height: 235, rotate: -5, class: "hidden lg:absolute lg:top-[74%] lg:-left-[2%] lg:block" %}
  </div>
  </div>

  <section class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8 print:hidden" aria-labelledby="numbers-heading">
    <h2 id="numbers-heading" class="sr-only">In Numbers</h2>
    {% include "components/stat-card.liquid", number: "12", label: "Years building frontends", note: "From a junior role at Create in 2014 to leading a team at Humara.", rotate: -1.5 %}
    {% include "components/stat-card.liquid", image: "assets/images/hobbies_01.png", alt: "Matt playing the drums with his mouth open", rotate: 1 %}
    {% include "components/stat-card.liquid", number: collections.job.size, label: "Companies", note: "From a drag-and-drop site builder to an AI chatbot on a US telecom platform.", tone: "moss", rotate: -1 %}
    {% include "components/stat-card.liquid", number: "3", label: "Years managing people", note: "Line management and full stack work, alongside the frontend.", tone: "accent", rotate: 1.5 %}
  </section>

  <section aria-labelledby="work-history">
    <h2 id="work-history" class="heading-xl mb-12 sm:mb-20">Work<br>History</h2>
    <ol class="timeline-fill relative grid gap-10 before:absolute before:inset-y-12 before:left-4 before:w-0.5 before:-translate-x-1/2 before:bg-rule after:absolute after:inset-y-12 after:left-4 after:w-0.5 after:origin-top after:-translate-x-1/2 after:scale-y-0 after:bg-accent sm:gap-16 sm:before:left-7 sm:after:left-7 print:gap-6 print:before:hidden print:after:hidden">
    {%- for job in collections.job reversed -%}
      {%- if job.data.slug and job.data.name -%}
        {%- capture letter_dialog_id -%}job-{{ job.data.slug }}{%- endcapture -%}
        {%- assign letter_date_class = "font-display text-xl leading-none font-black uppercase font-stretch-[62.5%] sm:text-2xl" -%}
        {%- capture letter_dates -%}{{ job.date | date: "yyyy" }} to {% if job.data.endDate %}{{ job.data.endDate | date: "yyyy" }}{% else %}now{% endif %}{%- endcapture -%}
        {%- comment -%}
          Stack of index cards, newest on top. Each card after the first is pulled up under
          the one before it (negative margin = list gap + overlap) and gets the overlap as
          extra top padding, so nothing is hidden. Overlap: 1.5rem, or 2.25rem from sm.
          --z counts down so newer cards sit above older ones.
        {%- endcomment -%}
        {%- assign letter_stacked = true -%}
        {%- if forloop.first -%}{%- assign letter_stacked = false -%}{%- endif -%}
        {%- if job.data.compact -%}
          {%- comment -%} Older jobs: one compact row, details only in the dialog. {%- endcomment -%}
          {%- assign letter_card_class = "paper-card motion-deal grid w-full items-center gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8 sm:p-7" -%}
          {%- assign letter_dot_class = "mt-7 sm:mt-9" -%}
          {%- if letter_stacked -%}
            {%- assign letter_card_class = letter_card_class | append: " pt-11 sm:pt-16" -%}
            {%- assign letter_dot_class = "mt-[3.25rem] sm:mt-[4.5rem]" -%}
          {%- endif -%}
          {%- capture letter_job_card -%}
          <div>
            <p class="mb-2 {{ letter_date_class }}">{{ letter_dates }}</p>
            <h3 class="heading-3 mb-1">{{ job.data.name }}</h3>
            <p class="m-0 font-semibold">{{ job.data.job }}</p>
          </div>
          <div class="print:hidden">{% include "components/button.liquid", commandfor: letter_dialog_id, command: "show-modal", label: "More details", variant: "ghost" %}</div>
          {%- endcapture -%}
        {%- else -%}
          {%- assign letter_card_class = "paper-card motion-deal flex w-full flex-col items-start" -%}
          {%- assign letter_dot_class = "mt-10 sm:mt-14" -%}
          {%- if letter_stacked -%}
            {%- assign letter_card_class = letter_card_class | append: " pt-[calc(clamp(1.5rem,3.5vw,3.25rem)+1.5rem)] sm:pt-[calc(clamp(1.5rem,3.5vw,3.25rem)+2.25rem)]" -%}
            {%- assign letter_dot_class = "mt-16 sm:mt-[5.75rem]" -%}
          {%- endif -%}
          {%- assign letter_button_variant = "solid" -%}
          {%- unless job.data.endDate -%}
            {%- assign letter_card_class = letter_card_class | append: " border-0 bg-moss text-on-moss" -%}
            {%- assign letter_button_variant = "ghost" -%}
          {%- endunless -%}
          {%- capture letter_job_card -%}
          <p class="mb-3 {{ letter_date_class }}">{{ letter_dates }}</p>
          <h3 class="heading-1 mb-2">{{ job.data.name }}</h3>
          <p class="mb-4 font-semibold">{{ job.data.job }}</p>
          <p class="mb-6 max-w-[48ch] text-lg sm:text-xl print:mb-0">{{ job.data.tagline | default: job.data.summary }}</p>
          <div class="print:hidden">{% include "components/button.liquid", commandfor: letter_dialog_id, command: "show-modal", label: "More details", variant: letter_button_variant %}</div>
          {%- endcapture -%}
        {%- endif -%}
        <li class="relative z-(--z) grid grid-cols-[2rem_minmax(0,1fr)] items-start sm:grid-cols-[3.5rem_minmax(0,1fr)]{% if letter_stacked %} -mt-16 sm:-mt-[6.25rem]{% endif %}" style="--z: {{ forloop.rindex }}">
          <span class="timeline-dot relative z-10 {{ letter_dot_class }} size-3.5 justify-self-center rounded-full bg-ink shadow-[0_0_0_6px_var(--paper)] sm:size-4.5"></span>
          {% include "components/card.liquid", class: letter_card_class, content: letter_job_card %}
          {% include "components/job-dialog.liquid", job: job, dialog_id: letter_dialog_id %}
        </li>
      {%- endif -%}
    {%- endfor -%}
    </ol>
  </section>

  <section aria-labelledby="principles-heading">
    <h2 id="principles-heading" class="heading-xl mb-16 sm:mb-24">How I<br>Work</h2>
    <ol class="grid gap-16 sm:gap-24">
      {%- for principle in principles -%}
        <li class="motion-deal grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div>
            <p class="mb-3 font-display text-xl leading-none font-black text-accent uppercase font-stretch-[62.5%] sm:text-2xl" aria-hidden="true">{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</p>
            <h3 class="heading-2 mb-0">{{ principle.title }}</h3>
          </div>
          <div class="md:pt-9">
            <p class="mb-3 text-xl font-semibold sm:text-2xl">{{ principle.quote }}</p>
            {%- if principle.description -%}<p class="max-w-[48ch] text-lg text-muted">{{ principle.description }}</p>{%- endif -%}
          </div>
        </li>
      {%- endfor -%}
    </ol>
  </section>

  <section class="grid items-center gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16 print:hidden" aria-labelledby="away-heading">
    <div>
      <h2 id="away-heading" class="heading-xl">Away From Work</h2>
      <p class="max-w-[22ch] text-2xl leading-snug">I like playing my drums, walking my dog with my family and eating pizza.</p>
    </div>
    <div class="grid grid-cols-3 gap-3 py-4 sm:gap-6">
      <figure class="motion-fan media-cover m-0 aspect-[3/4] rotate-(--r) overflow-hidden rounded-2xl border-4 border-card" style="--r: -3deg; --from: 105%">{% image "assets/images/hobbies_01.png", "Matt playing the drums with his mouth open", '(min-width: 768px) 20vw, 33vw' %}</figure>
      <figure class="motion-fan media-cover m-0 aspect-[3/4] rotate-(--r) overflow-hidden rounded-2xl border-4 border-card" style="--r: 1.5deg; --from: 0%">{% image "assets/images/hobbies_02.png", "Matt running in shorts and a coat while smiling", '(min-width: 768px) 20vw, 33vw' %}</figure>
      <figure class="motion-fan media-cover m-0 aspect-[3/4] rotate-(--r) overflow-hidden rounded-2xl border-4 border-card" style="--r: 3deg; --from: -105%">{% image "assets/images/hobbies_03.png", "A young Matt in front of a giant pizza", '(min-width: 768px) 20vw, 33vw' %}</figure>
    </div>
  </section>

  <section class="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-end md:gap-16" aria-labelledby="contact">
    <h2 id="contact" class="heading-xl">Say<br>Hello</h2>
    <dl class="flex flex-wrap gap-x-12 gap-y-6">
      <div><dt class="subheading">Email</dt><dd class="m-0 text-base whitespace-nowrap min-[400px]:text-lg sm:text-xl"><a class="link" href="mailto:gmattgreenfield@gmail.com">gmattgreenfield@gmail.com</a></dd></div>
      <div><dt class="subheading">Phone</dt><dd class="m-0 text-base whitespace-nowrap min-[400px]:text-lg sm:text-xl"><a class="link" href="tel:07891799914">07891 799 914</a></dd></div>
      <div><dt class="subheading">LinkedIn</dt><dd class="m-0 text-base whitespace-nowrap min-[400px]:text-lg sm:text-xl"><a class="link" href="https://www.linkedin.com/in/matt-greenfield-43737653/">/in/matt-greenfield-43737653</a></dd></div>
      <div><dt class="subheading">GitHub</dt><dd class="m-0 text-base whitespace-nowrap min-[400px]:text-lg sm:text-xl"><a class="link" href="https://github.com/mattgreenfield">mattgreenfield</a></dd></div>
      <div><dt class="subheading">Strava</dt><dd class="m-0 text-base whitespace-nowrap min-[400px]:text-lg sm:text-xl"><a class="link" href="https://www.strava.com/athletes/175413">Strava profile</a></dd></div>
    </dl>
  </section>
</article>
