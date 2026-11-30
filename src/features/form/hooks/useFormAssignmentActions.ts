import { LuLock, LuLockOpen, LuUnlink } from "react-icons/lu";
import {
  useUpdateAccessModeBulk,
  type FormAssignmentAccessMode,
} from "@/features/form/services/form-assignment/useUpdateAccessModeBulk.api";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useDeleteFormAssignment } from "@/features/form/services/form-assignment/useDeleteFormAssignment.api";
import { useDeleteFormAssignmentsBulk } from "@/features/form/services/form-assignment/useDeleteFormAssignmentsBulk.api";
import { useEditFormAssignment } from "@/features/events/subfeatures/edit/contexts/EditFormAssignmentContext";
import type { FormAssignment } from "@/shared/types/form/form-assignment.types";

export interface UseFormAssignmentActionsParams {
  eventId: string | null;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Projeto publicado não permite criar/remover vínculos (inclusive em lote); editar horário, avaliadores e modo de
// acesso continua liberado (o painel de edição trava só o peso relativo). O backend recusa (formAssignment.service.ts);
// aqui o gate por isPublished evita a chamada e AVISA o motivo em vez de ficar em silêncio. As telas também desabilitam as ações com o mesmo motivo (ver resourceLockReasons.helper.ts).
const PUBLISHED_PROJECT_BLOCKED_MESSAGE =
  "Projeto publicado não permite alterar vínculos de formulário. Despublique o projeto primeiro.";

export function useFormAssignmentActions({ eventId }: UseFormAssignmentActionsParams) {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const deleteMutation = useDeleteFormAssignment();
  const deleteManyMutation = useDeleteFormAssignmentsBulk();
  const accessModeManyMutation = useUpdateAccessModeBulk();
  const { open: openEditAssignment } = useEditFormAssignment();

  const handleEdit = (assignment: FormAssignment, projectId: string, isPublished: boolean) => {
    openEditAssignment(assignment, projectId, isPublished);
  };

  const handleRemove = (
    assignment: FormAssignment,
    projectId: string,
    isPublished: boolean,
    // Ex: navegar de volta pra listagem depois de remover na própria página
    // de detalhe do vínculo (EditProjectFormLinkDetailPage) — não roda se a
    // remoção falhar ou for cancelada na confirmação.
    onSuccess?: () => void,
  ) => {
    if (!eventId) return;
    if (isPublished) return error(PUBLISHED_PROJECT_BLOCKED_MESSAGE);

    confirmAndRun(
      async () => {
        try {
          await deleteMutation.mutateAsync({
            eventId,
            projectId,
            formId: assignment.formId,
            assignmentId: assignment.id,
          });
          success("O formulário deixou de estar vinculado a este projeto", "Vínculo removido com sucesso");
          onSuccess?.();
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover o vínculo."));
        }
      },
      {
        title: "Remover vinculação?",
        description: "O formulário deixa de estar vinculado a este projeto.",
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUnlink,
      },
    );
  };

  // Remoção em massa — 1 DELETE em lote (ver
  // useDeleteFormAssignmentsBulk.api.ts / progress/RDN-3L-bulk-unlink-endpoints.md),
  // não mais N DELETE soltos em Promise.allSettled. Itens de projeto
  // publicado são descartados aqui também (mesmo gate client-side de
  // handleRemove acima — RDN FormAssignment seção 4). `formId` é opcional
  // e só usado quando a leva parte da tela de detalhe do Form (invalida a
  // listagem "Projetos vinculados" por formId).
  const handleRemoveMany = (
    items: { assignmentId: string; projectId: string; isPublished: boolean }[],
    formId?: string,
  ) => {
    const removable = items.filter((item) => !item.isPublished);
    const skippedCount = items.length - removable.length;
    if (!eventId) return Promise.resolve(undefined);
    if (removable.length === 0) {
      if (skippedCount > 0) error(PUBLISHED_PROJECT_BLOCKED_MESSAGE);
      return Promise.resolve(undefined);
    }

    return confirmAndRun(
      async () => {
        const affectedProjectIds = Array.from(
          new Set(removable.map((item) => item.projectId)),
        );

        try {
          const response = await deleteManyMutation.mutateAsync({
            eventId,
            assignmentIds: removable.map((item) => item.assignmentId),
            affectedProjectIds,
            affectedFormId: formId,
          });
          const result = response?.data;
          const deletedCount = result?.deletedCount ?? removable.length;
          const failedCount = removable.length - deletedCount;
          if (skippedCount > 0) {
            error(
              skippedCount === 1
                ? "1 vínculo de projeto publicado não foi removido. Despublique o projeto primeiro."
                : `${skippedCount} vínculos de projetos publicados não foram removidos. Despublique os projetos primeiro.`,
            );
          }

          success(
            deletedCount === 1
              ? "1 vínculo foi removido"
              : `${deletedCount} vínculos foram removidos`,
            "Vínculos removidos com sucesso",
          );
          if (failedCount > 0) {
            error(
              failedCount === 1
                ? "1 vínculo não pôde ser removido."
                : `${failedCount} vínculos não puderam ser removidos.`,
            );
          }

          return result?.deletedIds ?? removable.map((item) => item.assignmentId);
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover os vínculos selecionados."));
          return undefined;
        }
      },
      {
        title: "Remover vinculações selecionadas?",
        description: `${removable.length} vinculaç${
          removable.length === 1 ? "ão será removida" : "ões serão removidas"
        }.`,
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        keepOpenWhileRunning: true,
        icon: LuUnlink,
      },
    );
  };

  // Aberto/restrito em lote. Sem gate de publicado aqui: o backend aplica a regra vínculo a vínculo
  // (resolveAccessModeChange) e devolve os pulados com o motivo.
  const handleSetAccessModeMany = (assignmentIds: string[], accessMode: FormAssignmentAccessMode) => {
    if (!eventId || assignmentIds.length === 0) return Promise.resolve(undefined);
    const modeLabel = accessMode === "open" ? "aberto" : "restrito";
    const count = assignmentIds.length;

    return confirmAndRun(
      async () => {
        try {
          const response = await accessModeManyMutation.mutateAsync({ eventId, assignmentIds, accessMode });
          const result = response?.data;
          const updated = result?.updatedIds.length ?? 0;
          const unchanged = result?.unchangedIds.length ?? 0;
          const skipped = result?.skipped ?? [];

          if (updated > 0) {
            success(
              updated === 1 ? `1 vínculo passou para ${modeLabel}` : `${updated} vínculos passaram para ${modeLabel}`,
              "Modo de acesso atualizado",
            );
          } else if (unchanged > 0 && skipped.length === 0) {
            success(`Os vínculos selecionados já estavam em modo ${modeLabel}`, "Nada a alterar");
          }
          if (skipped.length > 0) {
            // Motivos iguais agrupados: "3 vínculos não mudaram: <motivo>"
            const byReason = new Map<string, number>();
            skipped.forEach(({ reason }) => byReason.set(reason, (byReason.get(reason) ?? 0) + 1));
            byReason.forEach((n, reason) =>
              error(`${n === 1 ? "1 vínculo não mudou" : `${n} vínculos não mudaram`}: ${reason}`),
            );
          }
          return result;
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível alterar o modo de acesso dos vínculos selecionados."));
          return undefined;
        }
      },
      {
        title: `Tornar ${modeLabel}?`,
        description:
          accessMode === "open"
            ? `${count === 1 ? "1 vínculo selecionado passa" : `${count} vínculos selecionados passam`} a aceitar qualquer avaliador do evento, até o limite de vagas. Quem já avalia continua.`
            : `${count === 1 ? "1 vínculo selecionado passa" : `${count} vínculos selecionados passam`} a aceitar só os avaliadores designados. Quem já avalia continua.`,
        confirmText: accessMode === "open" ? "Tornar aberto" : "Tornar restrito",
        cancelText: "Cancelar",
        keepOpenWhileRunning: true,
        icon: accessMode === "open" ? LuLockOpen : LuLock,
      },
    );
  };

  return {
    handleEdit,
    handleRemove,
    handleRemoveMany,
    handleSetAccessModeMany,
    confirmationProps,
    isMutating: deleteMutation.isPending || deleteManyMutation.isPending || accessModeManyMutation.isPending,
  };
}

export default useFormAssignmentActions;
