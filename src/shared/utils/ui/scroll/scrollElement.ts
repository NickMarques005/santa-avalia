import { CustomScrollOptions } from "@/shared/types/ui/scroll.types";
import { calculateScrollPosition } from "./calculateScroll";

// Faz scroll suave para uma posição específica
export function scrollToPosition(
  container: HTMLElement,
  position: number,
  behavior: ScrollBehavior = "smooth"
): void {
  container.scrollTo({
    top: position,
    behavior,
  });
}

// Faz scroll de um elemento no container
export function scrollElementIntoView(
  element: HTMLElement,
  container: HTMLElement,
  options: CustomScrollOptions = {}
): void {
  const { behavior = "smooth" } = options;

  const scrollTop = calculateScrollPosition(element, container, options);

  container.scrollTo({
    top: scrollTop,
    behavior,
  });
}
