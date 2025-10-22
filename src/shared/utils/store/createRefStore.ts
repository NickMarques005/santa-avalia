import { RefStore, RefStoreKey } from "@/shared/types/store/ref-store.types";
import { RefObject } from "react";

export function createRefStore(): RefStore {
  const store = {
    refs: {} as Record<RefStoreKey, RefObject<HTMLElement>>,
    callbacks: {} as Record<RefStoreKey, (el: HTMLElement | null) => void>,
    listeners: new Set<() => void>(),
    lastSnapshot: {} as Record<RefStoreKey, RefObject<HTMLElement>>,

    subscribe(listener: () => void) {
      this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    },

    notify() {
      this.listeners.forEach((fn) => fn());
    },

    refreshSnapshot() {
      // Cria novo objeto para garantir que referência mude
      this.lastSnapshot = { ...this.refs };
    },
  };

  function ensureRef(key: RefStoreKey): RefObject<HTMLElement> {
    if (!store.refs[key]) {
      store.refs[key] = { current: null } as unknown as RefObject<HTMLElement>;
      store.refreshSnapshot();
    }
    return store.refs[key];
  }

  function ensureCallback(key: RefStoreKey): (el: HTMLElement | null) => void {
    if (!store.callbacks[key]) {
      store.callbacks[key] = (element: HTMLElement | null) => {
        const refObject = ensureRef(key);
        const oldValue = refObject.current;
        const changed = oldValue !== element;

        // Atualiza o ref
        (refObject as { current: HTMLElement | null }).current = element;

        // Notifica apenas se houve mudança real
        if (changed) {
          store.refreshSnapshot();
          store.notify();
        }
      };
    }
    return store.callbacks[key];
  }

  function clearRef(key: RefStoreKey) {
    if (store.refs[key]) {
      (store.refs[key] as { current: HTMLElement | null }).current = null;
      store.refreshSnapshot();
      store.notify();
    }
  }

  function clearAll() {
    Object.keys(store.refs).forEach((key) => {
      (store.refs[key] as { current: HTMLElement | null }).current = null;
    });
    store.refreshSnapshot();
    store.notify();
  }

  return {
    ensureRef,
    ensureCallback,
    subscribe: store.subscribe.bind(store),
    getSnapshot: () => store.lastSnapshot,
    getAllRefs: () => store.refs,
    clearRef,
    clearAll,
  };
}