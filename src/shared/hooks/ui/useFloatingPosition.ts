import { useLayoutEffect, useState } from "react";
import {
  useFloating,
  offset,
  flip,
  shift,
  size,
  autoUpdate,
  Placement,
  limitShift,
} from "@floating-ui/react";

export interface UseFloatingPositionOptions {
  triggerRef?: React.RefObject<HTMLElement | null>;
  placement?: Placement;
  autoPosition?: boolean;
  offsetDistance?: number;
  // Padding contra a borda da viewport, usado tanto por shift() quanto por
  // size() — precisa ser o mesmo valor pros dois, senão size() libera mais
  // espaço do que shift() realmente deixa o floating ocupar.
  boundaryPadding?: number;
}

export interface AvailableSize {
  width: number;
  height: number;
}

export const useFloatingPosition = ({
  triggerRef,
  placement = "bottom-end",
  autoPosition = true,
  offsetDistance = 12,
  boundaryPadding = 12,
}: UseFloatingPositionOptions) => {
  // Espaço disponível (viewport) na posição/placement final já resolvida
  // pelo flip — vem do middleware size() do floating-ui, não de um cálculo
  // manual próprio. Diferença crucial: o availableHeight do size() é
  // derivado do quanto o floating estoura o limite (overflow), então
  // converge pro espaço real disponível independente do tamanho atual
  // renderizado do floating — aplicar esse valor como maxHeight não muda o
  // resultado do próximo cálculo, então não há loop. Um maxHeight calculado
  // a partir de `y` (que por sua vez depende da altura natural do
  // conteúdo) cria exatamente esse loop: aplicar o maxHeight muda a altura
  // renderizada, o que muda `y` de novo, o que muda o maxHeight de novo —
  // daí o "tilt"/flicker quando o conteúdo é alto o bastante pra sobrepor
  // o trigger.
  const [availableSize, setAvailableSize] = useState<AvailableSize | null>(null);

  const floating = useFloating({
    placement,
    strategy: "fixed",
    middleware: [
      offset(offsetDistance),
      // Sem flip, um popover com placement="top" perto do topo de um
      // container com pouco espaço (ex: floating panel) não tinha pra onde
      // ir — ficava espremido/mal posicionado, o que contribuía pro popover
      // acabar sobrepondo o próprio trigger em espaços apertados.
      flip(),
      shift({
        padding: boundaryPadding,
        limiter: limitShift(),
      }),
      // Precisa vir por último (depois de flip/shift) — só assim mede o
      // espaço disponível pro placement final já resolvido.
      size({
        padding: boundaryPadding,
        apply({ availableWidth, availableHeight }) {
          const width = Math.floor(availableWidth);
          const height = Math.floor(availableHeight);
          // Só atualiza o state se o valor realmente mudou — apply() roda
          // a cada recálculo de posição (scroll, resize, etc.), e manter a
          // mesma referência quando width/height não mudam evita
          // re-renders à toa.
          setAvailableSize((prev) =>
            prev && prev.width === width && prev.height === height
              ? prev
              : { width, height },
          );
        },
      }),
    ],
    whileElementsMounted: autoPosition ? autoUpdate : undefined,
  });

  const { refs, update } = floating;

  useLayoutEffect(() => {
    const el = triggerRef?.current ?? null;
    refs.setReference(el);

    if (el && update) {
      requestAnimationFrame(() => {
        try {
          update();
        } catch (err) {
          console.error("[useFloatingPosition] Update error:", err);
        }
      });
    }
  }, [triggerRef?.current, refs, update]);

  return {
    ...floating,
    availableSize,
    setFloatingRef: refs.setFloating,
    floatingRef: refs.floating,
    referenceRef: refs.reference,
  };
}