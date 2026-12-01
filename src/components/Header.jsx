import { useEffect, useRef, useState } from 'react';
import { Link } from '../router.jsx';
import { cities } from '../data/cities.js';
import NightClock from './NightClock.jsx';
import './Header.css';

const sections = [
  { to: '/#cities', label: 'Cities' },
  { to: '/#sounds', label: 'Sounds' },
  { to: '/#night', label: 'The night' },
  { to: '/#lexicon', label: 'Lexicon' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();

  // Following any link in the menu closes it.
  const onMenuClick = (event) => {
    if (event.target.closest('a')) closeMenu();
  };

  return (
    <header className="site-header" data-scrolled={scrolled ? '' : undefined}>
      <div className="site-header__bar">
        <nav className="site-header__nav" aria-label="Sections">
          <ul>
            {sections.map((section) => (
              <li key={section.to}>
                <Link to={section.to}>{section.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <button type="button" className="site-header__menu-button" onClick={openMenu} aria-haspopup="dialog">
          Menu
        </button>

        <Link to="/" className="wordmark" aria-label="Mzansi Life, front page">
          Mzansilife
        </Link>

        <NightClock />
      </div>

      <dialog className="menu" ref={menuRef} aria-label="Menu" onClick={onMenuClick}>
        <div className="menu__bar">
          <button type="button" className="menu__close" onClick={closeMenu}>
            Close
          </button>
          <span className="wordmark" aria-hidden="true">
            Mzansilife
          </span>
        </div>

        <nav className="menu__nav" aria-label="Menu">
          <ul className="menu__sections">
            {sections.map((section) => (
              <li key={section.to}>
                <Link to={section.to}>{section.label}</Link>
              </li>
            ))}
          </ul>
          <ul className="menu__cities">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link to={`/cities/${city.slug}`}>{city.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
