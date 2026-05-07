import { CustomScrollOptions } from "@/shared/types/ui/scroll.types";

// Calcula a posição de scroll necessária para centralizar/alinhar um elemento
// dentro do container, baseado na opção `block` e um offset.
export function calculateScrollPosition(
  element: HTMLElement,
  container: HTMLElement,
  options: CustomScrollOptions = {}
): number {
  const { block = "center", offset = 0 } = options;

  const elementRect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  let scrollTop: number;

  switch (block) {
    case "start": {
      scrollTop =
        container.scrollTop + (elementRect.top - containerRect.top) + offset;
      break;
    }

    case "end": {
      scrollTop =
        container.scrollTop +
        (elementRect.bottom - containerRect.bottom) +
        offset;
      break;
    }

    case "nearest": {
      if (elementRect.top < containerRect.top) {
        scrollTop =
          container.scrollTop + (elementRect.top - containerRect.top) + offset;
      } else if (elementRect.bottom > containerRect.bottom) {
        scrollTop =
          container.scrollTop +
          (elementRect.bottom - containerRect.bottom) +
          offset;
      } else {
        scrollTop = container.scrollTop;
      }
      break;
    }

    case "center":
    default: {
      const elementCenter = elementRect.top + elementRect.height / 2;
      const containerCenter = containerRect.top + containerRect.height / 2;
      scrollTop =
        container.scrollTop + (elementCenter - containerCenter) + offset;
      break;
    }
  }

  // Garante limites
  return Math.max(
    0,
    Math.min(scrollTop, container.scrollHeight - container.clientHeight)
  );
}
