import { useState, useCallback, useEffect, useRef } from "react";

const ANIMATION_DURATION = 520;
export const DEFAULT_AUTOPLAY_INTERVAL = 7000;

export interface UseHeroSliderOptions {
  total: number;
  autoPlayInterval?: number;
}

export interface UseHeroSliderReturn {
  index: number;
  direction: number;
  isAnimating: boolean;
  goTo: (next: number, dir: number) => void;
  goNext: () => void;
  goPrev: () => void;
  resetTimer: () => void;
}

export function useHeroSliderBehavior({
  total,
  autoPlayInterval = DEFAULT_AUTOPLAY_INTERVAL,
}: UseHeroSliderOptions): UseHeroSliderReturn {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (next: number, dir: number) => {
      if (isAnimating || next === index) return;
      setIsAnimating(true);
      setDirection(dir);
      setIndex(next);
      setTimeout(() => setIsAnimating(false), ANIMATION_DURATION);
    },
    [isAnimating, index]
  );

  const goNext = useCallback(
    () => goTo((index + 1) % total, 1),
    [goTo, index, total]
  );

  const goPrev = useCallback(
    () => goTo((index - 1 + total) % total, -1),
    [goTo, index, total]
  );

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (total > 1) timerRef.current = setInterval(goNext, autoPlayInterval);
  }, [goNext, total, autoPlayInterval]);

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [resetTimer]);

  return { index, direction, isAnimating, goTo, goNext, goPrev, resetTimer };
}