import { useState, useEffect, useRef, useCallback } from 'react';
import { paperCardItems } from '../constants/paperCardItems';

const AUTO_SWITCH_DELAY = 7500;
const TRANSITION_DURATION = 400;
const ENTER_LOCK_DURATION = 1800;

interface UseCarouselOptions {
  autoPlay?: boolean;
  itemCount?: number;
}

export interface UseCarouselReturn {
  selectedIndex: number;
  prevIndex: number | null;
  isTransitioning: boolean;
  isEntering: boolean;
  videoVisible: boolean;
  videoRefs: React.MutableRefObject<(HTMLVideoElement | null)[]>;
  setVideoRef: (el: HTMLVideoElement | null, index: number) => void;
  handleSelect: (i: number) => void;
  goNext: () => void;
  goPrev: () => void;
}

export const useFeatureShowcaseCarousel = ({
  autoPlay = true,
  itemCount = paperCardItems.length,
}: UseCarouselOptions = {}): UseCarouselReturn => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);
  const [isEntering, setIsEntering] = useState(true);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const setVideoRef = useCallback((el: HTMLVideoElement | null, index: number) => {
    videoRefs.current[index] = el;
  }, []);

  const transitionTo = useCallback(
    (nextIndex: number) => {
      if (isTransitioning || isEntering) return;
      if (nextIndex === selectedIndex) return;

      setPrevIndex(selectedIndex);
      setIsTransitioning(true);

      setTimeout(() => {
        setSelectedIndex(nextIndex);
        setTimeout(() => setIsTransitioning(false), TRANSITION_DURATION);
      }, 150);
    },
    [isTransitioning, isEntering, selectedIndex],
  );

  const handleSelect = useCallback(
    (i: number) => {
      setUserInteracted(true);
      transitionTo(i);
    },
    [transitionTo],
  );

  const goNext = useCallback(() => {
    setUserInteracted(true);
    transitionTo((selectedIndex + 1) % itemCount);
  }, [transitionTo, selectedIndex, itemCount]);

  const goPrev = useCallback(() => {
    setUserInteracted(true);
    transitionTo((selectedIndex - 1 + itemCount) % itemCount);
  }, [transitionTo, selectedIndex, itemCount]);

  // Video sync
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === selectedIndex && videoVisible) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [selectedIndex, videoVisible]);

  // Auto play
  useEffect(() => {
    if (!autoPlay || userInteracted) return;

    const interval = setInterval(() => {
      if (isTransitioning || isEntering) return;
      const next = (selectedIndex + 1) % itemCount;
      setPrevIndex(selectedIndex);
      setSelectedIndex(next);
    }, AUTO_SWITCH_DELAY);

    return () => clearInterval(interval);
  }, [selectedIndex, isTransitioning, userInteracted, isEntering, autoPlay, itemCount]);

  // Reset auto after user interaction
  useEffect(() => {
    if (!userInteracted) return;
    const timeout = setTimeout(() => setUserInteracted(false), 3000);
    return () => clearTimeout(timeout);
  }, [userInteracted]);

  // Enter lock
  useEffect(() => {
    const timeout = setTimeout(() => setIsEntering(false), ENTER_LOCK_DURATION);
    return () => clearTimeout(timeout);
  }, []);

  // Video reveal delay
  useEffect(() => {
    const timeout = setTimeout(() => setVideoVisible(true), 2200);
    return () => clearTimeout(timeout);
  }, []);

  return {
    selectedIndex,
    prevIndex,
    isTransitioning,
    isEntering,
    videoVisible,
    videoRefs,
    setVideoRef,
    handleSelect,
    goNext,
    goPrev,
  };
};