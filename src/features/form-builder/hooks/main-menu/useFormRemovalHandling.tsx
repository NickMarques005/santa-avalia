import { useCallback } from "react";
import { useDeleteMyForm } from "@/features/form/services/useDeleteMyForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";

export const useFormRemovalHandling = () => {
  const { success, error } = useRequestToast();
  const { navigateToFormBuilderRoot } = useFormBuilderNavigation();
  const deleteMutation = useDeleteMyForm();

  const executeFormRemoval = useCallback(
    async (formId: string) => {
      try {
        await deleteMutation.mutateAsync({ formId });
        success("O formulário pode ser restaurado a partir da lixeira", "Formulário movido para a lixeira");
        navigateToFormBuilderRoot();
      } catch (e) {
        error(
          e instanceof Error ? e.message : "Não foi possível mover o formulário para a lixeira."
        );
      }
    },
    [deleteMutation, success, error, navigateToFormBuilderRoot]
  );

  const cancelFormRemoval = useCallback(() => {}, []);

  return {
    executeFormRemoval,
    cancelFormRemoval,
    isRemoving: deleteMutation.isPending,
  };
};
