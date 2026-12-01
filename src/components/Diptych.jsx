import { Link } from '../router.jsx';
import { findCity } from '../data/cities.js';
import LightStudy from './LightStudy.jsx';
import './Diptych.css';

const panels = [
  {
    slug: 'soweto',
    title: 'Sunday in Soweto',
    text: 'The week ends on Vilakazi Street, with meat on the fire and the music outdoors.',
    link: 'Go to Soweto',
    seed: 71,
  },
  {
    slug: 'durban',
    title: 'Durban made gqom',
    text: 'A darker, heavier sound from the townships of eThekwini that travelled the world.',
    link: 'Go to Durban',
    seed: 31,
  },
];

export default function Diptych() {
  return (
    <section className="diptych" aria-label="Features">
      {panels.map((panel) => {
        const city = findCity(panel.slug);
        return (
          <article className="diptych__panel" key={panel.slug}>
            <LightStudy
              className="diptych__light"
              palette={city.palette}
              seed={panel.seed}
              count={52}
              horizon={0.46}
              image={city.image}
            />
            <div className="diptych__text">
              <h2 className="diptych__title">{panel.title}</h2>
              <p className="diptych__line">{panel.text}</p>
              <Link className="text-link" to={`/cities/${panel.slug}`}>
                {panel.link}
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}
