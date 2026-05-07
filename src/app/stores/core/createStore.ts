import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { StateCreator } from "zustand";
import type { CreateStoreOptions } from "./types";
import { createPersistOptions } from "./persist.config";

/**
 * Helper genérico para criar stores Zustand com devtools e persistência opcional.
 *
 * @param initializer - StateCreator que define o estado e ações do store
 * @param options - Opções de configuração do store
 * @returns Hook useStore do Zustand
 *
 */
export function createStore<T extends object>(
  initializer: StateCreator<T, [], []>,
  options: CreateStoreOptions<T> = { name: "zustand-store" }
) {
  const { name, persist: usePersist, persistConfig } = options;

  // Store sem persistência - apenas devtools
  if (!usePersist) {
    return create<T>()(devtools(initializer, { name }));
  }

  // Store com persistência e devtools
  const persistOptions = createPersistOptions<T>(name, persistConfig);

  return create<T>()(devtools(persist(initializer, persistOptions), { name }));
}
