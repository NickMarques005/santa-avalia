import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_AUTOPLAY_INTERVAL_MS, SLIDER_ANIMATION_DURATION_MS } from "../constants/sliderTiming.constants";
import { FeaturedSliderCardSlot } from "../types/featuredSlider.types";

interface UseFeaturedSliderBehaviorParams {
  total: number;
  autoPlayInterval?: number;
}

interface UseFeaturedSliderBehaviorResult {
  activeIndex: number;
  animating: boolean;
  getSlot: (index: number) => FeaturedSliderCardSlot;
  goNext: () => void;
  goPrev: () => void;
  goTo: (index: number) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const useFeaturedSliderBehavior = ({
  total,
  autoPlayInterval = DEFAULT_AUTOPLAY_INTERVAL_MS,
}: UseFeaturedSliderBehaviorParams): UseFeaturedSliderBehaviorResult => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pausedRef = useRef(false);

  const setActive = useCallback(
    (index: number) => {
      if (animating || index === activeIndex || total <= 1) return;
      setAnimating(true);
      setActiveIndex(index);
      setTimeout(() => setAnimating(false), SLIDER_ANIMATION_DURATION_MS);
    },
    [animating, activeIndex, total],
  );

  const goNext = useCallback(() => {
    setActive((activeIndex + 1) % total);
  }, [activeIndex, total, setActive]);

  const goPrev = useCallback(() => {
    setActive((activeIndex - 1 + total) % total);
  }, [activeIndex, total, setActive]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (total > 1) {
      timerRef.current = setInterval(() => {
        if (!pausedRef.current) goNext();
      }, autoPlayInterval);
    }
  }, [goNext, total, autoPlayInterval]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  const getSlot = useCallback(
    (index: number): FeaturedSliderCardSlot => {
      const offset = (index - activeIndex + total) % total;

      if (offset === 0) return "active";
      if (offset === 1 && total >= 2) return "next1";
      if (offset === 2 && total >= 3) return "next2";

      if (total >= 5) {
        if (offset === 3) return "next3";
        if (offset === total - 1) return "prev";
      } else if (total === 4 && offset === total - 1) {
        return "prev";
      }

      return "hidden";
    },
    [activeIndex, total],
  );

  const goTo = useCallback(
    (index: number) => {
      setActive(index);
      resetTimer();
    },
    [setActive, resetTimer],
  );

  const handleNext = useCallback(() => {
    goNext();
    resetTimer();
  }, [goNext, resetTimer]);

  const handlePrev = useCallback(() => {
    goPrev();
    resetTimer();
  }, [goPrev, resetTimer]);

  return {
    activeIndex,
    animating,
    getSlot,
    goNext: handleNext,
    goPrev: handlePrev,
    goTo,
    onMouseEnter: () => {
      pausedRef.current = true;
    },
    onMouseLeave: () => {
      pausedRef.current = false;
    },
  };
};