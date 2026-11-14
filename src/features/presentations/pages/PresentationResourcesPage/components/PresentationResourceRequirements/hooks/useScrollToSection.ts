import { useCallback } from "react";

// Rola até a seção pelo id (funciona dentro de qualquer container com scroll, não só a janela).
export const useScrollToSection = () =>
  useCallback((sectionId: string) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, []);
