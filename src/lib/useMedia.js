import { useEffect, useState } from 'react';

export function useMedia(query) {
  const get = () =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false;
  const [matches, setMatches] = useState(get);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export const useIsPhone = () => useMedia('(max-width: 900px)');
export const useIsDesktop = () => useMedia('(min-width: 1024px)');
export const useIsNarrow = () => useMedia('(max-width: 480px)');
