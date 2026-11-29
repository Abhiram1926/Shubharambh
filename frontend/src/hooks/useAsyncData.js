import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async loader and tracks { data, isLoading, error }.
 * `reload()` re-runs the loader (used by "Try again" buttons).
 */
export function useAsyncData(loader, initialData = null) {
  const [state, setState] = useState({ data: initialData, isLoading: true, error: null });
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  const run = useCallback(async () => {
    setState((s) => ({ ...s, isLoading: true, error: null }));
    try {
      const data = await loaderRef.current();
      setState({ data, isLoading: false, error: null });
    } catch (error) {
      setState({ data: initialData, isLoading: false, error });
    }
    // initialData is intentionally excluded; it only seeds the first render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    run();
  }, [run]);

  return { ...state, reload: run };
}
