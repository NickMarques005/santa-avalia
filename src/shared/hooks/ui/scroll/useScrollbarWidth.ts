import { useEffect } from "react";

type Opts = {
  containerRef?: React.RefObject<HTMLElement | null>;
  cssVarName?: string;
  throttleMs?: number;
  setOnRoot?: boolean; // default true
};

const DEFAULTS = {
  cssVarName: "--default-scrollbar-width",
  throttleMs: 80,
  setOnRoot: true,
};

function measureViewportScrollbar(): number {
  if (typeof window === "undefined" || typeof document === "undefined") return 0;
  // tentativa rápida
  const quick = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
  if (quick > 0) return Math.round(quick);

  // fallback robusto: cria elemento com scrollbar e mede
  const div = document.createElement("div");
  div.style.width = "100px";
  div.style.height = "100px";
  div.style.overflow = "scroll";
  div.style.position = "absolute";
  div.style.top = "-9999px";
  document.body.appendChild(div);
  const sw = Math.max(0, div.offsetWidth - div.clientWidth);
  document.body.removeChild(div);
  return Math.round(sw);
}

function measureElementScrollbar(el: HTMLElement | null): number {
  if (!el) return 0;
  // offsetWidth - clientWidth dá a largura real da barra vertical (inteiro)
  return Math.max(0, Math.round(el.offsetWidth - el.clientWidth));
}

export const useScrollbarWidth = (opts?: Opts) => {
  const { containerRef, cssVarName, throttleMs, setOnRoot } = { ...DEFAULTS, ...opts };

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    let raf = 0;
    let last = 0;

    const writeVar = (valPx: number) => {
      const v = `${Math.max(0, Math.round(valPx))}px`;
      if (setOnRoot) {
        document.documentElement.style.setProperty(cssVarName!, v);
      } else if (containerRef?.current) {
        containerRef.current.style.setProperty(cssVarName!, v);
      }
    };

    const compute = () => {
      const now = performance.now();
      if (now - last < (throttleMs ?? 80)) return;
      last = now;

      const el = containerRef?.current ?? null;
      const w = el ? measureElementScrollbar(el) : measureViewportScrollbar();
      writeVar(w);
    };

    const onChange = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        compute();
        raf = 0;
      });
    };

    // initial
    compute();

    window.addEventListener("resize", onChange, { passive: true });
    window.addEventListener("orientationchange", onChange, { passive: true });

    // se for container: observe resize do elemento
    let ro: ResizeObserver | null = null;
    if (containerRef?.current && typeof ResizeObserver !== "undefined") {
      try {
        ro = new ResizeObserver(onChange);
        ro.observe(containerRef.current);
      } catch {
        ro = null;
      }
    }

    return () => {
      window.removeEventListener("resize", onChange);
      window.removeEventListener("orientationchange", onChange);
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [containerRef?.current, cssVarName, throttleMs, setOnRoot]);
};

export default useScrollbarWidth;