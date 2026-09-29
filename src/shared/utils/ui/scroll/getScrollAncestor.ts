// Usado pelo modo "window" de VirtualizedList/VirtualizedGrid: em vez de
// assumir que quem rola é sempre o document (document.scrollingElement),
// sobe a árvore de ancestrais procurando o elemento com overflow-y
// auto/scroll que realmente rola — necessário porque o shell do app
// (DesktopLayout.desktopContent, AppLayout.appContent) usa height:100vh
// com um container interno de overflow-y:auto, então o document nunca
// dispara scroll e o virtualizer nunca recalcula o range visível.
export function findScrollAncestor(el: Element | null): HTMLElement | null {
  let node = el?.parentElement ?? null;
  while (node && node !== document.body && node !== document.documentElement) {
    const overflowY = window.getComputedStyle(node).overflowY;
    if (overflowY === "auto" || overflowY === "scroll") return node;
    node = node.parentElement;
  }
  return null;
}

// scrollMargin esperado pelo useVirtualizer: distância entre o topo do
// scroll container (real ou document) e o topo do próprio elemento
// virtualizado, já somando o quanto esse scroll container está rolado.
export function getVirtualizerScrollMargin(
  container: HTMLElement,
  scrollAncestor: HTMLElement | null,
): number {
  if (!scrollAncestor) return container.offsetTop;

  const containerRect = container.getBoundingClientRect();
  const ancestorRect = scrollAncestor.getBoundingClientRect();
  return containerRect.top - ancestorRect.top + scrollAncestor.scrollTop;
}
