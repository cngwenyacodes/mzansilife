import { Link } from '../router.jsx';
import { dusk } from '../data/cities.js';
import LightStudy from './LightStudy.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <LightStudy className="hero__light" palette={dusk} seed={1800} count={64} horizon={0.58} animated />

      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          Mzansi after dark
        </h1>
        <p className="hero__lede">
          A guide to going out in South Africa: five cities, six sounds, and the hours between sunset and sunrise.
        </p>
        <p className="hero__links">
          <Link className="text-link" to="/#cities">
            Browse the cities
          </Link>
          <Link className="text-link" to="/#sounds">
            Meet the sounds
          </Link>
        </p>
      </div>
    </section>
  );
}
