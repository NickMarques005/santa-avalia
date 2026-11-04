import { useCallback, useEffect, useRef, useState } from "react";
import type { CalendarCardTarget } from "../types";

const OPEN_DELAY = 150;
const CLOSE_DELAY = 120;

export interface ActiveHoverCard {
  target: CalendarCardTarget;
  anchor: HTMLElement;
  // true quando o card foi aberto por teclado/toque: o foco entra no card (Esc devolve ao gatilho)
  focusInto: boolean;
}

// Um unico card aberto por vez. Abre por hover com atraso (so ponteiro fino), foco ou ativacao; fecha com atraso ao
// sair do card E do gatilho (a ponte permite o mouse entrar no card), por Esc ou clique fora (BasePopover).
export function useHoverCardController() {
  const [active, setActive] = useState<ActiveHoverCard | null>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const cancelOpen = useCallback(() => {
    if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    openTimer.current = null;
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const openNow = useCallback(
    (target: CalendarCardTarget, anchor: HTMLElement, focusInto = false) => {
      cancelOpen();
      cancelClose();
      setActive((prev) =>
        prev && prev.target.kind === target.kind && prev.target.id === target.id && prev.anchor === anchor && !focusInto
          ? prev
          : { target, anchor, focusInto },
      );
    },
    [cancelClose, cancelOpen],
  );

  const scheduleOpen = useCallback(
    (target: CalendarCardTarget, anchor: HTMLElement) => {
      cancelClose();
      cancelOpen();
      openTimer.current = window.setTimeout(() => openNow(target, anchor), OPEN_DELAY);
    },
    [cancelClose, cancelOpen, openNow],
  );

  const scheduleClose = useCallback(() => {
    cancelOpen();
    cancelClose();
    closeTimer.current = window.setTimeout(() => setActive(null), CLOSE_DELAY);
  }, [cancelClose, cancelOpen]);

  const close = useCallback(() => {
    cancelOpen();
    cancelClose();
    setActive(null);
  }, [cancelClose, cancelOpen]);

  useEffect(
    () => () => {
      cancelOpen();
      cancelClose();
    },
    [cancelClose, cancelOpen],
  );

  // Esc fecha e devolve o foco ao gatilho
  useEffect(() => {
    if (!active) return;
    const anchor = active.anchor;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      anchor.focus({ preventScroll: true });
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [active, close]);

  return { active, openNow, scheduleOpen, scheduleClose, cancelClose, close };
}
