import { useEffect } from 'react';
import { useRouter } from './router.jsx';
import { findCity } from './data/cities.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import City from './pages/City.jsx';
import NotFound from './pages/NotFound.jsx';

const SITE = 'Mzansi Life';

function resolve(path) {
  if (path === '/' || path === '') {
    return { page: 'home', title: `${SITE}: South Africa after dark` };
  }
  const match = path.match(/^\/cities\/([a-z-]+)\/?$/);
  const city = match ? findCity(match[1]) : undefined;
  if (city) {
    return { page: 'city', city, title: `${city.name} after dark | ${SITE}` };
  }
  return { page: 'missing', title: `Page not found | ${SITE}` };
}

export default function App() {
  const { path } = useRouter();
  const route = resolve(path);

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {route.page === 'home' && <Home />}
        {route.page === 'city' && <City key={route.city.slug} city={route.city} />}
        {route.page === 'missing' && <NotFound />}
      </main>
      <Footer />
    </>
  );
}
