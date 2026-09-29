import type { AvailableSize } from "@/shared/hooks/ui/useFloatingPosition";

export interface UsePopoverDimensionsOptions {
  // Espaço disponível na viewport pro placement final já resolvido — vem
  // do middleware size() do floating-ui (useFloatingPosition), não de um
  // cálculo manual próprio (ver comentário em useFloatingPosition sobre por
  // que isso importa pra evitar o loop de posição/tamanho).
  availableSize: AvailableSize | null;
  maxWidth?: number | string;
}

export interface PopoverDimensions {
  maxHeight: number | undefined;
  maxWidth: number | undefined;
}

/**
 * Combina o espaço disponível (já resolvido pelo floating-ui) com o
 * maxWidth opcional pedido pelo consumidor do popover, sem refazer
 * nenhuma medição própria — puramente derivado, sem estado/efeito.
 */
export const usePopoverDimensions = ({
  availableSize,
  maxWidth: userMaxWidth,
}: UsePopoverDimensionsOptions): PopoverDimensions => {
  if (!availableSize) {
    return { maxHeight: undefined, maxWidth: undefined };
  }

  const maxHeight = Math.max(100, availableSize.height);

  if (userMaxWidth === undefined) {
    return { maxHeight, maxWidth: Math.max(200, availableSize.width) };
  }

  const userMaxWidthPx =
    typeof userMaxWidth === "number" ? userMaxWidth : parseInt(userMaxWidth, 10);
  const maxWidth = Math.max(200, Math.min(userMaxWidthPx, availableSize.width));

  return { maxHeight, maxWidth };
};
