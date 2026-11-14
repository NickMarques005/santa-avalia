import { useMemo, type RefObject } from "react";

/**
 * Âncora de popover com reserva: usa `primary` quando está na tela e cai para
 * `fallback` quando não está (ex.: header mobile esconde o ícone e o popover
 * passa a sair do avatar). Lido na hora do uso, então acompanha o breakpoint.
 */
export const useFallbackAnchorRef = (
  primary?: RefObject<HTMLElement | null>,
  fallback?: RefObject<HTMLElement | null>,
): RefObject<HTMLElement | null> =>
  useMemo(
    () => ({
      get current() {
        return primary?.current ?? fallback?.current ?? null;
      },
    }),
    [primary, fallback],
  );
