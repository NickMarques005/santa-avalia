import { useEffect, useState } from "react";

// useScrollPast atualizado — aceita um ref opcional
export const useScrollPast = (threshold = 300, containerRef?: React.RefObject<HTMLElement | null>): boolean => {
  const [isPast, setIsPast] = useState(false);  // estado inicial

  useEffect(() => {
    const el = containerRef?.current ?? (typeof window !== "undefined" ? window : null);    // Suporte SSR e ref opcional
    if (!el) return;

    // Função para obter scrollY de forma genérica (window ou elemento)
    const getScrollY = () =>
      el instanceof Window ? el.scrollY : (el as HTMLElement).scrollTop;

    const check = () => setIsPast(getScrollY() > threshold);

    check(); // estado inicial
    el.addEventListener("scroll", check, { passive: true });
    return () => el.removeEventListener("scroll", check);
  }, [threshold, containerRef]);

  return isPast;
}