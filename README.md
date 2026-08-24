# Harshit Bihani — Portfolio

My personal portfolio site — built with React, TypeScript, Tailwind CSS, Framer Motion and GSAP, deployed on Vercel.

**Live:** _add your Vercel URL here after deploying_

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Three.js](https://threejs.org) via [React Three Fiber](https://r3f.docs.pmnd.rs) — the distorted-blob 3D hero scene, code-split and lazy-loaded
- [Framer Motion](https://motion.dev) for scroll reveals, kinetic text, the magnetic cursor & buttons
- [GSAP](https://gsap.com) + ScrollTrigger for the pinned horizontal-scroll project gallery
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling (synced to GSAP's ticker)
- Live GitHub / LeetCode stat cards, pulled at runtime, with graceful fallback if the service is down
- Intro loader, custom cursor with magnetic buttons, scroll-scrubbed kinetic typography

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Deployed on [Vercel](https://vercel.com) — connected to this repo, auto-deploys on every push to `main`.

## Content

Site content (bio, skills, projects, education, etc.) lives in [`src/data/content.ts`](src/data/content.ts) — edit that file to update the site.
