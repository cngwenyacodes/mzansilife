import { Link } from '../router.jsx';
import { cities } from '../data/cities.js';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <h1 id="not-found-title" className="not-found__title">
        We can&rsquo;t find that page
      </h1>
      <p className="not-found__text">
        The address may be mistyped, or the page may have moved. Go back to the front page, or pick a city.
      </p>
      <Link className="text-link" to="/">
        Go to the front page
      </Link>
      <ul className="not-found__cities">
        {cities.map((city) => (
          <li key={city.slug}>
            <Link to={`/cities/${city.slug}`}>{city.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
