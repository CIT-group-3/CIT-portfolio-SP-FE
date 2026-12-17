import { useEffect, useEffectEvent, useState } from "react";

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: unknown;
}

interface Result<T> {
  key: string;
  data: T | null;
  error: unknown;
}

// Runs `load` when the component mounts and again whenever `key` changes
// (e.g. the id from the URL). Results from an outdated call are ignored,
// so a slow old request can never overwrite newer data.
export function useAsync<T>(load: () => Promise<T>, key: string): AsyncState<T> {
  const [result, setResult] = useState<Result<T> | null>(null);

  // Always calls the latest `load` without making it an effect dependency.
  const runLoad = useEffectEvent(load);

  useEffect(() => {
    let ignore = false;

    runLoad().then(
      (data) => {
        if (!ignore) setResult({ key, data, error: null });
      },
      (error: unknown) => {
        if (!ignore) setResult({ key, data: null, error });
      },
    );

    return () => {
      ignore = true;
    };
  }, [key]);

  // Still loading until there is a result for the current key.
  if (result?.key !== key) {
    return { data: null, loading: true, error: null };
  }

  return { data: result.data, loading: false, error: result.error };
}
