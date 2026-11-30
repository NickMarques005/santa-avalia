// useFormBuilderOverviewActions.ts — handlers imperativos (navegação,
// criação, remoção) da FormBuilderOverviewPage. Estado/queries ficam em
// useFormBuilderOverviewBehavior.ts (RDN-3G)
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import { useCreateFormPanel } from "@/app/contexts/global/app/form/CreateFormPanelContext";
import { useCreateStandaloneFormFromTemplate } from "@/features/form/services/useCreateStandaloneFormFromTemplate.api";
import { useDeleteMyForm } from "@/features/form/services/useDeleteMyForm.api";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { FormBuilderDraftItem } from "@/features/form-builder/pages/FormBuilderOverviewPage/types/form-builder-overview.types";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface UseFormBuilderOverviewActionsOptions {
  onDraftRemoved?: () => void;
}

export function useFormBuilderOverviewActions({
  onDraftRemoved,
}: UseFormBuilderOverviewActionsOptions = {}) {
  const navigate = useNavigate();
  const { success, error } = useRequestToast();
  const createFormPanel = useCreateFormPanel();
  const createFromTemplateMutation = useCreateStandaloneFormFromTemplate();
  const deleteMutation = useDeleteMyForm();

  const goToEditor = useCallback(
    (id: string) => {
      navigate(CompleteBuildFormPaths.ROOT.replace(":id", id));
    },
    [navigate],
  );

  const handleCreateFromScratch = useCallback(() => {
    createFormPanel.open();
  }, [createFormPanel]);

  const handleContinueDraft = useCallback(
    (draft: FormBuilderDraftItem) => goToEditor(draft.id),
    [goToEditor],
  );

  const handleUseTemplate = useCallback(
    async (template: EditFormTemplateItem) => {
      try {
        const res = await createFromTemplateMutation.mutateAsync({
          templateId: template.id,
          payload: {},
        });
        if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
        goToEditor(res.data.id);
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível criar o formulário a partir do template."));
      }
    },
    [createFromTemplateMutation, goToEditor, error],
  );

  const removeDraft = useCallback(
    async (id: string) => {
      try {
        await deleteMutation.mutateAsync({ formId: id });
        success("O rascunho foi removido da sua biblioteca", "Rascunho excluído com sucesso");
        onDraftRemoved?.();
      } catch (e) {
        error(extractErrorMessage(e, "Não foi possível excluir o rascunho."));
      }
    },
    [deleteMutation, success, error, onDraftRemoved],
  );

  return {
    goToEditor,
    handleCreateFromScratch,
    handleContinueDraft,
    handleUseTemplate,
    removeDraft,
  };
}

export default useFormBuilderOverviewActions;
