import { Link } from '../router.jsx';
import { cities } from '../data/cities.js';
import PhotoCredit from './PhotoCredit.jsx';
import './Footer.css';

const sections = [
  { to: '/#cities', label: 'The cities' },
  { to: '/#sounds', label: 'The sounds' },
  { to: '/#night', label: 'The night, hour by hour' },
  { to: '/#lexicon', label: 'Words for the night' },
];

const credited = cities.filter((city) => city.image?.credit);

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__closing">See you at sunrise.</p>

      <div className="site-footer__columns">
        <nav aria-label="Cities">
          <h2 className="site-footer__heading">Cities</h2>
          <ul>
            {cities.map((city) => (
              <li key={city.slug}>
                <Link to={`/cities/${city.slug}`}>{city.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Guide">
          <h2 className="site-footer__heading">Guide</h2>
          <ul>
            {sections.map((section) => (
              <li key={section.to}>
                <Link to={section.to}>{section.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__note">
          <h2 className="site-footer__heading">Mzansi Life</h2>
          <p>
            An independent guide to South African nightlife. Enjoy responsibly. Alcohol is not for persons under the
            age of 18.
          </p>
          {credited.length > 0 && (
            <p className="site-footer__credits">
              Photography:{' '}
              {credited.map((city, index) => (
                <span key={city.slug}>
                  {city.name} by <PhotoCredit credit={city.image.credit} />
                  {index < credited.length - 1 ? '; ' : '.'}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      <p className="site-footer__legal">
        <span className="wordmark">Mzansilife</span>
        <span>&copy; {new Date().getFullYear()} Mzansi Life</span>
      </p>
    </footer>
  );
}
