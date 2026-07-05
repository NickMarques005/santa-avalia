import { useContext } from "react";
import { UnsavedDataContext } from "./UnsavedDataContext";

/**
 * Hook para acessar o sistema de rastreamento de dados não salvos.
 *
 * Use este hook em features que precisam registrar e atualizar o estado
 * de "há algo não salvo?" — o provider cuida do aviso do browser automaticamente.
 */
export const useUnsavedData = () => {
  const context = useContext(UnsavedDataContext);

  if (!context) {
    throw new Error("useUnsavedDataContext deve ser usado dentro de UnsavedDataProvider");
  }

  return context;
};