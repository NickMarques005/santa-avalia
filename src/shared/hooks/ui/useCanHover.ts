import { useEffect, useState } from "react";

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

export function useCanHover(): boolean {
  const [canHover, setCanHover] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(HOVER_QUERY).matches : false,
  );

  useEffect(() => {
    const mql = window.matchMedia(HOVER_QUERY);
    const handleChange = (e: MediaQueryListEvent) => setCanHover(e.matches);

    setCanHover(mql.matches);

    if (mql.addEventListener) {
      mql.addEventListener("change", handleChange);
      return () => mql.removeEventListener("change", handleChange);
    }

    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, []);

  return canHover;
}