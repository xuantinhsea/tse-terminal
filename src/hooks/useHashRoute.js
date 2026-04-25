import { useState, useEffect, useCallback } from 'react';

const DEFAULT_ROUTE = '/cockpit';

function parseHash() {
  const h = window.location.hash || '';
  if (!h.startsWith('#')) return DEFAULT_ROUTE;
  const route = h.slice(1) || DEFAULT_ROUTE;
  return route.startsWith('/') ? route : '/' + route;
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash());

  useEffect(() => {
    if (!window.location.hash) window.location.hash = '#' + DEFAULT_ROUTE;
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path) => {
    const target = path.startsWith('/') ? path : '/' + path;
    window.location.hash = '#' + target;
  }, []);

  return [route, navigate];
}

export const TABS = [
  { slug: '/cockpit',   icon: '⚡', label: 'COCKPIT',   sub: 'Trading' },
  { slug: '/research',  icon: '🔬', label: 'RESEARCH',  sub: 'AI Analysis' },
  { slug: '/macro',     icon: '🌐', label: 'MACRO',     sub: 'Sectors / Global' },
  { slug: '/news',      icon: '📰', label: 'NEWS',      sub: 'Events / Calendar' },
  { slug: '/portfolio', icon: '💼', label: 'PORTFOLIO', sub: 'P&L / Risk' },
  { slug: '/digest',    icon: '✉',  label: 'DIGEST',    sub: 'Email Reports' },
];
