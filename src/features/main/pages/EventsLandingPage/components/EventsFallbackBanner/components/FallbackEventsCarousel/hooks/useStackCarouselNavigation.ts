import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

// Intervalo mínimo entre passos da roda do mouse — um "tick" de trackpad dispara dezenas de eventos.
const WHEEL_COOLDOWN_MS = 320;
// Distância (px) para o toque virar gesto da lista e para contar como passo.
const TOUCH_CLAIM_PX = 10;
const TOUCH_STEP_PX = 40;

/**
 * Navegação da pilha vertical: setas, indicadores, teclado, roda e toque.
 * Nos limites (primeiro/último) a roda, o toque e as setas do teclado passam direto para a página,
 * então a lista nunca prende o scroll.
 */
export function useStackCarouselNavigation(count: number) {
  const [rawIndex, setIndex] = useState(0);
  const index = Math.min(rawIndex, Math.max(count - 1, 0));
  const viewportRef = useRef<HTMLDivElement>(null);
  // Em ref: os listeners são recriados a cada passo, o intervalo da roda não pode zerar junto.
  const lastWheelRef = useRef(0);

  const goTo = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(next, count - 1))),
    [count],
  );

  // A pilha só anda se houver para onde ir naquela direção.
  const canStep = useCallback(
    (dir: 1 | -1) => (dir > 0 ? index < count - 1 : index > 0),
    [count, index],
  );

  const step = useCallback(
    (dir: 1 | -1) => {
      if (canStep(dir)) goTo(index + dir);
    },
    [canStep, goTo, index],
  );

  // Listeners nativos (não passivos): o React registra wheel/touchmove como passivos e não deixa preventDefault.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || count < 2) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4 || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (!canStep(dir)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;
      lastWheelRef.current = now;
      step(dir);
    };

    let startX = 0;
    let startY = 0;
    let claimed: 1 | -1 | null = null;
    let released = false;

    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      claimed = null;
      released = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (released) return;
      const dy = startY - e.touches[0].clientY;
      const dx = startX - e.touches[0].clientX;
      if (!claimed) {
        if (Math.abs(dy) < TOUCH_CLAIM_PX) return;
        const dir = dy > 0 ? 1 : -1;
        // Gesto horizontal ou sem para onde ir: a página rola normalmente.
        if (Math.abs(dx) > Math.abs(dy) || !canStep(dir)) {
          released = true;
          return;
        }
        claimed = dir;
      }
      e.preventDefault();
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!claimed) return;
      const dy = startY - e.changedTouches[0].clientY;
      if (Math.abs(dy) >= TOUCH_STEP_PX) step(claimed);
      claimed = null;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [count, canStep, step]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowUp: index - 1,
      ArrowDown: index + 1,
      Home: 0,
      End: count - 1,
    };
    if (!(e.key in targets)) return;
    const target = Math.max(0, Math.min(targets[e.key], count - 1));
    if (target === index) return;
    e.preventDefault();
    goTo(target);
  };

  return {
    index,
    goTo,
    goPrev: () => step(-1),
    goNext: () => step(1),
    canPrev: index > 0,
    canNext: index < count - 1,
    viewportRef,
    onKeyDown,
  };
}
