import { useEffect, useRef, useState, type RefObject } from "react";

interface UseScrollCollapseOptions {
  threshold?: number;
  containerRef?: RefObject<HTMLElement | null>;
}

// true assim que o container (ou a window, por padrão) passa do threshold de
// scroll — usado por headers que colapsam ao rolar (ex: CurrentEventLiveHeader).
export function useScrollCollapse(opts?: UseScrollCollapseOptions): boolean {
  const { threshold = 24, containerRef } = opts ?? {};
  const [collapsed, setCollapsed] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const target: HTMLElement | Window = containerRef?.current ?? window;

    const getScrollTop = () =>
      target === window ? window.scrollY : (target as HTMLElement).scrollTop;

    const handleScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        setCollapsed(getScrollTop() > threshold);
        rafRef.current = null;
      });
    };

    target.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      target.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef, threshold]);

  return collapsed;
}
