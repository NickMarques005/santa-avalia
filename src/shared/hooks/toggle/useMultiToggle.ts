import { useCallback, useState, RefObject } from "react";
import { useRefStore } from "../ui/store/useRefStore";


type Key = string;

export interface MultiToggleReturn {
  isOpen: (key: Key) => boolean;
  toggle: (key: Key) => void;
  open: (key: Key) => void;
  close: (key: Key) => void;
  closeAll: () => void;
  getTriggerRef: (key: Key) => RefObject<HTMLElement>;
  getRefCallback: (key: Key) => (element: HTMLElement | null) => void;
}

export function useMultiToggle(): MultiToggleReturn {
  const [state, setState] = useState<Record<Key, boolean>>({});
  const refStore = useRefStore();

  // Estados de toggle
  const isOpen = useCallback((key: Key) => !!state[key], [state]);

  const toggle = useCallback((key: Key) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const open = useCallback((key: Key) => {
    setState((prev) => ({ ...prev, [key]: true }));
  }, []);

  const close = useCallback((key: Key) => {
    setState((prev) => ({ ...prev, [key]: false }));
  }, []);

  const closeAll = useCallback(() => {
    setState({});
  }, []);

  // Refs via RefStore
  const getTriggerRef = useCallback(
    (key: Key) => refStore.getTriggerRef(key),
    [refStore]
  );

  const getRefCallback = useCallback(
    (key: Key) => refStore.getRefCallback(key),
    [refStore]
  );

  return {
    isOpen,
    toggle,
    open,
    close,
    closeAll,
    getTriggerRef,
    getRefCallback,
  };
}

export default useMultiToggle;