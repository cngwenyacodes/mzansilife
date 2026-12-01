# Mzansi Life

An editorial guide to South African nightlife: five cities, six sounds, and
the hours between sunset and sunrise. Built with React and Vite, deployed on
Vercel.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
```

## Deploy on Vercel

Import the repository in Vercel. It detects Vite on its own:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |

`vercel.json` rewrites every path to `index.html`, so city pages such as
`/cities/durban` load directly and survive a refresh.

## How the site is put together

```
src/
  main.jsx            entry point
  App.jsx             page shell and route matching
  router.jsx          small History API router: <Router>, <Link>, useRouter()
  styles/             design tokens and base styles
  data/               all copy: cities, sounds, the night, the lexicon
  components/         header, hero, city rail, sections, footer
  pages/              Home, City, NotFound
public/
  images/             put photographs here
```

### The design

- **One page is one night.** The top of a page is 18:00 and the bottom is
  06:00. The clock in the header and the brass hairline under it follow the
  scroll position, and the palette moves with it: aubergine dusk, black
  midnight, lilac dawn.
- **Light studies stand in for photography.** `LightStudy` draws city lights
  out of focus on a canvas, seeded per city, so every plate is distinct and
  stable between visits. Only the hero and the city banners animate, and they
  stop when off screen or when the reader prefers reduced motion.
- **Type.** Cardo for display, Jost for text, both from Google Fonts.

### Editing content

All copy lives in `src/data/`. To add a city, add an object to
`src/data/cities.js`; it appears in the rail, the menu and the footer, and
gets its own page at `/cities/<slug>`.

### Adding photography

Put an image in `public/images/` and set `image` on the city:

```js
image: '/images/johannesburg.jpg',
```

The photograph replaces the generated plate wherever that city appears.

## A note on the copy

The text is an editorial starting point about districts, music and customs.
It names no venues, prices or opening hours. Check it against your own
knowledge of each city before publishing.
