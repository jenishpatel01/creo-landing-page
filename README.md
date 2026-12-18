# CREO — animated landing page template

A fully animated landing page for a creator productivity platform ("Make your creativity count."), built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, GSAP and Lenis.

## What's inside

- Animated hero with a live glow background (drawn in a Web Worker, so scrolling and the cursor stay smooth)
- Scroll-typing story section, product mockup, pinned "A day in CREO" timeline
- Use cases, principles, roadmap, pricing (monthly / yearly toggle) and FAQ
- Pixel cat cursor on desktop, native cursor on touch devices
- Responsive layouts and a `prefers-reduced-motion` mode

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Make it yours

- Copy and section content: `src/lib/content.ts` and `src/components/sections/`
- Photos: `src/lib/images.ts` (hot-linked from Unsplash; replace them with your own, see `IMAGE-CREDITS.md`)
- Brand colours and fonts: `src/app/globals.css`, `src/app/layout.tsx`
- Deploy: import the repo into [Vercel](https://vercel.com/new)

The pricing, testimonials, brands and statistics on the page are sample content. Replace them before going live.

## Credits and licences

- Predictive Arc background adapted from [ThreeUI](https://github.com/MengTo/threeui), MIT, Copyright (c) 2026 Meng To (`THREEUI-LICENSE.txt`)
- Border-beam CSS by Jakub Antalik, MIT (notice in `src/app/globals.css`)
- Photos: Unsplash, see `IMAGE-CREDITS.md`

## Want this template set up for you?

Email jenishgajera8@gmail.com or message +91 88618 42986 on WhatsApp. I can deploy it on Vercel so you get the live site, then make it yours.
