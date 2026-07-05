import { useEffect, useState } from "react";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

// Detecta se o dispositivo tem cursor real (mouse/trackpad) capaz de hover,
// em vez de inferir por largura de tela. Um tablet em paisagem ou um
// notebook touch continuam sendo tratados corretamente, pois o que importa
// é a capacidade de apontar, não o tamanho do viewport.
export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(HOVER_QUERY).matches
      : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(HOVER_QUERY);
    const handleChange = (e: MediaQueryListEvent) => setCanHover(e.matches);

    setCanHover(mql.matches);

    if (mql.addEventListener) {
      mql.addEventListener("change", handleChange);
      return () => mql.removeEventListener("change", handleChange);
    }

    // Fallback Safari < 14
    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, []);

  return canHover;
}
