// src/stores/core/types.ts
import type { StateCreator } from "zustand";
import type { PersistOptions } from "zustand/middleware";

/**
 * Slice type usado no padrão de slices.
 * Cada slice é um StateCreator que retorna parte do store global.

 */
export type StoreSlice<T> = StateCreator<T, [], []>;

/**
 * Configuração de persistência para o store
 */
export interface PersistConfig<T> {
  keyPrefix?: string;                       //Prefixo da chave no storage (padrão: "sa")
  version?: number;                         //Versão do store para migrações
  partialize?: (state: T) => Partial<T>;    //Função para selecionar quais partes do state devem ser persistidas
}

/**
 * Opções para criar um store com createStore
 */
export interface CreateStoreOptions<T = unknown> {
  name: string;                         //Nome identificador do store (usado para devtools e persist key)
  persist?: boolean;                    //Se true, habilita persistência do estado
  persistConfig?: PersistConfig<T>;     //Configuração de persistência (apenas se persist = true)
}

//Tipo helper para extrair opções de persistência do Zustand
export type ZustandPersistOptions<T> = PersistOptions<T, Partial<T>>;