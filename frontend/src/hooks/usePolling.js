import { useCallback, useEffect, useRef, useState } from 'react';

export function usePolling(asyncFn, intervalMs = 10000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const fnRef = useRef(asyncFn);

  useEffect(() => {
    fnRef.current = asyncFn;
  }, [asyncFn]);

  const execute = useCallback(async (isInitial = false) => {
    if (isInitial) {
      setLoading(true);
    }
    try {
      const result = await fnRef.current();
      setData(result);
      setError(null);
      setLastUpdated(new Date().toISOString());
    } catch (err) {
      setError(err.message || 'Failed to fetch data');
    } finally {
      if (isInitial) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    execute(true);
    if (!intervalMs || intervalMs <= 0) {
      return undefined;
    }
    const timer = window.setInterval(() => execute(false), intervalMs);
    return () => window.clearInterval(timer);
  }, [execute, intervalMs]);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refetch: () => execute(false),
  };
}
