# Photography

Photographs saved here are served from `/images/...`. Point a city at one in
`src/data/cities.js`:

```js
image: '/images/durban.jpg',
```

or, with a crop position, alt text and a credit:

```js
image: {
  src: '/images/durban.jpg',
  position: '50% 60%',
  alt: 'What the photograph shows',
  credit: { author: 'Name', source: 'Where it comes from', url: 'https://...' },
},
```

A city without an `image` shows a generated light study, so the site is
complete with or without photography. The card crops to portrait (3:4) and
the city page banner to landscape, so pick photographs whose subject sits
near the middle.
