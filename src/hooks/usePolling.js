import { useEffect, useRef, useState } from "react";

function isEqual(a, b) {
  // cheap deep-equality for typical JSON payloads — good enough here.
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return false;
  }
}

export default function usePolling(fetcher, intervalMs = 5000) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);
  const timerRef = useRef(null);
  const firstFetchDoneRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    async function run(polite = true) {
      // polite === true means: do not set loading spinner for repeated polls
      if (!polite) setLoading(true); // refresh() will call with polite=false
      try {
        const res = await fetcher();
        if (!mountedRef.current) return;
        // only update state if the response changed
        if (!isEqual(res, data)) {
          setData(res);
        }
        setError(null);
      } catch (err) {
        if (!mountedRef.current) return;
        setError(err);
      } finally {
        if (!mountedRef.current) return;
        setLoading(false);
        firstFetchDoneRef.current = true;
      }
    }

    // initial run: show loading
    run(false);

    timerRef.current = setInterval(() => run(true), intervalMs);

    return () => {
      mountedRef.current = false;
      clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, intervalMs]);

  const refresh = async () => {
    // explicit refresh: show small loading
    setLoading(true);
    try {
      const res = await fetcher();
      if (!isEqual(res, data)) setData(res);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    error,
    loading,
    refresh,
    isInitial: !firstFetchDoneRef.current,
  };
}
