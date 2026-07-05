import { useCallback, useState } from "react";

interface UseWelcomePanelNavigationReturn<T extends string> {
  currentIndex: number;
  currentSlide: T;
  isFirst: boolean;
  isLast: boolean;
  goNext: () => void;
  goBack: () => void;
  goTo: (index: number) => void;
  isNavigatingForward: boolean;
}

export function useWelcomePanelNavigation<T extends string>(
  slides: T[],
): UseWelcomePanelNavigationReturn<T> {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isNavigatingForward, setIsNavigatingForward] = useState(true);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, slides.length - 1));
    setIsNavigatingForward(true);
  }, [slides.length]);

  const goBack = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
    setIsNavigatingForward(false);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= slides.length) return;
      setIsNavigatingForward(index > currentIndex);
      setCurrentIndex(index);
    },
    [currentIndex, slides.length],
  );

  return {
    currentIndex,
    currentSlide: slides[currentIndex],
    isFirst: currentIndex === 0,
    isLast: currentIndex === slides.length - 1,
    goNext,
    goBack,
    goTo,
    isNavigatingForward,
  };
}
