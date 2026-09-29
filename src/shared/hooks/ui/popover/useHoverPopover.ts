import { useCallback, useEffect, useRef, useState } from "react";
import useIsTouchDevice from "@/shared/hooks/ui/useIsTouchDevice";

const DEFAULT_CLOSE_DELAY = 120;

export interface UseHoverPopoverOptions {
  // Atraso (ms) antes de fechar depois que o mouse sai do trigger E do
  // conteúdo — dá tempo da transição do mouse entre os dois completar.
  closeDelay?: number;
}

/**
 * Estado de abertura para popovers "hover" (tooltip/info balloon) que
 * precisam continuar abertos quando o mouse sai do trigger em direção ao
 * próprio conteúdo do popover. Sem essa ponte, o pequeno vão entre o
 * trigger e o balão fecha o popover no meio do caminho (mouseleave do
 * trigger dispara antes do mouseenter do conteúdo), e abrir/fechar em
 * sequência rápida aparenta um "piscar".
 *
 * Combina hover do trigger OU do conteúdo (refs, não state — não precisa
 * re-render a cada entrada/saída) com um pequeno atraso no fechamento, que
 * só efetiva se nenhum dos dois ainda estiver em hover quando o timer disparar.
 *
 * Clique no trigger é aceito em qualquer dispositivo (não só touch) e
 * "pina" o popover aberto: enquanto pinado, mouseleave/blur não agendam
 * fechamento — só fecha de novo por outro clique no trigger ou clique fora
 * (useClickOutsidePopover, via `close`). Isso existe porque, quando o
 * conteúdo é alto o suficiente pra acabar sobrepondo o próprio trigger
 * (placement "top" com pouco espaço acima), o cursor cruza a fronteira
 * trigger/conteúdo repetidamente e a ponte de hover abre/fecha em loop —
 * o clique dá um jeito de abrir o popover que não depende dessa geometria
 * instável.
 */
export const useHoverPopover = ({
  closeDelay = DEFAULT_CLOSE_DELAY,
}: UseHoverPopoverOptions = {}) => {
  const isTouch = useIsTouchDevice();
  const [isOpen, setIsOpen] = useState(false);
  const hoveringTriggerRef = useRef(false);
  const hoveringContentRef = useRef(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const isPinnedRef = useRef(false);

  const clearCloseTimer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  const open = useCallback(() => {
    clearCloseTimer();
    setIsOpen(true);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    // Pinado por clique: só fecha por ação explícita (clique de novo, ou
    // fora) — ignora a ponte de hover pra não flicariar quando o conteúdo
    // sobrepõe o trigger.
    if (isPinnedRef.current) return;
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      closeTimeoutRef.current = null;
      if (!hoveringTriggerRef.current && !hoveringContentRef.current) {
        setIsOpen(false);
      }
    }, closeDelay);
  }, [clearCloseTimer, closeDelay]);

  const handleTriggerEnter = useCallback(() => {
    if (isTouch) return;
    hoveringTriggerRef.current = true;
    open();
  }, [isTouch, open]);

  const handleTriggerLeave = useCallback(() => {
    if (isTouch) return;
    hoveringTriggerRef.current = false;
    scheduleClose();
  }, [isTouch, scheduleClose]);

  const handleContentEnter = useCallback(() => {
    if (isTouch) return;
    hoveringContentRef.current = true;
    open();
  }, [isTouch, open]);

  const handleContentLeave = useCallback(() => {
    if (isTouch) return;
    hoveringContentRef.current = false;
    scheduleClose();
  }, [isTouch, scheduleClose]);

  const handleTriggerClick = useCallback(() => {
    if (isPinnedRef.current) {
      isPinnedRef.current = false;
      hoveringTriggerRef.current = false;
      hoveringContentRef.current = false;
      clearCloseTimer();
      setIsOpen(false);
      return;
    }
    isPinnedRef.current = true;
    open();
  }, [clearCloseTimer, open]);

  const close = useCallback(() => {
    isPinnedRef.current = false;
    hoveringTriggerRef.current = false;
    hoveringContentRef.current = false;
    clearCloseTimer();
    setIsOpen(false);
  }, [clearCloseTimer]);

  return {
    isOpen,
    isTouch,
    isPinned: isPinnedRef.current,
    close,
    triggerHandlers: {
      onMouseEnter: handleTriggerEnter,
      onMouseLeave: handleTriggerLeave,
      onFocus: handleTriggerEnter,
      onBlur: handleTriggerLeave,
      onClick: handleTriggerClick,
    },
    contentHandlers: {
      onMouseEnter: handleContentEnter,
      onMouseLeave: handleContentLeave,
    },
  } as const;
};
