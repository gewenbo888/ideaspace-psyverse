# Idea Space · 概念空间

> Every idea is two old ideas in a room.
> 每个新观念，都是两个旧观念的相遇。

A generator of human ideas and concepts, treating the corpus of human
thought as a combinational lattice. Pull two threads from anywhere —
physics and poetry, biology and economics — and the room between them
is where everything new comes from.

## Links

- **Live:** [ideaspace.psyverse.fun](https://ideaspace.psyverse.fun)
- **Vercel:** [ideaspace-psyverse.vercel.app](https://ideaspace-psyverse.vercel.app)
- **GitHub:** [github.com/gewenbo888/ideaspace-psyverse](https://github.com/gewenbo888/ideaspace-psyverse)

## Modules

- `/graph` — Interactive force-directed map of ~80 canonical concepts
  across philosophy, science, math, technology, art, economics, biology,
  computation, society, language. Drag a node, see its neighbors,
  filter by category.
- `/synthesize` — Pick two concepts (or roll a random pair). Six
  structural combinations are generated: analogy, application, inversion,
  hybrid, constraint, bridge. Algorithmic, deterministic, free.
- `/innovation` — Seven historical idea chains rendered as horizontal
  timelines. Each step required the previous: wheel → robotaxi, clay
  tablet → ChatGPT, atomism → LLMs, barter → smart contracts, herbalism
  → mRNA, cave painting → TikTok, compass → GPS.
- `/expand` — Type a concept. Five classical thinking frameworks apply
  themselves to it: Substitute, Invert, Decompose, Analogize, Remove
  constraint. Twenty prompts per concept.

## Stack

- Next.js 14 App Router + TypeScript
- Tailwind CSS, Space Grotesk + Inter + JetBrains Mono
- Pure Canvas 2D physics for the concept graph (custom force-directed
  layout, no D3)
- All static, no backend, no auth
- Bilingual EN / 中文 with localStorage persistence

## Local dev

```bash
npm install
npm run dev   # http://localhost:3049
```

## About

Part of the [Psyverse](https://psyverse.fun) portfolio by [Gewenbo](https://psyverse.fun).
