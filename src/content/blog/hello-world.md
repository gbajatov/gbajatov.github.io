---
title: "Hello, world: a new home for my notes"
description: "Why I rebuilt this site with Astro, and what I plan to write about."
pubDate: 2026-12-11
tags: ["meta", "astro"]
---

Welcome to my corner of the web. After more than a decade of designing, building and modernizing systems, I finally wanted one place to collect the things I learn along the way.

## Why Astro

This site is a static site built with [Astro](https://astro.build), styled with Tailwind CSS and a few [shadcn/ui](https://ui.shadcn.com) components. It ships almost no JavaScript, and it deploys to GitHub Pages straight from a GitHub Actions workflow on every push.

Posts are plain Markdown files in the repository, so writing a new one is as simple as:

```md
---
title: "My next post"
description: "A one-line summary."
pubDate: 2027-01-15
---

Content goes here.
```

## What to expect

I plan to write about the topics I spend most of my time on:

- **Azure architecture**: landing zones, integration patterns and cost-aware design.
- **Modernization**: decoupling legacy systems and drawing evolution roadmaps toward the cloud and SaaS.
- **Distributed systems in .NET**: microservices, Dapr, messaging and the trade-offs between them.
- **AI in the enterprise**: agentic solutions and where they actually fit.

You can follow along with the [RSS feed](/rss.xml).
