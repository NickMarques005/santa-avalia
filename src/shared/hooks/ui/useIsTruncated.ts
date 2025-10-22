import { useEffect, useRef, useState } from "react";

export function useIsTruncated<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const truncated = el.scrollWidth > el.clientWidth + 1;
      setIsTruncated(truncated);
    };

    let raf = 0;
    raf = window.requestAnimationFrame(() => {
      check();
    });

    // ResizeObserver quando disponível
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => check());
      ro.observe(el);
      // também observar o elemento raiz (pai) pode ajudar quando seu contêiner muda
      if (el.parentElement) ro.observe(el.parentElement);
    }

    // fallback para resize da janela
    const onResize = () => check();
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      if (ro) {
        try {
          ro.disconnect();
        } catch {
            console.error("Erro ao desconectar com ReziseObserver");
        }
        ro = null;
      }
    };
  }, [ref.current]);

  return { ref, isTruncated };
}