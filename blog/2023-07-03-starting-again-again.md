---
title: A lesson on starting again, again
path: "/blog/starting-again-again"
date: "2023-07-03"
---

<article class="paper-card mb-8">
  <p class="subheading">TL;DR</p>
  <h2 class="heading-4">I build systems that survive product change, not just first release.</h2>
  <ul class="space-y-2 text-lg">
    <li><strong>Context:</strong> First frontend hire in a fast-moving SaaS product where priorities kept shifting.</li>
    <li><strong>What this shows:</strong> I design component systems and workflows that make rebuilds faster instead of painful.</li>
    <li><strong>Why it matters:</strong> Small product teams need frontend architecture that supports iteration speed without constant rewrites.</li>
  </ul>
</article>

If you’re working on a product that’s still figuring itself out, assume you’re going to rebuild parts of the frontend.

Plan for it.

At Upzelo I was the first frontend hire, so a lot of early decisions were made while the product was still moving. The main shift is mindset: your code is temporary. That doesn’t mean it should be messy, but it does mean you shouldn’t over-invest in making it perfect or future-proof. The more attached you get to a particular implementation, the harder it is to change direction when the product does.

A component system helps, even if you don’t get to reuse it directly.

We had a Vue app with a proper component library. Later, we had to recreate parts of that system in Laravel templates for other parts of the business. Different stack, different constraints, no clean way to share the components themselves.

It was still worth it.

The patterns, decisions, and naming all carried over. We weren’t redesigning from scratch, just reimplementing something we already understood. That’s a much easier problem.

We did try sharing CSS at one point. It didn’t really hold. Design needed small differences between contexts, and those differences add up quickly. In the end, keeping the codebases separate but aligned was simpler than forcing reuse.

Storybook itself turned out to be one of the more valuable parts of the setup. I ended up building a Laravel equivalent so we could keep the same workflow outside of Vue. Being able to see components in isolation, with real states, is useful regardless of the framework.

The components that translated best were the simple ones. The ones that didn’t tended to have too much logic baked in or assumed too much about their environment. If something only works inside one framework, it’s not much of a system.

One rebuild in particular was a drag-and-drop area that had become difficult to maintain. Rewriting it in Vue gave us cleaner state handling, fewer bugs, and faster UI updates, while most backend code and tests stayed intact because the boundaries were already clear.

The real benefit of all of this was speed. Once the patterns were in place, new pages came together quickly and stayed consistent without much effort, even across separate codebases.

You won’t avoid rebuilding things. The goal is to make sure you’re not starting from zero every time.
