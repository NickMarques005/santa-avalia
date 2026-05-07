import { ViewportCheckOptions } from "@/shared/types/ui/scroll.types";
import { getElementSizeVisibilityPercentage } from "../size/getElementSizeVisibility";
import { AdvancedElementVisibilityOptions } from "@/shared/types/ui/element-visiblity.types";

/**
 * Verifica se um elemento precisa de scroll baseado nos critérios de visilidade do elemento
 * @returns true se o elemento precisa de scroll, false caso contrário
 */
export function needsScrollToElement(
  element: HTMLElement,
  container: HTMLElement,
  options: AdvancedElementVisibilityOptions = {}
): boolean {
  const { margin = 0, minVisiblePercentage = 60 } = options;

  const elementRect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  // Verifica se está completamente fora da viewport (acima ou abaixo)
  const isCompletelyAbove = elementRect.bottom <= containerRect.top + margin;
  const isCompletelyBelow = elementRect.top >= containerRect.bottom - margin;

  if (isCompletelyAbove || isCompletelyBelow) {
    return true;
  }

  // Verifica o percentual de visibilidade
  const visibilityPercentage = getElementSizeVisibilityPercentage(
    element,
    container
  );

  return visibilityPercentage < minVisiblePercentage;
}

// Obtém informações detalhadas sobre a posição do elemento no viewport
export function getElementViewportInfo(
  element: HTMLElement,
  container: HTMLElement
) {
  const elementRect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  const visibilityPercentage = getElementSizeVisibilityPercentage(
    element,
    container
  );

  const isCompletelyVisible =
    elementRect.top >= containerRect.top &&
    elementRect.bottom <= containerRect.bottom;

  const isPartiallyVisible =
    elementRect.bottom > containerRect.top &&
    elementRect.top < containerRect.bottom;

  const isCompletelyAbove = elementRect.bottom <= containerRect.top;
  const isCompletelyBelow = elementRect.top >= containerRect.bottom;

  return {
    visibilityPercentage,
    isCompletelyVisible,
    isPartiallyVisible,
    isCompletelyAbove,
    isCompletelyBelow,
    elementRect,
    containerRect,
  };
}

/**
 * Encontra o container scrollável mais próximo de um elemento
 * @param element - Elemento a partir do qual buscar
 * @param dataAttribute - Data attribute opcional para identificar o container (ex: "scroll-container")
 * @returns Container scrollável ou null
 */
export function findScrollableParent(
  element: HTMLElement,
  dataAttribute?: string
): HTMLElement | null {
  let parent = element.parentElement;

  while (parent) {
    // Se foi especificado um data attribute, verifica primeiro
    if (dataAttribute) {
      const attr = dataAttribute.startsWith("data-")
        ? dataAttribute
        : `data-${dataAttribute}`;
      if (parent.hasAttribute(attr)) {
        return parent;
      }
    }

    // Verifica se o elemento é scrollável
    const { overflow, overflowY } = window.getComputedStyle(parent);
    const isScrollable = /(auto|scroll)/.test(overflow + overflowY);

    if (isScrollable && parent.scrollHeight > parent.clientHeight) {
      return parent;
    }

    parent = parent.parentElement;
  }

  return null;
}

// Verifica se um elemento está visível no viewport do container
export function isElementInViewport(
  element: HTMLElement,
  container: HTMLElement,
  options: ViewportCheckOptions = {}
): boolean {
  const { margin = 0 } = options;

  const elementRect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  return (
    elementRect.top >= containerRect.top + margin &&
    elementRect.bottom <= containerRect.bottom - margin &&
    elementRect.left >= containerRect.left &&
    elementRect.right <= containerRect.right
  );
}

// Obtém informações de scroll do container
export function getScrollInfo(container: HTMLElement) {
  return {
    scrollTop: container.scrollTop,
    scrollHeight: container.scrollHeight,
    clientHeight: container.clientHeight,
    scrollableHeight: container.scrollHeight - container.clientHeight,
    isAtTop: container.scrollTop === 0,
    isAtBottom:
      Math.abs(
        container.scrollHeight - container.clientHeight - container.scrollTop
      ) < 1,
  };
}
