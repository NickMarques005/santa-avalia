import { useCallback, useEffect, useRef, useState } from "react";

// Folga (px) para o arredondamento do scroll não deixar a seta "meio ativa" no fim da trilha.
const EDGE_TOLERANCE = 4;

/**
 * Controles de uma trilha horizontal com scroll-snap: setas anterior/próximo que rolam uma "página"
 * (a largura visível) e flags de borda. `canScroll` é false quando tudo cabe — aí não há setas.
 * Recalcula ao rolar, ao redimensionar a trilha/janela e quando `itemCount` muda.
 */
export function useHorizontalSlider<T extends HTMLElement = HTMLDivElement>(itemCount: number) {
  const trackRef = useRef<T | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > EDGE_TOLERANCE);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - EDGE_TOLERANCE);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update, itemCount]);

  const scrollPage = useCallback((direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: "smooth" });
  }, []);

  return {
    trackRef,
    canPrev,
    canNext,
    canScroll: canPrev || canNext,
    scrollPrev: () => scrollPage(-1),
    scrollNext: () => scrollPage(1),
  };
}

export default useHorizontalSlider;
