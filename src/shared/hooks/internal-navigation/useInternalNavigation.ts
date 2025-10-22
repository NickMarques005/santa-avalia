import { useCallback, useMemo, useState } from "react";

export function useInternalNavigation<T extends string>(initialView: T, opts?: { maxHistory?: number }) {
  const maxHistory = opts?.maxHistory ?? 50;
  const [history, setHistory] = useState<T[]>([initialView]);
  const [isNavigatingForward, setIsNavigatingForward] = useState(true);

  const currentView = useMemo(() => history[history.length - 1], [history]);
  const previousView = useMemo(() => (history.length > 1 ? history[history.length - 2] : null), [history]);

  const navigateTo = useCallback((view: T) => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === view) return prev;
      const next = [...prev, view];
      if (next.length > maxHistory) next.splice(0, next.length - maxHistory);
      return next;
    });
    setIsNavigatingForward(true);
  }, [maxHistory]);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    setIsNavigatingForward(false);
  }, []);

  const reset = useCallback((view: T = initialView) => {
    setHistory([view]);
    setIsNavigatingForward(true);
  }, [initialView]);

  const canGoBack = history.length > 1;

  return {
    currentView,
    previousView,
    history,
    navigateTo,
    goBack,
    reset,
    canGoBack,
    isNavigatingForward,
  } as const;
}