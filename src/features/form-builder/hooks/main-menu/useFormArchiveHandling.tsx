import { useCallback } from "react";
import { useArchiveMyForm } from "@/features/form/services/useArchiveMyForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";

export const useFormArchiveHandling = () => {
  const { success, error } = useRequestToast();
  const { navigateToFormBuilderRoot } = useFormBuilderNavigation();
  const archiveMutation = useArchiveMyForm();

  const executeFormArchival = useCallback(
    async (formId: string) => {
      try {
        await archiveMutation.mutateAsync({ formId });
        success("O formulário saiu das listagens ativas", "Formulário arquivado com sucesso");
        navigateToFormBuilderRoot();
      } catch (e) {
        error(e instanceof Error ? e.message : "Não foi possível arquivar o formulário.");
      }
    },
    [archiveMutation, success, error, navigateToFormBuilderRoot]
  );

  const cancelFormArchival = useCallback(() => {}, []);

  return {
    executeFormArchival,
    cancelFormArchival,
    isArchiving: archiveMutation.isPending,
  };
};
