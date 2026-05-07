// hooks/toggle/useOverlayPanel.ts
import { useCallback, useState } from "react";
import { useSimpleToggle } from "./useSimpleToggle";

export interface OverlayPanelHandlers<T = unknown> {
  isOpen: boolean;
  open: (payload?: T) => void;
  close: () => void;
  toggle: () => void;
  payload: T | undefined;
}

/**
 * Gerencia um único painel/overlay com payload opcional.
 * Útil quando só há um diálogo na tela.
 */
export function useOverlayPanelToggle<T = unknown>(
  initialOpen = false,
): OverlayPanelHandlers<T> {
  const {
    isOpen,
    open: baseOpen,
    close,
    toggle,
  } = useSimpleToggle(initialOpen);
  const [payload, setPayload] = useState<T | undefined>(undefined);

  const open = useCallback(
    (data?: T) => {
      setPayload(data);
      baseOpen();
    },
    [baseOpen],
  );

  const handleClose = useCallback(() => {
    close();
    // limpa payload após animação (não bloqueia o fechamento)
    setTimeout(() => setPayload(undefined), 300);
  }, [close]);

  return {
    isOpen,
    open,
    close: handleClose,
    toggle,
    payload,
  };
}

export type MultiOverlayPanelKey = string;

export interface MultiOverlayPanelHandlers<T = unknown> {
  isOpen: (key: MultiOverlayPanelKey) => boolean;
  open: (key: MultiOverlayPanelKey, payload?: T) => void;
  close: (key: MultiOverlayPanelKey) => void;
  closeAll: () => void;
  getPayload: (key: MultiOverlayPanelKey) => T | undefined;
}

/**
 * Gerencia múltiplos painéis por chave, cada um com payload próprio.
 * Útil quando há vários diálogos distintos num mesmo componente.
 */
export function useMultiOverlayPanelToggle<
  T = unknown,
>(): MultiOverlayPanelHandlers<T> {
  const [states, setStates] = useState<Record<string, boolean>>({});
  const [payloads, setPayloads] = useState<Record<string, T | undefined>>({});

  const isOpen = useCallback(
    (key: MultiOverlayPanelKey) => !!states[key],
    [states],
  );

  const open = useCallback((key: MultiOverlayPanelKey, data?: T) => {
    setPayloads((prev) => ({ ...prev, [key]: data }));
    setStates((prev) => ({ ...prev, [key]: true }));
  }, []);

  const close = useCallback((key: MultiOverlayPanelKey) => {
    setStates((prev) => ({ ...prev, [key]: false }));
    setTimeout(() => {
      setPayloads((prev) => ({ ...prev, [key]: undefined }));
    }, 300);
  }, []);

  const closeAll = useCallback(() => {
    setStates({});
    setTimeout(() => setPayloads({}), 300);
  }, []);

  const getPayload = useCallback(
    (key: MultiOverlayPanelKey) => payloads[key],
    [payloads],
  );

  return { isOpen, open, close, closeAll, getPayload };
}
