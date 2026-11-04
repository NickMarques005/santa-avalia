import { useEffect, useState, type DependencyList, type RefObject } from "react";

interface HorizontalScrollState {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  hasOverflow: boolean;
}

// Rastreia a posição de scroll de um container `overflow-x` — usado tanto
// pelo HorizontalScrollSlider quanto por sliders com botões customizados
// (ex.: LiveUpcomingSessionsRow) que precisam da mesma lógica de "pode rolar
// pra onde" sem duplicar o listener/ResizeObserver. Funciona igual pra touch
// (o scroll nativo já rola sozinho) e cursor (é o que alimenta os botões).
export function useHorizontalScrollState(
  containerRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
): HorizontalScrollState {
  const [state, setState] = useState<HorizontalScrollState>({
    canScrollLeft: false,
    canScrollRight: false,
    hasOverflow: false,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      setState({
        canScrollLeft: el.scrollLeft > 1,
        canScrollRight: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
        hasOverflow: el.scrollWidth > el.clientWidth + 1,
      });
    };
    update();

    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    let ro: ResizeObserver | null = null;
    try {
      ro = new ResizeObserver(() => update());
      ro.observe(el);
      Array.from(el.children).forEach((ch) => {
        try {
          ro?.observe(ch as Element);
        } catch {
          /* ignore */
        }
      });
    } catch (err) {
      console.error("Erro ao utilizar ResizeObserver: ", err);
    }

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (ro) {
        try {
          ro.disconnect();
        } catch (err) {
          console.error("Erro ao desconectar ResizeObserver", err);
        }
        ro = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export default useHorizontalScrollState;
