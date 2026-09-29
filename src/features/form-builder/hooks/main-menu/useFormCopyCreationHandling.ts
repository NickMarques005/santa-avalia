import { useCallback } from "react";
import { useDuplicateMyForm } from "@/features/form/services/useDuplicateMyForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";

export const useFormCopyCreationHandling = () => {
  const { success, error } = useRequestToast();
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();
  const duplicateMutation = useDuplicateMyForm();

  const makeFormCopy = useCallback(
    async (formId: string, copyTitle: string) => {
      try {
        const duplicated = await duplicateMutation.mutateAsync({
          formId,
          title: copyTitle,
        });
        success(`${copyTitle} foi adicionado à sua biblioteca`, "Cópia criada com sucesso");
        navigateToBuildFormRoot(duplicated.id);
      } catch (e) {
        error(
          e instanceof Error ? e.message : "Não foi possível criar a cópia do formulário."
        );
        throw e;
      }
    },
    [duplicateMutation, success, error, navigateToBuildFormRoot]
  );

  const validateCopyTitle = useCallback((title: string) => {
    return title.trim().length > 0;
  }, []);

  return {
    makeFormCopy,
    validateCopyTitle,
    isCopying: duplicateMutation.isPending,
  };
};
