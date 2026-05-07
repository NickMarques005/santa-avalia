import { useLoading } from "@/shared/hooks/loading/useLoading";
import { useCallback } from "react";

export const useFormCopyCreationHandling = () => {
  const copyLoading = useLoading();

  const makeFormCopy = useCallback(
    async (formId: string, copyTitle: string) => {
      copyLoading.setLoading(true);
      try {
        console.log("📋 Criando cópia do formulário:", formId);
        console.log("📋 Novo título:", copyTitle);

        // TODO: Implementar chamada à API para criar cópia
        // Exemplo:
        // const newForm = await formService.duplicate(formId, { title: copyTitle });
        // navigate(`/forms/${newForm.id}/edit`);

        // Simulação de delay de API
        await new Promise((resolve) => setTimeout(resolve, 1000));

        console.log("✅ Cópia criada com sucesso");
      } catch (error) {
        console.error("❌ Erro ao criar cópia:", error);
        throw error;
      } finally {
        copyLoading.setLoading(false);
      }
    },
    []
  );

  const validateCopyTitle = useCallback((title: string) => {
    console.log("✅ Validando título da cópia:", title);
    return title.trim().length > 0;
  }, []);

  return {
    makeFormCopy,
    validateCopyTitle,
    isCopying: copyLoading.loading,
  };
};
