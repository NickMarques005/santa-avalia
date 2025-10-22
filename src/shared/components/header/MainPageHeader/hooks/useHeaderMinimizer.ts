import { useEffect, useRef, useState } from "react";

const INACTIVITY_TIMEOUT = 1000; // 1 segundo
const SCROLL_THRESHOLD = 1; // 100vh

export const useHeaderMinimizer = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastInteraction = useRef<number>(Date.now());

  const startInactivityTimeout = () => {
    clearTimeout(timeoutRef.current!);
    timeoutRef.current = setTimeout(() => {
      const now = Date.now();
      if (now - lastInteraction.current >= INACTIVITY_TIMEOUT) {
        setIsMinimized(true);
      }
    }, INACTIVITY_TIMEOUT);
  };

  const handleInteraction = () => {
    lastInteraction.current = Date.now();
    if (isMinimized) setIsMinimized(false);
    clearTimeout(timeoutRef.current!);
  };

  useEffect(() => {
    const checkInactivityByScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      if (scrollY > vh * SCROLL_THRESHOLD) {
        startInactivityTimeout();
      } else {
        setIsMinimized(false);
        clearTimeout(timeoutRef.current!);
      }
    };

    window.addEventListener("scroll", checkInactivityByScroll);
    return () => window.removeEventListener("scroll", checkInactivityByScroll);
  }, []);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;

    const onMouseEnter = () => {
      handleInteraction(); // Cancela timeout e restaura
    };

    const onMouseLeave = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;

      // Só começa contagem se scrollY > threshold
      if (scrollY > vh * SCROLL_THRESHOLD) {
        startInactivityTimeout();
      } else {
        clearTimeout(timeoutRef.current!);
        setIsMinimized(false);
      }
    };

    node.addEventListener("mouseenter", onMouseEnter);
    node.addEventListener("mouseleave", onMouseLeave);

    return () => {
      node.removeEventListener("mouseenter", onMouseEnter);
      node.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [headerRef.current]);

  return {
    isMinimized,
    handleInteraction,
    headerRef,
  };
};
