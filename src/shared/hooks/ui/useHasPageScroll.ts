import { RefObject, useEffect, useState } from "react";

// Sobe a árvore do DOM a partir de `node` até achar o ancestral que
// realmente rola na vertical. Necessário porque o app fixa `html, body`
// com overflow: hidden (ver global.scss) — quem rola de verdade é um
// container interno do layout (ex: .desktopContent), nunca o document.
function findScrollableAncestor(node: HTMLElement | null): HTMLElement {
  let el = node?.parentElement ?? null;

  while (el && el !== document.body) {
    const { overflowY } = getComputedStyle(el);
    if (overflowY === "auto" || overflowY === "scroll") return el;
    el = el.parentElement;
  }

  return document.documentElement;
}

// Detecta se o container rolável relevante tem conteúdo rolável na
// vertical no momento — usado por componentes flutuantes (ex:
// FloatingVerticalActionToolbar) que só fazem sentido ocupar espaço na tela
// quando há mais conteúdo do que cabe no viewport. `anchorRef` deve apontar
// pra um elemento dentro do fluxo normal da página (mesmo que o próprio
// componente flutuante use position: fixed, ele continua no DOM dentro da
// hierarquia da página) — sem ele, cai no comportamento antigo de medir
// document.documentElement. Reobserva no resize da janela e em mudanças de
// tamanho do container (ex: dado assíncrono populando a página depois do
// mount).
export function useHasPageScroll(anchorRef?: RefObject<HTMLElement | null>): boolean {
  const [hasScroll, setHasScroll] = useState(false);

  useEffect(() => {
    const target = findScrollableAncestor(anchorRef?.current ?? null);

    // +1px de folga: evita flicker por arredondamento sub-pixel em zooms
    // não inteiros (scrollHeight/clientHeight podem diferir por <1px mesmo
    // sem conteúdo rolável de verdade).
    const measure = () =>
      setHasScroll(target.scrollHeight > target.clientHeight + 1);

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(target);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [anchorRef]);

  return hasScroll;
}

export default useHasPageScroll;
