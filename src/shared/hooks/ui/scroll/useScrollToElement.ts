import { useEffect, useRef } from "react";
import { UseScrollToElementOptions } from "@/shared/types/ui/scroll.types";
import { findScrollableParent, needsScrollToElement } from "@/shared/utils/ui/scroll/findScrollComponent";
import { scrollElementIntoView } from "@/shared/utils/ui/scroll/scrollElement";

/**
 * Hook para fazer scroll até um elemento quando ele muda
 */
export function useScrollToElement(
  element: HTMLElement | null,
  options: UseScrollToElementOptions = {}
) {
  const {
    behavior = "smooth",
    block = "center",
    offset = 0,
    delay = 0,
    onlyIfNotVisible = true,
    scrollContainerDataAttribute,
    visibilityMargin = 40, // margem padrão de 40px
    minVisiblePercentage = 60, // 60% visível mínimo
    onScrollComplete,
  } = options;

  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrolledElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Limpa timeout anterior se existir
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Se não há elemento, não faz nada
    if (!element) {
      lastScrolledElementRef.current = null;
      return;
    }

    // Evita scroll para o mesmo elemento consecutivamente
    if (element === lastScrolledElementRef.current) {
      return;
    }

    const performScroll = () => {
      if (!element) return;

      // Encontra o container de scroll
      const scrollContainer = findScrollableParent(
        element,
        scrollContainerDataAttribute
      );

      if (!scrollContainer) {
        return;
      }

      // Verifica se precisa fazer scroll
      if (onlyIfNotVisible) {
        const shouldScroll = needsScrollToElement(element, scrollContainer, {
          margin: visibilityMargin,
          minVisiblePercentage,
        });

        if (!shouldScroll) {
          lastScrolledElementRef.current = element;
          onScrollComplete?.();
          return;
        }
      }

      // Faz o scroll
      try {
        scrollElementIntoView(element, scrollContainer, {
          behavior,
          block,
          offset,
        });

        lastScrolledElementRef.current = element;

        // Callback de conclusão
        if (onScrollComplete) {
          // Aguarda o tempo da animação (se smooth)
          const scrollDuration = behavior === "smooth" ? 500 : 0;
          setTimeout(onScrollComplete, scrollDuration);
        }
      } catch (error) {
        console.error("[useScrollToElement] Erro ao fazer scroll:", error);
      }
    };

    // Aplica delay se especificado
    if (delay > 0) {
      scrollTimeoutRef.current = setTimeout(performScroll, delay);
    } else {
      performScroll();
    }

    // Cleanup
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [
    element,
    behavior,
    block,
    offset,
    delay,
    onlyIfNotVisible,
    scrollContainerDataAttribute,
    visibilityMargin,
    minVisiblePercentage,
    onScrollComplete,
  ]);
}
