import { useEffect, RefObject } from "react";

export interface UseScrollResetOptions {
  dependencies: unknown[]; // dependencias que disparam o reset
  axis?: "horizontal" | "vertical" | "both"; // eixo(s) resetado(s) pra 0
  behavior?: ScrollBehavior; // comportamento do scroll
  enabled?: boolean; // ligado/desligado
}

// Reseta o scroll de um elemento pra 0 sempre que as dependencias mudarem —
// util pra containers com overflow (ex: timelines, listas paginadas por
// aba/dia) que não devem "herdar" a posição de scroll do conteudo anterior.
export const useScrollReset = (
  elementRef: RefObject<HTMLElement | null>,
  options: UseScrollResetOptions,
) => {
  const { dependencies, axis = "horizontal", behavior = "auto", enabled = true } = options;

  useEffect(() => {
    if (!enabled) return;
    const el = elementRef.current;
    if (!el) return;

    const scrollOptions: ScrollToOptions = { behavior };
    if (axis === "horizontal" || axis === "both") scrollOptions.left = 0;
    if (axis === "vertical" || axis === "both") scrollOptions.top = 0;

    el.scrollTo(scrollOptions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencies, enabled, axis, behavior]);
};

export default useScrollReset;
