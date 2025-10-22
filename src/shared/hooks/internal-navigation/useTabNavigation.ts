import { useCallback, useMemo, useState } from "react";

export function useTabNavigation<T extends string>(initial: T, opts?: { maxHistory?: number }) {
  const maxHistory = opts?.maxHistory ?? 50;
  const [history, setHistory] = useState<T[]>([initial]);
  const [isNavigatingForward, setIsNavigatingForward] = useState(true);

  const activeTab = useMemo(() => history[history.length - 1], [history]);
  const previousTab = useMemo(() => (history.length > 1 ? history[history.length - 2] : null), [history]);

  const pushHistory = useCallback((next: T) => {
    setHistory((prev) => {
      if (prev[prev.length - 1] === next) return prev; // evita duplicate consecutivo
      const nextArr = [...prev, next];
      if (nextArr.length > maxHistory) nextArr.splice(0, nextArr.length - maxHistory);
      return nextArr;
    });
  }, [maxHistory]);

  const navigateTo = useCallback((next: T) => {
    pushHistory(next);
    setIsNavigatingForward(true);
  }, [pushHistory]);

  const replace = useCallback((next: T) => {
    setHistory((prev) => {
      if (prev.length === 0) return [next];
      if (prev[prev.length - 1] === next) return prev;
      const copy = prev.slice(0, prev.length - 1);
      copy.push(next);
      return copy;
    });
    setIsNavigatingForward(true);
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    setIsNavigatingForward(false);
  }, []);

  const reset = useCallback((view: T = initial) => {
    setHistory([view]);
    setIsNavigatingForward(true);
  }, [initial]);

  const onTabChange = useCallback((next: T) => {
    navigateTo(next);
  }, [navigateTo]);

  const canGoBack = history.length > 1;

  return {
    activeTab,
    previousTab,
    history,
    isNavigatingForward,
    canGoBack,

    // actions
    onTabChange,
    navigateTo,
    replace,
    goBack,
    reset,
  } as const;
}