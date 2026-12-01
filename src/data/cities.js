/*
 * Cities.
 *
 * Each city carries a `palette` for its generated light study: `sky` is the
 * top and bottom of the night sky, `glow` is the haze on the horizon and
 * `lights` are the colours of the out-of-focus lights, as [r, g, b].
 *
 * A city with an `image` shows that photograph instead. `image` is either a
 * path under /public, for example image: '/images/johannesburg.jpg', or an
 * object:
 *
 *   image: {
 *     src: '/images/johannesburg.jpg',
 *     srcSet: '... 1x, ... 2x',      // optional, sharper on high-density screens
 *     position: '50% 60%',           // optional, which part survives cropping
 *     alt: 'What the photograph shows',
 *     credit: { author, source, url, license, licenseUrl },
 *   }
 *
 * Credits appear on the city page and in the footer.
 */

const pexels = (id, width) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

const pexelsPhoto = (id) => ({
  src: pexels(id, 1600),
  srcSet: `${pexels(id, 1600)} 1x, ${pexels(id, 2880)} 2x`,
});

const commons = 'https://upload.wikimedia.org/wikipedia/commons';

export const dusk = {
  sky: ['#3d1b3c', '#0f0614'],
  glow: 'rgba(240, 150, 70, 0.34)',
  lights: [
    [232, 161, 58],
    [255, 206, 128],
    [255, 241, 220],
    [168, 139, 224],
    [226, 92, 60],
  ],
};

export const cities = [
  {
    slug: 'johannesburg',
    name: 'Johannesburg',
    localName: 'Jozi',
    province: 'Gauteng',
    tagline: 'The biggest night in the country.',
    seed: 1886,
    image: {
      ...pexelsPhoto(33622141),
      alt: 'Sandton at night from the air, with the lights of Johannesburg running to the horizon',
      credit: {
        author: 'Kelly',
        source: 'Pexels',
        url: 'https://www.pexels.com/photo/aerial-night-view-of-sandton-city-lights-in-gauteng-33622141/',
      },
    },
    palette: {
      sky: ['#2c1431', '#0c0510'],
      glow: 'rgba(232, 161, 58, 0.3)',
      lights: [
        [232, 161, 58],
        [255, 206, 128],
        [255, 241, 220],
        [214, 84, 62],
        [168, 139, 224],
      ],
    },
    intro: [
      'Johannesburg goes out the way it does business: fast, dressed up, and with somewhere else to be afterwards.',
      'The night moves between two worlds. The inner city has the rooftops, the warehouses and the students. The northern suburbs have the lounges, where tables are booked days ahead and the cars outside are part of the evening.',
    ],
    facts: [
      { label: 'Also called', value: 'Jozi, Joburg, eGoli' },
      { label: 'Sound', value: 'Amapiano and deep house, with kwaito in the bloodline' },
      { label: 'Peak nights', value: 'Thursday to Sunday' },
      { label: 'Eat after', value: 'A kota: a quarter loaf stuffed with chips, cheese and polony' },
      { label: 'Season', value: 'All year. Quietest in late December, when the city empties to the coast.' },
    ],
    districts: [
      {
        name: 'Braamfontein',
        text: 'Students, creatives and rooftops, packed tightly around Juta Street. The crowd is young and the night starts early.',
      },
      {
        name: 'Maboneng',
        text: 'A reworked industrial precinct on the east side of the inner city. Fox Street is the spine: bars, galleries and music spilling onto the pavement.',
      },
      {
        name: 'Rosebank',
        text: 'Cocktail bars and galleries within walking distance of each other. This is where the night starts quietly, with a good glass.',
      },
      {
        name: 'Sandton',
        text: 'High-rise lounges, hotel bars and bottle service. Dress for it.',
      },
      {
        name: 'Melville',
        text: '7th Street is a short strip of bars and small restaurants that has outlasted every trend.',
      },
    ],
  },
  {
    slug: 'soweto',
    name: 'Soweto',
    localName: 'eKasi',
    province: 'Gauteng',
    tagline: 'Where kwaito came from, and Sunday never ends.',
    seed: 1976,
    image: {
      ...pexelsPhoto(38216260),
      position: '50% 62%',
      alt: 'The Orlando Towers at twilight from the air, with the lights of Soweto behind them',
      credit: {
        author: 'Agnieszka Taggart',
        source: 'Pexels',
        url: 'https://www.pexels.com/photo/aerial-view-of-orlando-towers-in-johannesburg-at-twilight-38216260/',
      },
    },
    palette: {
      sky: ['#3b1511', '#100506'],
      glow: 'rgba(226, 92, 43, 0.32)',
      lights: [
        [240, 120, 50],
        [255, 170, 80],
        [220, 50, 45],
        [255, 225, 190],
      ],
    },
    intro: [
      'Soweto is the reference point for South African street culture, and its nightlife runs on its own clock.',
      'The big day is Sunday. The dress code is immaculate, the meat goes on the fire by early afternoon, and the party is as likely to be outdoors as inside a club.',
    ],
    facts: [
      { label: 'The name', value: 'Short for South Western Townships. Locals just say eKasi, the township.' },
      { label: 'Sound', value: 'The home of kwaito, and a big stage for amapiano' },
      { label: 'Peak nights', value: 'Friday, Saturday and all of Sunday' },
      { label: 'Eat after', value: 'Braai meat with pap and chakalaka, straight off the fire' },
      { label: 'Season', value: 'All year, with December at full volume.' },
    ],
    districts: [
      {
        name: 'Vilakazi Street',
        text: 'The famous one, in Orlando West. Nelson Mandela and Desmond Tutu both lived on this street; today its restaurants and terraces fill from lunch onwards.',
      },
      {
        name: 'Pimville',
        text: 'Home of the large lifestyle venues: day parties, luxury cars at the gate and tables that have to be booked.',
      },
      {
        name: 'Orlando Towers',
        text: 'Two painted cooling towers from an old power station, now the landmark of the township, with bars and events at their feet.',
      },
    ],
  },
  {
    slug: 'pretoria',
    name: 'Pretoria',
    localName: 'Pitori',
    province: 'Gauteng',
    tagline: 'The capital, and the engine room of the sound.',
    seed: 1855,
    image: {
      src: `${commons}/thumb/6/68/Pretoria_Union_Buildings-001.jpg/1920px-Pretoria_Union_Buildings-001.jpg`,
      srcSet: `${commons}/thumb/6/68/Pretoria_Union_Buildings-001.jpg/1920px-Pretoria_Union_Buildings-001.jpg 1x, ${commons}/6/68/Pretoria_Union_Buildings-001.jpg 2x`,
      alt: 'The Union Buildings in Pretoria lit up at dusk',
      credit: {
        author: 'Leo za1',
        source: 'Wikimedia Commons',
        url: 'https://commons.wikimedia.org/wiki/File:Pretoria_Union_Buildings-001.jpg',
        license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      },
    },
    palette: {
      sky: ['#241742', '#080512'],
      glow: 'rgba(140, 110, 220, 0.3)',
      lights: [
        [168, 139, 224],
        [120, 96, 210],
        [236, 225, 255],
        [255, 200, 140],
      ],
    },
    intro: [
      'Pretoria is quieter on the surface than Johannesburg and more influential than it looks.',
      'Bacardi house was born in its townships and a generation of amapiano producers followed. The car culture outside the venue is part of the show.',
    ],
    facts: [
      { label: 'Also called', value: 'Pitori, Tshwane, the Jacaranda City' },
      { label: 'Sound', value: 'Bacardi and amapiano, percussion first' },
      { label: 'Peak nights', value: 'Friday to Sunday' },
      { label: 'Eat after', value: 'A sphatlho, the Pitori name for a kota' },
      { label: 'Season', value: 'All year. In October the jacarandas turn the streets purple.' },
    ],
    districts: [
      {
        name: 'Hatfield',
        text: 'The student quarter beside the university. Loud, affordable and busy on weeknights.',
      },
      {
        name: 'Menlyn',
        text: 'The polished end of town: hotel bars, lounges and open-air terraces in the east.',
      },
      {
        name: 'Mamelodi',
        text: 'Township lifestyle venues east of the city, known for long Sunday sessions.',
      },
      {
        name: 'Atteridgeville',
        text: 'West of the city and the birthplace of Bacardi. Still a township of producers.',
      },
    ],
  },
  {
    slug: 'durban',
    name: 'Durban',
    localName: 'eThekwini',
    province: 'KwaZulu-Natal',
    tagline: 'Warm water, warm nights, heavy drums.',
    seed: 1824,
    image: null,
    palette: {
      sky: ['#07292f', '#03090f'],
      glow: 'rgba(40, 190, 180, 0.26)',
      lights: [
        [60, 205, 195],
        [240, 70, 150],
        [255, 240, 225],
        [90, 140, 255],
      ],
    },
    intro: [
      'Durban goes out in the heat. The evening starts on the beachfront while the Indian Ocean is still warm.',
      'From there it moves up to the bars on the ridge, and for the real thing it heads out to the townships where gqom was made.',
    ],
    facts: [
      { label: 'Also called', value: 'eThekwini, Durbs' },
      { label: 'Sound', value: 'Gqom, which was born here, alongside deep house' },
      { label: 'Peak nights', value: 'Friday to Sunday' },
      { label: 'Eat after', value: 'A bunny chow: a hollowed loaf filled with curry, eaten with your hands' },
      { label: 'Season', value: 'Warm all year, and busiest in December when Gauteng arrives.' },
    ],
    districts: [
      {
        name: 'Florida Road',
        text: 'A long street of restaurants and bars in old Edwardian and Victorian houses in Morningside. The default first stop.',
      },
      {
        name: 'Umhlanga',
        text: 'North of the city, coastal and upmarket. Hotel terraces and cocktail bars along the promenade, between the pier and the lighthouse.',
      },
      {
        name: 'Umlazi',
        text: 'The township south of the city, where the big shisanyama venues run from Sunday lunch until late.',
      },
      {
        name: 'The Golden Mile',
        text: 'The beachfront promenade. Come at sunset, before anything else has opened.',
      },
    ],
  },
  {
    slug: 'cape-town',
    name: 'Cape Town',
    localName: 'iKapa',
    province: 'Western Cape',
    tagline: 'Sunset first, everything else after.',
    seed: 1652,
    image: null,
    palette: {
      sky: ['#10213a', '#04070f'],
      glow: 'rgba(110, 150, 220, 0.26)',
      lights: [
        [130, 170, 235],
        [240, 205, 140],
        [240, 246, 255],
        [70, 110, 200],
      ],
    },
    intro: [
      'Cape Town plans its night around the sunset. In summer the light lasts until about eight, so the evening begins outdoors, with a view.',
      'Only later does it move into the streets of the city bowl, where bars, live rooms and clubs sit a few blocks apart.',
    ],
    facts: [
      { label: 'Also called', value: 'iKapa, the Mother City' },
      { label: 'Sound', value: 'House and jazz, with amapiano on the big nights' },
      { label: 'Peak nights', value: 'Thursday to Saturday' },
      { label: 'Eat after', value: 'A Gatsby: a long roll filled with chips and steak or polony, made to share' },
      { label: 'Season', value: 'November to March. Winter is wet and quieter.' },
    ],
    districts: [
      {
        name: 'Bree Street',
        text: 'Wine bars, cocktail bars and restaurants, door after door. The grown-up strip.',
      },
      {
        name: 'Long Street',
        text: 'Victorian balconies, backpackers and clubs. Louder, later and less polished.',
      },
      {
        name: 'Kloof Street',
        text: 'Runs uphill from the centre, with terraces and small bars most of the way.',
      },
      {
        name: 'Camps Bay',
        text: 'A palm-lined beachfront strip that faces straight into the sunset.',
      },
      {
        name: 'Observatory',
        text: 'Lower Main Road: student bars, live music and no dress code.',
      },
    ],
  },
];

export const findCity = (slug) => cities.find((city) => city.slug === slug);

export const nextCity = (slug) => {
  const index = cities.findIndex((city) => city.slug === slug);
  return cities[(index + 1) % cities.length];
};
