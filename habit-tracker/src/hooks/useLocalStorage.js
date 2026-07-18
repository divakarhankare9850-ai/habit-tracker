import { useEffect, useRef, useState } from 'react';
import { loadState, saveState } from '../utils/storage';

// Loads once on mount, then persists every subsequent change automatically.
// Exposes `isLoaded` so callers can show a skeleton until the initial read completes.
export function useLocalStorage() {
  const [state, setState] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const hasHydrated = useRef(false);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setIsLoaded(true);
    hasHydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hasHydrated.current || state === null) return;
    saveState(state);
  }, [state]);

  return [state, setState, isLoaded];
}
