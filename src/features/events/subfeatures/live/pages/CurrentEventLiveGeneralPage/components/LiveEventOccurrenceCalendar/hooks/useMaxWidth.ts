import { useSyncExternalStore } from "react";

// true quando a largura da janela e <= maxPx (ex.: 700 no corte entre grade e lista de agenda)
export function useMaxWidth(maxPx: number): boolean {
  const query = `(max-width: ${maxPx}px)`;
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", notify);
      return () => mql.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
  );
}
