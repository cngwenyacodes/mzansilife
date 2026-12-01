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
- **Photographs where there are some, light studies where there are not.**
  Johannesburg, Soweto and Pretoria show photographs. Every other plate is a
  `LightStudy`: city lights drawn out of focus on a canvas, seeded per city,
  so each one is distinct and stable between visits. A light study also takes
  over if a photograph fails to load. Only the hero and the city banners
  animate, and they stop when off screen or when the reader prefers reduced
  motion.
- **Type.** Cardo for display, Jost for text, both from Google Fonts.

### Editing content

All copy lives in `src/data/`. To add a city, add an object to
`src/data/cities.js`; it appears in the rail, the menu and the footer, and
gets its own page at `/cities/<slug>`.

### Photography

A city's `image` in `src/data/cities.js` is either a path or an object:

```js
image: {
  src: '/images/johannesburg.jpg',
  srcSet: '/images/johannesburg.jpg 1x, /images/johannesburg@2x.jpg 2x', // optional
  position: '50% 60%', // optional: the part that survives cropping
  alt: 'What the photograph shows',
  credit: { author, source, url, license, licenseUrl },
},
```

The photograph is used on the city card, the city page and any feature panel
for that city. Credits are shown on the city page and in the footer.

The three photographs in use are loaded from their hosts, not stored in this
repository:

| City         | Photograph                             | Credit                                         |
| ------------ | -------------------------------------- | ---------------------------------------------- |
| Johannesburg | Sandton at night from the air          | Kelly, Pexels                                  |
| Soweto       | The Orlando Towers at twilight         | Agnieszka Taggart, Pexels                      |
| Pretoria     | The Union Buildings lit up at dusk     | Leo za1, Wikimedia Commons, CC BY-SA 3.0       |

To host one yourself, save it to `public/images/` and point `src` at it. Keep
the credit: the Pretoria photograph's licence requires attribution.

## A note on the copy

The text is an editorial starting point about districts, music and customs.
It names no venues, prices or opening hours. Check it against your own
knowledge of each city before publishing.
