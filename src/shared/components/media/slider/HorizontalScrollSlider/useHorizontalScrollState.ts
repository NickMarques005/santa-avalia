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

    // Folga de 2px: com escala de tela (125%/150%) o `scrollLeft` é fracionário e o fim real fica ~1,5px antes de
    // `scrollWidth - clientWidth` (que vêm arredondados) — com 1px o botão da direita nunca sumia.
    const EDGE = 2;
    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      setState({
        canScrollLeft: el.scrollLeft > EDGE,
        canScrollRight: maxScroll - el.scrollLeft > EDGE,
        hasOverflow: maxScroll > EDGE,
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
