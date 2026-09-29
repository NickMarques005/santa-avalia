import { LuCopy, LuGlobe, LuGlobeLock, LuArchive, LuRotateCcw, LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useDuplicateEventForm } from "@/features/form/services/useDuplicateEventForm.api";
import { usePublishEventForm } from "@/features/form/services/usePublishEventForm.api";
import { useUnpublishEventForm } from "@/features/form/services/useUnpublishEventForm.api";
import { useArchiveEventForm } from "@/features/form/services/useArchiveEventForm.api";
import { useRestoreEventForm } from "@/features/form/services/useRestoreEventForm.api";
import { useDeleteEventForm } from "@/features/form/services/useDeleteEventForm.api";
import type { EditFormDetail, EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseFormDetailActionsParams {
  eventId: string | null;
  onDeleted: () => void;
}

// Regra de transição de status do backend (RDN Tarefa 3 Fase B seção 1):
// publish exige draft→published; archive exige published→archived; restore
// exige archived→draft; unpublish (POST .../unpublish) exige published→draft
// — mesmo par publish/unpublish de Projetos (ver useProjectPublicationActions),
// só que sem a variante "de emergência".
export function useFormDetailActions({ eventId, onDeleted }: UseFormDetailActionsParams) {
  const { success, error } = useRequestToast();
  const { show: showInfo } = useInfoToast();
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

  const handleDelete = (form: EditFormDetail) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({ eventId, formId: form.id });
          success(`${form.title} foi removido do evento`, "Formulário excluído com sucesso");
          onDeleted();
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

  // Vínculo com projeto ainda não está implementado de verdade (Projetos e
  // FormAssignment são Fase C) — ação é só um stub visual por enquanto,
  // mesmo padrão do handleUnlinkProjects em useDisciplineDetailActions. A
  // UI de seleção de projetos já existe (AlterFormLinkedProjectsFloatingPanel),
  // só falta a página trocar esta implementação por abrir o painel.
  const handleAlterLinkedProjects = () => {
    showInfo("Vincular formulários a projetos estará disponível quando Projetos for implementado.");
  };

  return {
    handleDuplicate,
    handlePublish,
    handleUnpublish,
    handleArchive,
    handleRestore,
    handleDelete,
    handleAlterLinkedProjects,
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
