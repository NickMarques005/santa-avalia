import { RefStore, RefStoreKey } from "@/shared/types/store/ref-store.types";
import { createRefStore } from "@/shared/utils/store/createRefStore";
import { useCallback, useRef, useSyncExternalStore, RefObject } from "react";

export function useRefStore() {
  // Cria store uma única vez
  const storeRef = useRef<RefStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = createRefStore();
  }

  const store = storeRef.current;

  // Subscreve para mudanças de refs
  const subscribe = useCallback(
    (listener: () => void) => store.subscribe(listener),
    [store]
  );

  const getSnapshot = useCallback(() => store.getSnapshot(), [store]);

  useSyncExternalStore(subscribe, getSnapshot);

  const getTriggerRef = useCallback(
    (key: RefStoreKey): RefObject<HTMLElement> => {
      return store.ensureRef(key);
    },
    [store]
  );

  const getRefCallback = useCallback(
    (key: RefStoreKey) => {
      return store.ensureCallback(key);
    },
    [store]
  );

  const clearRef = useCallback(
    (key: RefStoreKey) => {
      store.clearRef(key);
    },
    [store]
  );

  const clearAll = useCallback(() => {
    store.clearAll();
  }, [store]);

  return {
    getTriggerRef,
    getRefCallback,
    clearRef,
    clearAll,
    store,
  };
}