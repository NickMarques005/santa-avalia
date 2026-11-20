/**
 * Registro de "obstáculos" do layout (headers, sidebars fixas, bottom nav) que widgets flutuantes arrastáveis
 * não podem cobrir. Cada obstáculo se registra pelo ref (useFloatingObstacle); quem flutua assina as mudanças
 * (montou, desmontou, mudou de tamanho — ex.: sidebar recolhendo) e lê as faixas ocupadas em cada borda.
 *
 * Overlays com backdrop (sidebar/drawer mobile) NÃO entram aqui: eles ficam por cima do widget (ver z-index).
 */

export interface FloatingInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const obstacles = new Set<HTMLElement>();
const listeners = new Set<() => void>();
let resizeObserver: ResizeObserver | null = null;
let scheduled = false;

// Várias mudanças no mesmo frame (ex.: troca de layout na navegação) viram um aviso só.
function notify() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    listeners.forEach((fn) => fn());
  });
}

function getResizeObserver() {
  if (!resizeObserver && typeof ResizeObserver !== "undefined") resizeObserver = new ResizeObserver(notify);
  return resizeObserver;
}

export function registerFloatingObstacle(el: HTMLElement): () => void {
  obstacles.add(el);
  getResizeObserver()?.observe(el);
  notify();
  return () => {
    obstacles.delete(el);
    resizeObserver?.unobserve(el);
    notify();
  };
}

export function subscribeFloatingObstacles(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Quanto cada borda da viewport está ocupada. Barra larga (≥ metade da largura) conta pra cima/baixo conforme
 * o lado em que está; barra alta (≥ metade da altura) conta pra esquerda/direita. Escondido (sem caixa) não conta.
 */
export function getFloatingObstacleInsets(): FloatingInsets {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const insets: FloatingInsets = { top: 0, right: 0, bottom: 0, left: 0 };

  obstacles.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;

    if (r.width >= vw / 2) {
      if (r.top + r.height / 2 < vh / 2) insets.top = Math.max(insets.top, r.bottom);
      else insets.bottom = Math.max(insets.bottom, vh - r.top);
    } else if (r.height >= vh / 2) {
      if (r.left + r.width / 2 < vw / 2) insets.left = Math.max(insets.left, r.right);
      else insets.right = Math.max(insets.right, vw - r.left);
    }
  });

  return {
    top: Math.max(0, insets.top),
    right: Math.max(0, insets.right),
    bottom: Math.max(0, insets.bottom),
    left: Math.max(0, insets.left),
  };
}
