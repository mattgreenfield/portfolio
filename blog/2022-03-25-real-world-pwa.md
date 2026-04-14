---
title: A Real World PWA
path: "/blog/real-world-pwa"
date: "2022-03-25"
---

<article class="paper-card mb-8">
  <p class="subheading">TL;DR</p>
  <h2 class="heading-4">I build resilient frontends for real-world constraints, not ideal conditions.</h2>
  <ul class="space-y-2 text-lg">
    <li><strong>Context:</strong> Maritime product usage with poor connectivity, long sessions, and heavy data views.</li>
    <li><strong>What this shows:</strong> I make practical trade-offs in caching, rendering, and architecture to protect reliability.</li>
    <li><strong>Why it matters:</strong> Product teams need frontend engineers who can ship confidently when network and performance assumptions break down.</li>
  </ul>
</article>

At StratumFive, I worked on a Vue + TypeScript PWA used on container ships.

Which mostly meant dealing with bad internet, no internet, and everything in between.

A few things stuck with me.

### Your service worker will lie to you

We ran into a lot of issues with invalid caches. Old assets sticking around, new versions not being picked up, things working locally but breaking in production for no obvious reason.

It’s one of those areas that feels straightforward until it isn’t. You deploy a change and assume users will get it. Sometimes they don’t. Sometimes they get half of it.

We ended up being much more deliberate about versioning and cache invalidation, and less trusting of "it should update". If something gets out of sync, you need a way to recover from that, not just hope it fixes itself.

### Constraints change how you build

We built map layers for weather and port overlays, and experimented with SVG layers instead of heavy image assets.

That kind of constraint forces better decisions. You stop defaulting to whatever is easiest and start thinking about what you’re actually sending over the wire. Most apps don’t feel that pressure, so they don’t make those trade-offs.

### Large datasets force trade-offs

We were rendering big datasets for charts and map views. Some SVG-heavy charting options started to struggle under that load, so we moved to a canvas-based approach.

We also sampled datasets on the frontend so users could zoom and explore quickly without constantly waiting on more requests, while still keeping outliers visible.

### Long-lived UIs behave differently

We used Chart.js with Vue for dashboards that could stay open for hours.

They worked fine at first, but over time you start to notice things. Memory usage creeping up, unnecessary re-renders, bits of state not being cleaned up properly.

It’s easy to build something that works in a quick test. It’s harder to build something that still behaves after sitting open all day.

### You have to design around failure

You can’t assume requests will succeed, or succeed quickly.

That affects everything. How you structure data, how you handle actions, how you communicate what’s going on to the user. If something fails silently or behaves unpredictably, it becomes unusable pretty quickly.

A lot of frontend code is written with the assumption that the network is reliable. It isn’t.

### Reliability is a team concern, not just a code concern

We tied Cypress checks into the deployment pipeline because the cost of regressions was high. In this kind of environment, testing and release discipline matter as much as the implementation details.

### Simpler code holds up better

The more complex something was, the more likely it was to break in strange conditions.

The things that held up were the simple ones. Clear data flow, predictable state, fewer moving parts. Nothing particularly clever, just easier to reason about when something goes wrong.

### What I took forward

I’m more cautious now with anything that depends on the network, and more suspicious of anything that “should just work”.

Most of the time it does.

Until it doesn’t.
