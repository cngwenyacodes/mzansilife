import { Link } from '../router.jsx';
import { nextCity } from '../data/cities.js';
import LightStudy from '../components/LightStudy.jsx';
import PhotoCredit from '../components/PhotoCredit.jsx';
import './City.css';

export default function City({ city }) {
  const next = nextCity(city.slug);
  const [lede, ...paragraphs] = city.intro;

  return (
    <article className="city">
      <header className="city__hero">
        <LightStudy
          className="city__light"
          palette={city.palette}
          seed={city.seed}
          count={60}
          horizon={0.5}
          image={city.image}
          alt={city.image?.alt}
          priority
          animated
        />
        <div className="city__hero-text">
          <h1 className="city__name">{city.name}</h1>
          <p className="city__tagline">{city.tagline}</p>
          {city.image?.credit && (
            <p className="city__credit">
              Photo: <PhotoCredit credit={city.image.credit} />
            </p>
          )}
        </div>
      </header>

      <div className="city__body">
        <div className="city__intro">
          <p className="city__lede">{lede}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="city__facts">
          <div className="city__fact">
            <dt>Province</dt>
            <dd>{city.province}</dd>
          </div>
          {city.facts.map((fact) => (
            <div className="city__fact" key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="city__districts" aria-labelledby="districts-title">
        <h2 id="districts-title" className="section-title">
          Where the night happens
        </h2>
        <ul className="city__district-list">
          {city.districts.map((district) => (
            <li className="city__district" key={district.name}>
              <h3 className="city__district-name">{district.name}</h3>
              <p>{district.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <nav className="city__pager" aria-label="More cities">
        <Link className="city__next" to={`/cities/${next.slug}`}>
          <span className="city__next-label">Next city</span>
          <span className="city__next-name">{next.name}</span>
        </Link>
        <Link className="text-link" to="/#cities">
          See all cities
        </Link>
      </nav>
    </article>
  );
}
