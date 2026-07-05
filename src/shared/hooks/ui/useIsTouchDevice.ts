import { useEffect, useState } from "react";

/**
 * Detecta se o dispositivo atual deve usar interação por toque
 * ao invés de hover (usado para decidir entre preview via hover
 * no desktop e drawer via tap no mobile).
 * Isso evita falsos positivos em notebooks com tela touch mas que
 * também têm mouse/trackpad (onde hover ainda faz sentido).
 */
const MOBILE_BREAKPOINT = 768;

export default function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
    const widthQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);

    const update = () => {
      setIsTouch(hoverQuery.matches || widthQuery.matches);
    };

    update();

    hoverQuery.addEventListener("change", update);
    widthQuery.addEventListener("change", update);

    return () => {
      hoverQuery.removeEventListener("change", update);
      widthQuery.removeEventListener("change", update);
    };
  }, []);

  return isTouch;
}