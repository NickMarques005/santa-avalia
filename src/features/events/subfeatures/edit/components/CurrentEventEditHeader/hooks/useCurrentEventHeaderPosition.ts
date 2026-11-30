import { useEffect, useRef, useState } from "react";

export function useCurrentEventHeaderPosition(wrapperRef?: React.RefObject<HTMLElement | null>) {
  const [leftPx, setLeftPx] = useState<number | null>(null);
  const [widthPx, setWidthPx] = useState<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const measure = (el?: Element | null) => {
    try {
      const target = (el as HTMLElement) ?? wrapperRef?.current ?? document.documentElement;
      if (!target) {
        setLeftPx(window.innerWidth / 2);
        setWidthPx(Math.min(1200, window.innerWidth));
        return;
      }
      const r = (target as Element).getBoundingClientRect();
      setLeftPx(r.left + r.width / 2);
      setWidthPx(Math.min(r.width, window.innerWidth));
    } catch (err) {
      console.warn("useHeaderPosition: measure error", err);
    }
  };

  useEffect(() => {
    const handler = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => measure(wrapperRef?.current ?? document.documentElement));
    };

    handler();
    window.addEventListener("resize", handler);

    const observedEl =
      wrapperRef?.current ?? document.querySelector(".headerPlaceholder") ?? document.documentElement;

    let ro: ResizeObserver | null = null;
    try {
      if (typeof ResizeObserver !== "undefined" && observedEl instanceof Element) {
        ro = new ResizeObserver(handler);
        ro.observe(observedEl);
      }
    } catch (err) {
      console.warn("useHeaderPosition: ResizeObserver error", err);
    }

    return () => {
      window.removeEventListener("resize", handler);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (ro && observedEl instanceof Element) {
        try {
          ro.unobserve(observedEl);
        } catch (err) {
          console.warn("useHeaderPosition: ro.unobserve error", err);
        }
        try {
          ro.disconnect();
        } catch (err) {
          console.warn("useHeaderPosition: ro.disconnect error", err);
        }
      }
    };
    // wrapperRef is stable object; ignore exhaustive-deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wrapperRef]);

  return { leftPx, widthPx, measure };
}
