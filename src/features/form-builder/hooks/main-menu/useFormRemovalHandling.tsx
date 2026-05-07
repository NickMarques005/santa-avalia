import { useCallback } from "react";

export const useFormRemovalHandling = () => {
  const executeFormRemoval = useCallback(async (formId: string) => {
    console.log("🗑️ [Confirmado] Removendo formulário:", formId);
    // TODO: Implementar chamada à API para mover formulário para lixeira
    // Exemplo:
    // await formService.moveToTrash(formId);
    // navigate("/forms"); // redirecionar após remoção
  }, []);

  const cancelFormRemoval = useCallback(() => {
    console.log("❌ [Cancelado] Remoção de formulário cancelada pelo usuário");
  }, []);

  return {
    executeFormRemoval,
    cancelFormRemoval,
  };
};