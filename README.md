# Kevin — Portfolio Landing Page

A single-page portfolio for Kevin, a full-stack developer. Dark theme (`#0C0C0C`),
Kanit typeface, scroll-driven animation throughout, and project cards built from
screenshots of real work.

## Tech stack

| Purpose    | Choice                          |
| ---------- | ------------------------------- |
| Build tool | Vite                            |
| Framework  | React + TypeScript              |
| Styling    | Tailwind CSS 3                  |
| Animation  | Framer Motion                   |
| Icons      | Lucide React                    |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production bundle into dist/
npm run preview  # serve the production bundle
npm run lint
```

## Page structure

Sections render in this order from `src/App.tsx`:

1. **Hero** — navigation, oversized gradient headline, tagline, contact button and a
   3D chrome bust (`public/art/hero-head.webp`) that leans toward the cursor via the
   `Magnet` component. `hero-centerpiece.webp` is an alternative centrepiece if a
   workstation render is preferred over the bust.
2. **Marquee** — two rows of real product screenshots that slide in opposite
   directions as the page scrolls.
3. **About** — gradient heading, a paragraph that reveals character by character on
   scroll, and four floating 3D objects in the corners.
4. **Services** — white panel with rounded top corners listing five numbered
   services.
5. **Projects** — sticky cards that stack and scale down as you scroll past them.
6. **Contact** — email, phone and WhatsApp as tappable rows, raised above the
   project stack so the cards slide underneath it.
7. **Footer** — wordmark and tagline, navigation, the project list (deployed builds
   link out), contact details, copyright and a back-to-top control.

## Editing content

Nearly all copy lives in two files, so the page can be updated without touching
components:

- `src/data/site.ts` — contact details, navigation, hero tagline, about paragraph,
  services list, and the two marquee image rows. The contact section and footer
  both read the email, phone and WhatsApp values from here.
- `src/data/projects.ts` — project cards: number, category, name, summary, tech
  stack, live URL and the three images per card.

### Contact address

`CONTACT_EMAIL` in `src/data/site.ts` currently holds a placeholder
(`hello@kevinzava.com`). Change it to a real inbox — every contact button and the
"Request Demo" buttons on project cards point at it.

### Project links

A project with `live: null` renders a **Request Demo** button that opens a
pre-filled email instead of a dead link. Set `live` to a URL and the card shows a
**Live Project** button that opens it in a new tab.

## Images

`public/projects/` holds the project imagery and `public/art/` holds the 3D
decoration. Two kinds of image are in here:

- **Real screenshots** for five of the six projects: FOMS, Schola and the Foodies
  customer app and back office (captured from local dev servers), plus Avantis and
  Digital Brand (captured from their deployed sites).
- **Concept covers** for Hardware POS only, because it is a packaged Windows
  desktop app that a headless browser cannot drive. Replace `pos-*.webp` with
  genuine screenshots when they are available — the filenames are referenced in
  `src/data/projects.ts`.

Images that are not currently referenced are kept as a swap library. The
reference lists live in `src/data/site.ts` (marquee) and `src/data/projects.ts`
(cards).

### Re-capturing screenshots

`tools/shots/` holds the capture scripts. They are development utilities and are
not part of the site bundle:

| Script | Captures |
| ------------------------- | ------------------------------------------------ |
| `capture.mjs` | Foodies customer app and admin dashboard (local) |
| `capture-schola.mjs` | Schola platform, school and role portals (local) |
| `capture-live.mjs` | Avantis and Digital Brand deployed sites |
| `capture-live-mobile.mjs` | Portrait frames of the two deployed sites |
| `inspect-live.mjs` | Prints the section offsets the live scripts use |
| `preview.mjs` | Screenshots this portfolio for visual checks |
| `optimize.mjs` | Resizes PNG captures and re-encodes them as WebP |
| `cutout.mjs` | Cuts the dark backdrop off the generated 3D art |

```bash
cd tools/shots
npm install
PLAYWRIGHT_BROWSERS_PATH="$(pwd)/browsers" npx playwright install chromium
node capture-live.mjs   # then: node optimize.mjs
```

The live-site scripts step the page down in chunks before settling on a target
section, because both sites reveal content through scroll observers and would
otherwise be photographed mid-animation. Avantis draws its hero laptop in WebGL,
which renders with an untextured screen under software rasterisation, so that
card uses the lineup and craft sections rather than the hero.

## Notes on the layout

- Type scales with `clamp()` and viewport units, so the page holds up from small
  phones to ultra-wide screens.
- Phone-specific adjustments, verified at 375×667, 390×844 and 430×932: marquee
  tiles shrink so several are in frame at once; contact rows put the label above
  the value, since a side-by-side row truncates an email address; project cards
  show one wide image instead of the three-image collage and keep the summary to
  three lines; and the About decorations shrink and tuck into the corners.
- Those About decorations slide in 80px horizontally, and the section clips
  overflow. Their resting insets have to leave more than 80px of the object inside
  the viewport, otherwise the object starts fully outside the clip box, never
  registers as in view, and never fades in.
- The project stack is driven by `useScroll` and `useTransform`. Each card sits in
  a `sticky top-0 h-screen` wrapper, and because those wrappers share one parent,
  their sticky range runs to the end of the whole list — so every card reached so
  far stays pinned while later cards slide up over it. Cards scale down as the
  stack grows, and each is nudged `index * 18px` lower to expose the rim of the
  cards behind it.
- That effect only works while a card is shorter than the viewport, which is why
  the card images are sized in `vh` and the tall right-hand image is absolutely
  positioned. Left to itself, a portrait screenshot would set the row height from
  its own aspect ratio, make the card taller than its wrapper, and leave `sticky`
  with no travel at all — the cards would simply scroll past.
- Centering transforms sit on plain wrapper elements rather than on Framer Motion
  elements, because Framer Motion writes its own `transform` and would overwrite
  Tailwind's translate utilities.
