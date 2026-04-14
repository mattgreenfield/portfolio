---
title: Learnings from Teamed
path: "/blog/learnings-from-teamed"
date: "2023-01-20"
---

<article class="paper-card mb-8">
  <p class="subheading">TL;DR</p>
  <h2 class="heading-4">I focus product teams on the right scope so they can ship useful features quickly.</h2>
  <ul class="space-y-2 text-lg">
    <li><strong>Context:</strong> Small SaaS team building globally complex workflows like leave, compliance, and localisation.</li>
    <li><strong>What this shows:</strong> I make intentional scope decisions, integrate third-party solutions pragmatically, and avoid overbuilding.</li>
    <li><strong>Why it matters:</strong> Early-stage product teams win by solving core problems clearly, not by rebuilding every adjacent system.</li>
  </ul>
</article>

Working in a small team on a product like Teamed, where companies hire people globally, forces you to make decisions quickly.

A lot of the features you’re asked to build already exist in full systems. Payroll, contracts, leave, compliance. Each one of those can become a product on its own if you let it.

The only way we made progress was by keeping things deliberately simple.

Take something like bank holidays. On the surface it sounds straightforward: show them on a calendar, factor them into leave calculations. In reality, it gets complicated fast. Different countries have different holidays, different rules, and edge cases around how dates fall.

We didn’t try to solve that properly.

Users added their own bank holidays and we just verified the count. It wasn’t perfect, but it avoided pulling us into a much bigger problem that we didn’t have time to solve well.

Date formats were similar. There isn’t one "obvious" format when your users are global, so even simple UI choices can become product decisions.

That approach carried across the rest of the product. If something was complex and already solved elsewhere, we looked for ways to hand it off. Using DocuSign for signing flows is a good example. It saved us from building and maintaining something that wasn’t core to the product.

The same principle applied to localisation. We used React i18n in the product and a separate Webflow localisation plugin for the marketing site. Not elegant, but practical, and good enough for the stage we were in.

There’s a temptation to make things feel complete. To cover every edge case and match what bigger platforms do.

In a small team, that’s how you get stuck.

It’s usually better to be clear about what you do support and ignore the rest. As long as the core workflow works, users will forgive the gaps. They won’t forgive something that’s half-built and unreliable.

You end up trading completeness for focus.

That’s a trade worth making.
