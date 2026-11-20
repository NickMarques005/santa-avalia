import { LuCopy, LuFilePlus2, LuGlobe, LuArchive, LuRotateCcw, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDuplicateEventForm } from "@/features/form/services/useDuplicateEventForm.api";
import { usePublishEventForm } from "@/features/form/services/usePublishEventForm.api";
import { formToastService } from "@/resources/toast/formToastService";
import { usePublishManyEventForms } from "@/features/form/services/usePublishManyEventForms.api";
import { useArchiveEventForm } from "@/features/form/services/useArchiveEventForm.api";
import { useRestoreEventForm } from "@/features/form/services/useRestoreEventForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import { useCreateEventFormFromTemplate } from "@/features/form/services/useCreateEventFormFromTemplate.api";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import { getFormLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

export interface UseEventFormActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações da lista de forms — mesma forma de useEventDisciplineActions.
// Restaurar sempre volta pra "draft" (regra do backend, ver RDN Tarefa 3
// Fase B seção 1): nunca oferecer/sugerir publish direto do archived.
export function useEventFormActions({ eventId }: UseEventFormActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const duplicateMutation = useDuplicateEventForm();
  const publishMutation = usePublishEventForm();
  const publishManyMutation = usePublishManyEventForms();
  const archiveMutation = useArchiveEventForm();
  const restoreMutation = useRestoreEventForm();
  const deleteMutation = useDeleteEventForm();
  const createFromTemplateMutation = useCreateEventFormFromTemplate();

  const handleDuplicateForm = (form: EditFormItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await duplicateMutation.mutateAsync({ eventId, formId: form.id });
          success(`Uma cópia de ${form.title} foi criada como rascunho`, "Formulário duplicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar o formulário."));
        }
      },
      {
        title: "Duplicar formulário?",
        description: `Uma cópia de "${form.title}" será criada como rascunho.`,
        confirmText: "Duplicar",
        cancelText: "Cancelar",
        icon: LuCopy,
      },
    );
  };

  const handlePublishForm = (form: EditFormItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await publishMutation.mutateAsync({ eventId, formId: form.id });
          formToastService.published({ formTitle: form.title, isEventForm: true });
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível publicar o formulário."));
        }
      },
      {
        title: "Publicar formulário?",
        description: "O formulário passa a aceitar respostas de quem tiver acesso.",
        confirmText: "Publicar",
        cancelText: "Cancelar",
        icon: LuGlobe,
      },
    );
  };

  const handleArchiveForm = (form: EditFormItem) => {
    if (!eventId) return;
    const lockReason = getFormLockReason(form, "archive");
    if (lockReason) return error(lockReason);

    confirmAndRun(
      async () => {
        try {
          await archiveMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} saiu das listagens ativas`, "Formulário arquivado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível arquivar o formulário."));
        }
      },
      {
        title: "Arquivar formulário?",
        description: "O formulário para de aceitar novas respostas e sai das listagens ativas.",
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        icon: LuArchive,
      },
    );
  };

  // Restaurar sempre volta pra "draft" — nunca oferecer publish direto do
  // archived (regra do backend).
  const handleRestoreForm = (form: EditFormItem) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await restoreMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} voltou a ser um rascunho`, "Formulário restaurado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível restaurar o formulário."));
        }
      },
      {
        title: "Restaurar para rascunho?",
        description: `"${form.title}" volta a ser um rascunho — não fica publicado automaticamente.`,
        confirmText: "Restaurar para rascunho",
        cancelText: "Cancelar",
        icon: LuRotateCcw,
      },
    );
  };

  const handleDeleteForm = (form: EditFormItem) => {
    if (!eventId) return;
    const lockReason = getFormLockReason(form, "delete");
    if (lockReason) return error(lockReason);

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} foi removido do evento`, "Formulário excluído com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível excluir o formulário."));
        }
      },
      {
        title: "Excluir formulário?",
        description: `Tem certeza que deseja excluir ${form.title}? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
      },
    );
  };

  // Sem endpoint de bulk-delete no backend — chama o delete singular em loop
  // via Promise.allSettled (não aborta as demais se uma falhar). Devolve os
  // ids que tiveram sucesso, pra quem chamou limpar a seleção certa (os que
  // falharam continuam selecionados/na tabela).
  const handleDeleteManyForms = (forms: EditFormItem[]) => {
    if (!eventId || forms.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const results = await Promise.allSettled(
          forms.map((f) =>
            deleteMutation.mutateAsync({ eventId, formId: f.id }).then(() => f.id),
          ),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 formulário foi removido do evento"
              : `${succeededIds.length} formulários foram removidos do evento`,
            "Formulários excluídos com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 formulário não pôde ser excluído."
              : `${failedCount} formulários não puderam ser excluídos.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Excluir formulários selecionados?",
        description: `Tem certeza que deseja excluir ${forms.length} formulário${
          forms.length === 1 ? "" : "s"
        }? Essa ação não pode ser desfeita.`,
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuTrash2,
      },
    );
  };

  // Mesmo padrão de handleDeleteManyForms — sem endpoint bulk, 1 chamada por
  // item via Promise.allSettled.
  const handleArchiveManyForms = (forms: EditFormItem[]) => {
    if (!eventId || forms.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        const results = await Promise.allSettled(
          forms.map((f) =>
            archiveMutation.mutateAsync({ eventId, formId: f.id }).then(() => f.id),
          ),
        );

        const succeededIds = results
          .filter((r): r is PromiseFulfilledResult<string> => r.status === "fulfilled")
          .map((r) => r.value);
        const failedCount = results.length - succeededIds.length;

        if (succeededIds.length > 0) {
          success(
            succeededIds.length === 1
              ? "1 formulário saiu das listagens ativas"
              : `${succeededIds.length} formulários saíram das listagens ativas`,
            "Formulários arquivados com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === 1
              ? "1 formulário não pôde ser arquivado."
              : `${failedCount} formulários não puderam ser arquivados.`,
          );
        }

        return succeededIds;
      },
      {
        title: "Arquivar formulários selecionados?",
        description: `Tem certeza que deseja arquivar ${forms.length} formulário${
          forms.length === 1 ? "" : "s"
        }? Só formulários publicados podem ser arquivados.`,
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuArchive,
      },
    );
  };

  // Publicação em lote: 1 chamada ao endpoint de bulk-publish. O chamador só manda formulários aptos
  // (usePublishSelection), mas o backend revalida cada um — os que falharem voltam em `failed` e
  // seguem selecionados na lista. Resolve com o resumo, ou undefined se o diálogo for cancelado.
  const handlePublishManyForms = (forms: EditFormItem[]) => {
    if (!eventId || forms.length === 0) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        try {
          const response = await publishManyMutation.mutateAsync({
            eventId,
            formIds: forms.map((f) => f.id),
          });
          const published = response.data?.published ?? [];
          const failed = response.data?.failed ?? [];

          if (published.length > 0) {
            success(
              published.length === 1
                ? "1 formulário já está aceitando respostas"
                : `${published.length} formulários já estão aceitando respostas`,
              "Formulários publicados com sucesso",
            );
          }
          if (failed.length > 0) {
            const titleById = new Map(forms.map((f) => [f.id, f.title]));
            const first = failed[0];
            const firstTitle = titleById.get(first.id) ?? "Formulário";
            error(
              failed.length === 1
                ? `"${firstTitle}" não pôde ser publicado: ${first.reason}`
                : `${failed.length} formulários não puderam ser publicados (ex.: "${firstTitle}": ${first.reason})`,
            );
          }

          return { publishedCount: published.length, failedCount: failed.length };
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível publicar os formulários selecionados."));
          return { publishedCount: 0, failedCount: forms.length };
        }
      },
      {
        title: "Publicar formulários selecionados?",
        description: `${forms.length} formulário${forms.length === 1 ? "" : "s"} ${
          forms.length === 1 ? "passará" : "passarão"
        } a aceitar respostas de quem tiver acesso.`,
        confirmText: "Publicar",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: LuGlobe,
      },
    );
  };

  // Resolve com o formulário criado (undefined se cancelou ou falhou) — a página navega pra ele.
  // O painel fica aberto com loading enquanto o formulário é criado.
  const handleCreateFromTemplate = (template: EditFormTemplateItem) => {
    if (!eventId) return Promise.resolve(undefined);

    return confirmAndRun(
      async () => {
        try {
          const res = await createFromTemplateMutation.mutateAsync({
            eventId,
            payload: { templateId: template.id },
          });
          if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
          success(
            `O formulário foi criado a partir do template "${template.title}"`,
            "Formulário criado com sucesso",
          );
          return res.data;
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível criar o formulário a partir do template."));
          return undefined;
        }
      },
      {
        title: "Criar formulário a partir do template?",
        description: `Um novo formulário será criado a partir do template "${template.title}" e você será levado para ele.`,
        confirmText: "Criar formulário",
        cancelText: "Cancelar",
        loadingText: "Criando formulário...",
        showLoadingText: true,
        keepOpenWhileRunning: true,
        icon: LuFilePlus2,
      },
    );
  };

  return {
    handleDuplicateForm,
    handleCreateFromTemplate,
    handlePublishForm,
    handlePublishManyForms,
    handleArchiveForm,
    handleRestoreForm,
    handleDeleteForm,
    handleDeleteManyForms,
    handleArchiveManyForms,
    confirmationProps,
    isMutating:
      duplicateMutation.isPending ||
      publishMutation.isPending ||
      publishManyMutation.isPending ||
      archiveMutation.isPending ||
      restoreMutation.isPending ||
      deleteMutation.isPending,
  };
}

export default useEventFormActions;
