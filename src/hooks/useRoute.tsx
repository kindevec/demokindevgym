import React, { useState, useEffect, useCallback } from 'react';

export type Route = '/' | '/nosotros' | '/servicios' | '/planes' | '/tienda' | '/contacto';

const VALID_ROUTES: Route[] = ['/', '/nosotros', '/servicios', '/planes', '/tienda', '/contacto'];

function getRouteFromHash(): Route {
  const hash = window.location.hash.replace('#', '') || '/';
  return VALID_ROUTES.includes(hash as Route) ? (hash as Route) : '/';
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to: Route) => {
    window.location.hash = `#${to}`;
  }, []);

  return { route, navigate };
}

export function Link({
  to,
  children,
  className = '',
  onClick,
  ...rest
}: {
  to: Route;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  [key: string]: unknown;
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onClick) onClick();
    window.location.hash = `#${to}`;
  };

  return (
    <a href={`#${to}`} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
