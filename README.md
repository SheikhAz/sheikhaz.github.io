# Azzy — portfolio

React 18 · Vite · TypeScript · Tailwind CSS · Three.js (`@react-three/fiber` + drei)

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the build
```

Deploy `dist/` to Vercel, Netlify, or Nginx on a VPS.

## Where to edit

| What | File |
| --- | --- |
| Text, projects, tools, links | `src/data/portfolio.ts` |
| Colours, motion, card styles | `src/styles/tokens.css` |
| Route of the ink line | `src/hooks/inkPath.ts` |
| Scroll smoothing and intro timing | `src/hooks/useScrollInk.ts` |
| 3D pen model and lighting | `src/components/PenScene3D.tsx` |
| Hero lettering and orange weave | `src/components/Wordmark.tsx`, `src/data/wordmark.ts` |
| Globes and orbit | `src/components/HeroBackdrop.tsx` |

## Choices made where the brief left room

- On phones the hero canvas keeps vertical scrolling: sideways strokes draw, upward swipes scroll.
- Once scrolling stops, a pen lying across copy turns translucent (and disappears on phones).
- The ink line runs around copy where it can, and below the social links in Contact.
- The Three.js chunk (~240 kB gzipped) is lazy-loaded; without WebGL an SVG pen is used.

## Check before going live

- The LinkedIn URL is as supplied (`linkedin.com/sheikhazmatulla`). Profile URLs are normally `linkedin.com/in/<handle>`.
- The footer year is fixed at 2026.
