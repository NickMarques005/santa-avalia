// src/stores/core/persist.config.ts
import { createJSONStorage } from "zustand/middleware";
import type { StateStorage } from "zustand/middleware";
import type { PersistConfig, ZustandPersistOptions } from "./types";

/**
 * Cria um storage JSON que usa localStorage com tratamento de erros.
 * Pode ser substituído por sessionStorage ou storage customizado (AsyncStorage, IndexedDB, etc).
 */
function createLocalStorage(): StateStorage {
  return {
    getItem(name: string): string | null {
      try {
        return localStorage.getItem(name);
      } catch {
        return null;
      }
    },

    setItem(name: string, value: string): void {
      try {
        localStorage.setItem(name, value);
      } catch {
        // Ignora erros de quota excedida
      }
    },

    removeItem(name: string): void {
      try {
        localStorage.removeItem(name);
      } catch {
        // Ignora erros
      }
    },
  };
}

/**
 * Cria opções de persistência padrão para o Zustand.
 *
 * @param storeName - Nome do store (usado como parte da chave)
 * @param config - Configurações opcionais de persistência
 * @returns Opções de persistência formatadas para o middleware do Zustand
 */
export function createPersistOptions<T>(
  storeName: string,
  config: PersistConfig<T> = {}
): ZustandPersistOptions<T> {
  const { keyPrefix = "sa", version = 1, partialize } = config;

  const name = `${keyPrefix}-${storeName}`;

  return {
    name,
    version,
    storage: createJSONStorage<Partial<T>>(() => createLocalStorage()),
    ...(partialize && { partialize }),
  };
}
