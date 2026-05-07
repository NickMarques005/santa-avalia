import { useEffect, RefObject } from "react";

export interface UseScrollToTopOptions {
  dependencies: unknown[]; // dependencias para o comportamento do scroll
  elementRef?: RefObject<HTMLElement | null>; // ref do elemento que define o scroll
  scrollId?: string; // id do scroll
  behavior?: ScrollBehavior; // comportamento do scroll
  delay?: number; // delay em ms
  enabled?: boolean; // ligado/desligado
  topOffset?: number; // offset
  targetTopRef?: RefObject<HTMLElement | null>; // ref do elemento que define o topo do scroll
}

export const useScrollToTop = (options: UseScrollToTopOptions) => {
  const {
    dependencies,
    elementRef,
    scrollId,
    behavior = "smooth",
    delay = 0,
    enabled = true,
    topOffset = 0,
    targetTopRef,
  } = options;

  useEffect(() => {
    if (!enabled) return;

    const scrollToTop = () => {
      // Resolve o elemento: elementRef tem prioridade, depois scrollId, depois window
      const el =
        elementRef?.current ??
        (scrollId ? document.getElementById(scrollId) : null);

      // Se temos um targetTopRef, calculamos a posição dele
      let calculatedOffset = topOffset;

      if (targetTopRef?.current && el) {
        const containerRect = el.getBoundingClientRect();
        const targetRect = targetTopRef.current.getBoundingClientRect();
        calculatedOffset = targetRect.top - containerRect.top + el.scrollTop;
      }

      if (el) {
        el.scrollTo({ top: calculatedOffset, behavior });
      } else {
        window.scrollTo({ top: calculatedOffset, behavior });
      }
    };

    if (delay > 0) {
      const timeoutId = setTimeout(scrollToTop, delay);
      return () => clearTimeout(timeoutId);
    } else {
      scrollToTop();
    }
  }, [...dependencies, enabled]); // eslint-disable-line react-hooks/exhaustive-deps
};

export default useScrollToTop;
