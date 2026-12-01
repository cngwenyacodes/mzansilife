/*
 * A small History API router. The site has two kinds of page (the front page
 * and a city), so this replaces a routing library with ~80 lines:
 * a location store, a navigate() function and a <Link>.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const RouterContext = createContext(null);

const readLocation = () => ({
  path: window.location.pathname,
  hash: window.location.hash,
});

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Router({ children }) {
  const [location, setLocation] = useState(readLocation);
  // What produced the current location: 'load', 'push' (a link) or 'pop' (back/forward).
  const navigation = useRef({ type: 'load', samePage: false });

  useEffect(() => {
    const onPop = () => {
      navigation.current = { type: 'pop', samePage: false };
      setLocation(readLocation());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href);
    if (url.origin !== window.location.origin) {
      window.location.assign(url.href);
      return;
    }
    const next = url.pathname + url.search + url.hash;
    const current = window.location.pathname + window.location.search + window.location.hash;
    navigation.current = { type: 'push', samePage: url.pathname === window.location.pathname };
    if (next !== current) window.history.pushState(null, '', next);
    setLocation({ path: url.pathname, hash: url.hash });
  }, []);

  // After a link is followed, go to the target section or the top of the new page.
  // Back/forward is left to the browser so it can restore the scroll position.
  useEffect(() => {
    const { type, samePage } = navigation.current;
    navigation.current = { type: 'settled', samePage: false };
    if (type !== 'load' && type !== 'push') return;

    const id = decodeURIComponent(location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      const smooth = type === 'push' && samePage && !prefersReducedMotion();
      target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    } else if (type === 'push') {
      window.scrollTo(0, 0);
      document.getElementById('main')?.focus({ preventScroll: true });
    }
  }, [location]);

  const value = useMemo(() => ({ ...location, navigate }), [location, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  const router = useContext(RouterContext);
  if (!router) throw new Error('useRouter must be used inside <Router>');
  return router;
}

export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    onClick?.(event);
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (event.defaultPrevented || event.button !== 0 || modified || rest.target === '_blank') return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
