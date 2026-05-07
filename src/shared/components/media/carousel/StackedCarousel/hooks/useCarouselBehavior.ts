import { useState, useEffect, useCallback, useRef } from "react";

interface UseCarouselBehaviorProps {
  itemsLength: number;
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  autoPlay: boolean;
  autoPlayInterval: number;
  cardWidth: number;
  infinite?: boolean;
}

const wrap = (index: number, length: number) =>
  ((index % length) + length) % length;

export const useCarouselBehavior = ({
  itemsLength,
  activeIndex: controlledIndex,
  onActiveChange,
  autoPlay,
  autoPlayInterval,
  cardWidth,
  infinite = true,
}: UseCarouselBehaviorProps) => {
  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayTimerRef = useRef<number | null>(null);

  const activeIndex =
    controlledIndex !== undefined ? controlledIndex : internalIndex;

  const setActiveIndex = useCallback(
    (indexOrUpdater: number | ((prev: number) => number)) => {
      const raw =
        typeof indexOrUpdater === "function"
          ? indexOrUpdater(activeIndex)
          : indexOrUpdater;

      const newIndex = infinite
        ? wrap(raw, itemsLength)
        : Math.max(0, Math.min(raw, itemsLength - 1));

      if (controlledIndex === undefined) {
        setInternalIndex(newIndex);
      }
      onActiveChange?.(newIndex);
    },
    [controlledIndex, itemsLength, onActiveChange, activeIndex, infinite]
  );

  const goToPrev = useCallback(() => {
    setActiveIndex(activeIndex - 1);
  }, [activeIndex, setActiveIndex]);

  const goToNext = useCallback(() => {
    setActiveIndex(activeIndex + 1);
  }, [activeIndex, setActiveIndex]);

  const goToIndex = useCallback(
    (index: number) => {
      setActiveIndex(index);
    },
    [setActiveIndex]
  );

  // Auto-play
  useEffect(() => {
    if (!autoPlay || isPaused || itemsLength === 0) {
      if (autoPlayTimerRef.current) {
        window.clearInterval(autoPlayTimerRef.current);
        autoPlayTimerRef.current = null;
      }
      return;
    }

    autoPlayTimerRef.current = window.setInterval(() => {
      setActiveIndex((prev: number) => prev + 1);
    }, autoPlayInterval);

    return () => {
      if (autoPlayTimerRef.current) {
        window.clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval, isPaused, itemsLength, setActiveIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToPrev, goToNext]);

  const [isDragging, setIsDragging] = useState(false);
  const isPointerDown = useRef(false);
  const dragStartX = useRef(0);
  const dragCurrentX = useRef(0);
  const dragDelta = useRef(0);
  const dragVelocity = useRef(0);
  const lastDragTime = useRef(0);
  // Pixels mínimos de movimento para considerar drag intencional
  const DRAG_THRESHOLD = 8;

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    // Registra intenção mas NÃO ativa isDragging ainda
    isPointerDown.current = true;
    dragStartX.current = e.clientX;
    dragCurrentX.current = e.clientX;
    dragDelta.current = 0;
    dragVelocity.current = 0;
    lastDragTime.current = Date.now();
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isPointerDown.current) return;

      const now = Date.now();
      const deltaTime = now - lastDragTime.current;
      const deltaX = e.clientX - dragCurrentX.current;

      dragCurrentX.current = e.clientX;
      dragDelta.current = e.clientX - dragStartX.current;

      if (deltaTime > 0) {
        dragVelocity.current = deltaX / deltaTime;
      }

      lastDragTime.current = now;

      // Ativa isDragging apenas após ultrapassar threshold
      if (!isDragging && Math.abs(dragDelta.current) > DRAG_THRESHOLD) {
        setIsDragging(true);
        setIsPaused(true);
      }
    },
    [isDragging]
  );

  const handlePointerUp = useCallback(() => {
    if (!isPointerDown.current) return;

    const distanceThreshold = cardWidth * 0.2;
    const velocityThreshold = 0.3;

    const shouldNavigate =
      isDragging &&
      (Math.abs(dragDelta.current) > distanceThreshold ||
        Math.abs(dragVelocity.current) > velocityThreshold);

    if (shouldNavigate) {
      const direction =
        dragDelta.current > 0 || dragVelocity.current > 0 ? 1 : -1;
      if (direction > 0) {
        goToPrev();
      } else {
        goToNext();
      }
    }

    isPointerDown.current = false;
    setIsDragging(false);
    dragDelta.current = 0;
    dragVelocity.current = 0;
    setTimeout(() => setIsPaused(false), 100);
  }, [isDragging, cardWidth, goToPrev, goToNext]);

  // ─── Touch (mobile) ─────────────────────────────────────────────────────────
  // Touch já funcionava corretamente — mantido como estava.

  const touchStartX = useRef(0);
  const touchCurrentX = useRef(0);
  const touchVelocity = useRef(0);
  const lastTouchTime = useRef(0);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = e.touches[0].clientX;
    touchVelocity.current = 0;
    lastTouchTime.current = Date.now();
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;

      const now = Date.now();
      const deltaTime = now - lastTouchTime.current;
      const currentX = e.touches[0].clientX;
      const deltaX = currentX - touchCurrentX.current;

      touchCurrentX.current = currentX;

      if (deltaTime > 0) {
        touchVelocity.current = deltaX / deltaTime;
      }

      lastTouchTime.current = now;
    },
    [isDragging]
  );

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;

    const touchDelta = touchCurrentX.current - touchStartX.current;
    const distanceThreshold = cardWidth * 0.15;
    const velocityThreshold = 0.2;

    const shouldNavigate =
      Math.abs(touchDelta) > distanceThreshold ||
      Math.abs(touchVelocity.current) > velocityThreshold;

    if (shouldNavigate) {
      const direction =
        touchDelta > 0 || touchVelocity.current > 0 ? 1 : -1;
      if (direction > 0) {
        goToPrev();
      } else {
        goToNext();
      }
    }

    setIsDragging(false);
    touchVelocity.current = 0;
    setTimeout(() => setIsPaused(false), 100);
  }, [isDragging, cardWidth, goToPrev, goToNext]);

  return {
    activeIndex,
    isPaused,
    setIsPaused,
    isDragging,
    goToPrev,
    goToNext,
    goToIndex,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
};