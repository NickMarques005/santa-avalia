import { LuCopy, LuGlobe, LuGlobeLock, LuArchive, LuArchiveRestore, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDuplicateEventForm } from "@/features/form/services/useDuplicateEventForm.api";
import { usePublishEventForm } from "@/features/form/services/usePublishEventForm.api";
import { formToastService } from "@/resources/toast/formToastService";
import { useUnpublishEventForm } from "@/features/form/services/useUnpublishEventForm.api";
import { useArchiveEventForm } from "@/features/form/services/useArchiveEventForm.api";
import { useRestoreEventForm } from "@/features/form/services/useRestoreEventForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import type { EditFormDetail, EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseFormDetailActionsParams {
  eventId: string | null;
  onDeleted: () => void;
}

// Regra de transição de status do backend (RDN Tarefa 3 Fase B seção 1):
// publish exige draft→published; archive exige draft/published→archived; restore
// exige archived→draft; unpublish (POST .../unpublish) exige published→draft
// — mesmo par publish/unpublish de Projetos (ver useProjectPublicationActions),
// só que sem a variante "de emergência".
export function useFormDetailActions({ eventId, onDeleted }: UseFormDetailActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const duplicateMutation = useDuplicateEventForm();
  const publishMutation = usePublishEventForm();
  const unpublishMutation = useUnpublishEventForm();
  const archiveMutation = useArchiveEventForm();
  const restoreMutation = useRestoreEventForm();
  const deleteMutation = useDeleteEventForm();

  const handleDuplicate = (
    form: EditFormDetail,
  ): Promise<EditFormItem | undefined> | undefined => {
    if (!eventId) return undefined;

    return confirmAndRun(
      async () => {
        try {
          const created = await duplicateMutation.mutateAsync({ eventId, formId: form.id });
          success(`Uma cópia de ${form.title} foi criada como rascunho`, "Formulário duplicado com sucesso");
          return created;
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível duplicar o formulário."));
          return undefined;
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

  const handlePublish = (form: EditFormDetail) => {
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

  const handleUnpublish = (form: EditFormDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await unpublishMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} voltou a ser um rascunho`, "Formulário despublicado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível despublicar o formulário."));
        }
      },
      {
        title: "Despublicar formulário?",
        description: "O formulário volta a ser um rascunho e para de aceitar novas respostas.",
        confirmText: "Despublicar",
        cancelText: "Cancelar",
        icon: LuGlobeLock,
      },
    );
  };

  const handleArchive = (form: EditFormDetail) => {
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
        description:
          "O formulário para de aceitar novas respostas e sai das listagens ativas.",
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        icon: LuArchive,
      },
    );
  };

  // Sempre volta pra "draft" — nunca oferecer/sugerir publish direto do
  // archived (regra do backend).
  const handleRestore = (form: EditFormDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await restoreMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} voltou a ser um rascunho`, "Formulário desarquivado com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível desarquivar o formulário."));
        }
      },
      {
        title: "Desarquivar formulário?",
        description: `"${form.title}" volta como rascunho, com as respostas preservadas. Para aceitar respostas de novo, publique-o depois.`,
        confirmText: "Desarquivar",
        cancelText: "Cancelar",
        icon: LuArchiveRestore,
      },
    );
  };

  const handleDelete = (form: EditFormDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} fica 30 dias na lixeira antes de ser excluído de vez`, "Formulário movido para a lixeira");
          onDeleted();
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível mover o formulário para a lixeira."));
        }
      },
      {
        title: "Mover para a lixeira?",
        description: `${form.title} sai do evento e os vínculos com projetos são desfeitos. Ele fica 30 dias na lixeira e pode ser restaurado como rascunho.`,
        confirmText: "Mover para lixeira",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
      },
    );
  };

  return {
    handleDuplicate,
    handlePublish,
    handleUnpublish,
    handleArchive,
    handleRestore,
    handleDelete,
    confirmationProps,
    isMutating:
      duplicateMutation.isPending ||
      publishMutation.isPending ||
      unpublishMutation.isPending ||
      archiveMutation.isPending ||
      restoreMutation.isPending ||
      deleteMutation.isPending,
  };
}

export default useFormDetailActions;
