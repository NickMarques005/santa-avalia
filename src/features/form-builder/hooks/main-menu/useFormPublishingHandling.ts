import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useLoading } from "@/shared/hooks/loading/useLoading";

export const useFormPublishingHandling = () => {
  const publishPanel = useGenericToggle(false, "publish-panel");
  const publishLoading = useLoading(false);

  const openPublishFormPanel = useCallback(() => {
    console.log("🚀 Abrindo painel de publicação");
    publishPanel.open();
  }, [publishPanel]);

  const closePublishFormPanel = useCallback(() => {
    console.log("🚀 Fechando painel de publicação");
    publishPanel.close();
  }, [publishPanel]);

  const publishCurrentForm = useCallback(async (formId: string, options?: {
    isPublic?: boolean;
    requiresAuth?: boolean;
    expirationDate?: Date;
  }) => {
    console.log("🚀 Publicando formulário:", formId);
    console.log("🚀 Opções de publicação:", options);
    // TODO: Implementar chamada à API para publicar formulário
    // Exemplo:
    // const publishedForm = await formService.publish(formId, options);
    // Mostrar toast de sucesso com link
  }, []);

  const unpublishForm = useCallback(async (formId: string) => {
    console.log("🚫 Despublicando formulário:", formId);
    // TODO: Implementar chamada à API para despublicar formulário
    // await formService.unpublish(formId);
  }, []);

  return {
    publishPanel,
    openPublishFormPanel,
    closePublishFormPanel,
    publishCurrentForm,
    unpublishForm,
    isPublishing: publishLoading.loading,
  };
};