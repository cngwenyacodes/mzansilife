import { useEffect, useRef, useState } from 'react';
import { Link } from '../router.jsx';
import { cities } from '../data/cities.js';
import LightStudy from './LightStudy.jsx';
import './CityRail.css';

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d={direction === 'previous' ? 'M17 10H3m5-5-5 5 5 5' : 'M3 10h14m-5-5 5 5-5 5'} />
    </svg>
  );
}

export default function CityRail() {
  const railRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const update = () => {
      const furthest = rail.scrollWidth - rail.clientWidth;
      setAtStart(rail.scrollLeft <= 2);
      setAtEnd(rail.scrollLeft >= furthest - 2);
    };
    update();
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      rail.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const step = (direction) => {
    const rail = railRef.current;
    const card = rail.querySelector('.city-rail__item');
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const distance = card ? card.getBoundingClientRect().width + gap : rail.clientWidth;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: direction * distance, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section id="cities" className="cities" aria-labelledby="cities-title">
      <div className="cities__head">
        <div>
          <h2 id="cities-title" className="section-title">
            The cities
          </h2>
          <p className="section-intro">Every city goes out differently. Start with the one you are in.</p>
        </div>
        <div className="cities__controls">
          <button
            type="button"
            className="round-button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-label="Previous cities"
          >
            <Arrow direction="previous" />
          </button>
          <button
            type="button"
            className="round-button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-label="Next cities"
          >
            <Arrow direction="next" />
          </button>
        </div>
      </div>

      <ul className="city-rail" ref={railRef}>
        {cities.map((city) => (
          <li className="city-rail__item" key={city.slug}>
            <Link className="city-card" to={`/cities/${city.slug}`}>
              <span className="city-card__plate">
                <LightStudy
                  className="city-card__light"
                  palette={city.palette}
                  seed={city.seed}
                  image={city.image}
                />
                <span className="city-card__local" aria-hidden="true">
                  {city.localName}
                </span>
              </span>
              <span className="city-card__name">{city.name}</span>
              <span className="city-card__province">{city.province}</span>
              <span className="city-card__tagline">{city.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
