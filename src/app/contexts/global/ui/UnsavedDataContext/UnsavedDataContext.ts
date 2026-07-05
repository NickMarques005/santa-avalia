import { createContext } from "react";
import { UnsavedDataContextValue } from "./types";

/**
 * Contexto do sistema de rastreamento de dados não salvos.
 * Consumido via useUnsavedData() — nunca acessar diretamente.
 * Deve estar dentro de UnsavedDataProvider para funcionar.
 */
export const UnsavedDataContext = createContext<
  UnsavedDataContextValue | undefined
>(undefined);
