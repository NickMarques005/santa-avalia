import { LuCopy, LuGlobe, LuArchive, LuRotateCcw, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDuplicateEventForm } from "@/features/form/services/useDuplicateEventForm.api";
import { usePublishEventForm } from "@/features/form/services/usePublishEventForm.api";
import { useArchiveEventForm } from "@/features/form/services/useArchiveEventForm.api";
import { useRestoreEventForm } from "@/features/form/services/useRestoreEventForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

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
  const archiveMutation = useArchiveEventForm();
  const restoreMutation = useRestoreEventForm();
  const deleteMutation = useDeleteEventForm();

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
          success(`${form.title} já está aceitando respostas`, "Formulário publicado com sucesso");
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

  return {
    handleDuplicateForm,
    handlePublishForm,
    handleArchiveForm,
    handleRestoreForm,
    handleDeleteForm,
    handleDeleteManyForms,
    handleArchiveManyForms,
    confirmationProps,
    isMutating:
      duplicateMutation.isPending ||
      publishMutation.isPending ||
      archiveMutation.isPending ||
      restoreMutation.isPending ||
      deleteMutation.isPending,
  };
}

export default useEventFormActions;
