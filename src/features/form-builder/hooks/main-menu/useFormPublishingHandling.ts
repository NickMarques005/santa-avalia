import { useCallback } from "react";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { usePublishMyForm } from "@/features/form/services/usePublishMyForm.api";
import { usePublishEventForm } from "@/features/form/services/usePublishEventForm.api";
import { useUnpublishMyForm } from "@/features/form/services/useUnpublishMyForm.api";
import { useUnpublishEventForm } from "@/features/form/services/useUnpublishEventForm.api";
import { validateFormForPublish } from "@/shared/lib/publish/publishValidation";
import { withEffectiveScoring } from "@/shared/lib/scoring/sync";
import type { Form } from "@/features/form/types/form.types";
import type { ValidationResult } from "@/shared/lib/scoring/validation";
import { cancelScheduledAutoSave } from "@/app/stores/form-builder/helpers/autoSaveScheduler.helpers";
import { formToastService } from "@/resources/toast/formToastService";

export const useFormPublishingHandling = () => {
  const publishPanel = useGenericToggle(false, "publish-panel");
  const publishedFormPanel = useGenericToggle(false, "published-form-panel");
  const formData = useFormBuilderStore((s) => s.formData);
  const settings = useFormBuilderStore((s) => s.settings.settings);
  const scoringConfig = useFormBuilderStore((s) => s.scoring.config);
  const setFormStatus = useFormBuilderStore((s) => s.setFormStatus);
  const captureVersionSnapshot = useFormBuilderStore((s) => s.captureVersionSnapshot);
  const saveChanges = useFormBuilderStore((s) => s.saveChanges);

  // Forms `type:"event"` publicam/despublicam via rota aninhada
  // (events/:eventId/forms/:id/...) — `type:"single"` via forms/:id/...
  // (RDN publicação, ver plano). Os dois mutation hooks ficam sempre
  // montados (regra de hooks); só um é de fato chamado por vez.
  const publishSingleMutation = usePublishMyForm();
  const publishEventMutation = usePublishEventForm();
  const unpublishSingleMutation = useUnpublishMyForm();
  const unpublishEventMutation = useUnpublishEventForm();

  const isPublishing = publishSingleMutation.isPending || publishEventMutation.isPending;
  const isUnpublishing = unpublishSingleMutation.isPending || unpublishEventMutation.isPending;

  const openPublishFormPanel = useCallback(() => {
    // Baixa a animação do toast enquanto o usuário revisa o painel.
    formToastService.preloadPublished();
    publishPanel.open();
  }, [publishPanel]);

  const closePublishFormPanel = useCallback(() => {
    publishPanel.close();
  }, [publishPanel]);

  const openPublishedFormPanel = useCallback(() => {
    publishedFormPanel.open();
  }, [publishedFormPanel]);

  const closePublishedFormPanel = useCallback(() => {
    publishedFormPanel.close();
  }, [publishedFormPanel]);

  // Retorna o resultado da validação em vez de lançar — o painel exibe os
  // erros em vez de só falhar silenciosamente. Só chama a API se válido.
  const publishCurrentForm = useCallback(
    async (formId: string): Promise<ValidationResult> => {
      if (!formData) {
        return {
          isValid: false,
          errors: ["Formulário ainda não carregado."],
          warnings: [],
        };
      }

      const effectiveForm = withEffectiveScoring(formData as Form, settings, scoringConfig);
      const validation = validateFormForPublish(effectiveForm);
      if (!validation.isValid) return validation;

      // Descarrega o autosave pendente ANTES de publicar: senão ele dispara já com o form publicado (409) e a
      // última edição (ex.: visibilidade escolhida no painel) ficaria fora da versão publicada.
      cancelScheduledAutoSave();
      await saveChanges();

      if (formData.type === "event" && formData.eventId) {
        await publishEventMutation.mutateAsync({ eventId: formData.eventId, formId });
      } else {
        await publishSingleMutation.mutateAsync({ formId });
      }

      // A UI do builder lê `formData.status` do Zustand, não do cache do
      // React Query (que a mutation já invalida acima) — sem isto o botão
      // "Publicar" nunca refletia o publish que acabou de acontecer.
      setFormStatus("published");

      publishPanel.close();
      formToastService.published({ formTitle: formData.title, isEventForm: formData.type === "event" });

      // Checkpoint forçado (versão + screenshot, reaproveitando o asset
      // atual se o visual não mudou) — depois do publish, não antes, pra
      // não capturar um estado que ainda ia ser bloqueado pela validação.
      // Best-effort: não afeta o resultado do publish em si.
      captureVersionSnapshot("publish", { force: true });

      return validation;
    },
    [formData, settings, scoringConfig, saveChanges, publishEventMutation, publishSingleMutation, setFormStatus, publishPanel, captureVersionSnapshot],
  );

  // Lança em erro (ao contrário de publishCurrentForm) — quem chama (o novo
  // painel de form publicado) decide como exibir a mensagem de erro real de
  // regra de negócio (ex.: "vinculado a projeto publicado", 409 do backend).
  const unpublishCurrentForm = useCallback(
    async (formId: string): Promise<void> => {
      if (!formData) return;

      if (formData.type === "event" && formData.eventId) {
        await unpublishEventMutation.mutateAsync({ eventId: formData.eventId, formId });
      } else {
        await unpublishSingleMutation.mutateAsync({ formId });
      }

      setFormStatus("draft");
      publishedFormPanel.close();
    },
    [formData, unpublishEventMutation, unpublishSingleMutation, setFormStatus, publishedFormPanel],
  );

  return {
    publishPanel,
    publishedFormPanel,
    openPublishFormPanel,
    closePublishFormPanel,
    openPublishedFormPanel,
    closePublishedFormPanel,
    publishCurrentForm,
    unpublishCurrentForm,
    isPublishing,
    isUnpublishing,
  };
};
