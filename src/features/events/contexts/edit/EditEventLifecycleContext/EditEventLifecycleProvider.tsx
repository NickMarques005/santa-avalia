import React, { useCallback, useMemo } from "react";
import { LuArchive, LuTrash2, LuCopy, LuSnowflake, LuLogOut } from "react-icons/lu";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEventLifecycleService } from "@/features/events/hooks/useEventLifecycleService";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRouteToast } from "@/shared/hooks/toast/useRouteToast";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useLeaveEvent } from "@/features/events/services/useLeaveEvent.api";
import { isUserOrganizerInEvent } from "@/shared/utils/permissions/eventOrganizerPermissions";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { EditEventLifecycleContext } from "./EditEventLifecycleContext";
import {
  EditEventLifecycleContextValue,
  EditEventLifecycleProviderProps,
} from "./types";

// Centraliza duplicar/arquivar/desarquivar/excluir/congelar
export const EditEventLifecycleProvider: React.FC<
  EditEventLifecycleProviderProps
> = ({ children }) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const {
    archiveEvent,
    unarchiveEvent,
    duplicateEvent,
    deleteEvent,
    isArchiving,
    isUnarchiving,
    isDuplicating,
    isDeleting,
  } = useEventLifecycleService({
    id: event?.id ?? "",
  });

  const { success, error: toastError } = useRequestToast();
  const { success: routeSuccess } = useRouteToast();
  const { show: showInfo } = useInfoToast();
  const { navigateToEventsRoot, openEventEditRootInNewTab } =
    useEventNavigation();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { user } = useUser();
  const leaveEventMutation = useLeaveEvent();

  // 409 = estado já desatualizado no client (ex: já estava arquivado) — não é
  // erro de verdade, só o client não sabia ainda. Toast neutro, não popup de erro.
  const isConflict = useCallback(
    (err: unknown): err is DefaultRequestError =>
      err instanceof DefaultRequestError && err.status === 409,
    [],
  );

  const requestDuplicate = useCallback(() => {
    void confirmAndRun(
      async () => {
        try {
          const duplicated = await duplicateEvent();
          if (!duplicated?.id) return;
          openEventEditRootInNewTab(duplicated.id);
          success(
            `"${duplicated.name}" criado em uma nova aba — sem período, membros ou dados de execução do original.`,
            "Evento duplicado com sucesso",
          );
        } catch (err) {
          toastError(
            err instanceof Error ? err.message : "Erro ao duplicar o evento.",
          );
        }
      },
      {
        title: "Duplicar evento?",
        description:
          "Cria uma cópia com as mesmas configurações, disciplinas e estrutura — sem período, membros, projetos ou dados já preenchidos.",
        confirmText: "Duplicar",
        cancelText: "Cancelar",
        icon: LuCopy,
        keepOpenWhileRunning: true,
      },
    );
  }, [confirmAndRun, duplicateEvent, openEventEditRootInNewTab, success, toastError]);

  // Congelar ainda não tem campo persistido no evento — o fluxo de confirmação já fica
  // pronto; trocar só o corpo do try por uma chamada real quando esse
  // domínio existir no backend.
  const requestFreeze = useCallback(() => {
    void confirmAndRun(
      () => {
        showInfo("Congelar evento estará disponível em breve.");
      },
      {
        title: "Congelar evento?",
        description:
          "Impede qualquer edição no evento (formulários, projetos, configurações) sem arquivá-lo. Útil durante a execução do evento.",
        confirmText: "Congelar",
        cancelText: "Cancelar",
        icon: LuSnowflake,
      },
    );
  }, [confirmAndRun, showInfo]);

  const requestArchive = useCallback(() => {
    void confirmAndRun(
      async () => {
        try {
          await archiveEvent();
          routeSuccess("Evento arquivado.");
          navigateToEventsRoot();
        } catch (err) {
          if (isConflict(err)) {
            showInfo("Este evento já está arquivado.");
            return;
          }
          toastError(
            err instanceof Error ? err.message : "Erro ao arquivar o evento.",
          );
        }
      },
      {
        title: "Arquivar evento?",
        description:
          "O evento fica somente leitura e sai das listagens ativas até ser desarquivado. Você pode reverter isso a qualquer momento.",
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        icon: LuArchive,
        keepOpenWhileRunning: true,
      },
    );
  }, [
    confirmAndRun,
    archiveEvent,
    routeSuccess,
    navigateToEventsRoot,
    isConflict,
    showInfo,
    toastError,
  ]);

  const unarchive = useCallback(async () => {
    try {
      await unarchiveEvent();
      success("O evento voltou pras listagens ativas", "Evento desarquivado com sucesso");
    } catch (err) {
      if (isConflict(err)) {
        showInfo("Este evento já não está mais arquivado.");
        return;
      }
      toastError(
        err instanceof Error ? err.message : "Erro ao desarquivar o evento.",
      );
    }
  }, [unarchiveEvent, success, isConflict, showInfo, toastError]);

  const requestDelete = useCallback(() => {
    void confirmAndRun(
      async () => {
        try {
          await deleteEvent();
          routeSuccess("Evento excluído.");
          navigateToEventsRoot();
        } catch (err) {
          toastError(
            err instanceof Error ? err.message : "Erro ao excluir o evento.",
          );
        }
      },
      {
        title: "Excluir evento?",
        description:
          "O evento é removido da visão de todos os membros. É uma exclusão reversível — só um admin da plataforma pode restaurar ou apagar definitivamente.",
        confirmText: "Excluir",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
        keepOpenWhileRunning: true,
        requireValidation: true,
        validationValue: event?.name ?? "",
        validationInputTitle: "Digite o nome do evento para confirmar",
        validationInputPlaceholder: event?.name,
        validationErrorMessage: "O nome digitado não corresponde ao nome do evento.",
      },
    );
  }, [confirmAndRun, deleteEvent, routeSuccess, navigateToEventsRoot, toastError, event]);

  // Sair do evento — self-service, sempre com confirmação (danger). Backend
  // já bloqueia se for o único organizador (leaveEvent, eventMembers.service.ts);
  // o front só evita o round-trip óbvio checando organizerIds/organizers antes.
  const requestLeaveEvent = useCallback(() => {
    if (!event?.id) return;

    const isOrganizer = isUserOrganizerInEvent(user?.id ?? "", event);
    const organizerCount = event.organizers?.length ?? event.organizerIds?.length ?? 0;
    if (isOrganizer && organizerCount <= 1) {
      toastError(
        "Você é o único organizador do evento — promova outro organizador antes de sair.",
      );
      return;
    }

    void confirmAndRun(
      async () => {
        try {
          await leaveEventMutation.mutateAsync(event.id);
          routeSuccess("Você saiu do evento.");
          navigateToEventsRoot();
        } catch (err) {
          toastError(
            err instanceof Error ? err.message : "Erro ao sair do evento.",
          );
        }
      },
      {
        title: "Sair do evento?",
        description:
          "Você perde o acesso a este evento e precisará de um novo convite ou solicitação para voltar a participar.",
        confirmText: "Sair",
        cancelText: "Cancelar",
        danger: true,
        icon: LuLogOut,
        keepOpenWhileRunning: true,
      },
    );
  }, [
    confirmAndRun,
    event,
    user?.id,
    leaveEventMutation,
    routeSuccess,
    navigateToEventsRoot,
    toastError,
  ]);

  const value = useMemo<EditEventLifecycleContextValue>(
    () => ({
      requestDuplicate,
      isDuplicating,
      requestFreeze,
      requestArchive,
      isArchiving,
      unarchiveEvent: unarchive,
      isUnarchiving,
      requestDelete,
      isDeleting,
      requestLeaveEvent,
      isLeavingEvent: leaveEventMutation.isPending,
    }),
    [
      requestDuplicate,
      isDuplicating,
      requestFreeze,
      requestArchive,
      isArchiving,
      unarchive,
      isUnarchiving,
      requestDelete,
      isDeleting,
      requestLeaveEvent,
      leaveEventMutation.isPending,
    ],
  );

  return (
    <EditEventLifecycleContext.Provider value={value}>
      {children}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </EditEventLifecycleContext.Provider>
  );
};

EditEventLifecycleProvider.displayName = "EditEventLifecycleProvider";
