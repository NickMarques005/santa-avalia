import { LuUserMinus, LuShieldCheck, LuShieldOff, LuLogOut } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRouteToast } from "@/shared/hooks/toast/useRouteToast";
import { useEventNavigation } from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { roleCanBeOrganizer } from "@/shared/utils/permissions/eventOrganizerPermissions";
import useRemoveEventMember from "@/features/events/services/useRemoveEventMember.api";
import useSetEventOrganizer from "@/features/events/services/useSetEventOrganizer.api";
import useRemoveEventOrganizer from "@/features/events/services/useRemoveEventOrganizer.api";
import useLeaveEvent from "@/features/events/services/useLeaveEvent.api";
import type { EventMember } from "@/features/events/types/event.types";

export interface UseEventMemberActionsParams {
  eventId: string | null;
  organizerCount: number;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Ações de gerenciamento de um membro já existente no evento (remover,
// promover/demover organizador). Convite de novos membros é responsabilidade
// do painel de convite (fluxo próprio, não deste hook).
export function useEventMemberActions({
  eventId,
  organizerCount,
}: UseEventMemberActionsParams) {
  const { success, error } = useRequestToast();
  const { success: routeSuccess } = useRouteToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { navigateToEventsRoot } = useEventNavigation();
  const removeMemberMutation = useRemoveEventMember();
  const setOrganizerMutation = useSetEventOrganizer();
  const removeOrganizerMutation = useRemoveEventOrganizer();
  const leaveEventMutation = useLeaveEvent();

  const handleRemoveMember = (member: EventMember) => {
    if (!eventId) return;

    confirmAndRun(
      async () => {
        try {
          await removeMemberMutation.mutateAsync({ eventId, memberId: member.id });
          success(`${member.name} foi removido do evento.`, "Membro removido com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover o membro."));
        }
      },
      {
        title: "Remover membro",
        description: `Tem certeza que deseja remover ${member.name} do evento? Essa ação não pode ser desfeita.`,
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        icon: LuUserMinus,
      },
    );
  };

  const handlePromoteToOrganizer = (member: EventMember) => {
    if (!eventId) return;

    if (!roleCanBeOrganizer(member.role)) {
      error("Só usuários com função Gerente ou Administrador podem ser organizadores.");
      return;
    }

    confirmAndRun(
      async () => {
        try {
          await setOrganizerMutation.mutateAsync({ eventId, memberId: member.id });
          success(`${member.name} agora é organizador do evento.`, "Membro promovido com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível promover o membro a organizador."));
        }
      },
      {
        title: "Promover a organizador",
        description: `${member.name} passará a ter acesso total de gerenciamento do evento.`,
        confirmText: "Promover",
        cancelText: "Cancelar",
        icon: LuShieldCheck,
      },
    );
  };

  const handleRemoveOrganizer = (member: EventMember) => {
    if (!eventId) return;

    if (organizerCount <= 1) {
      error("Não é possível remover o único organizador do evento.");
      return;
    }

    confirmAndRun(
      async () => {
        try {
          await removeOrganizerMutation.mutateAsync({ eventId, memberId: member.id });
          success(`${member.name} não é mais organizador do evento.`, "Organizador removido com sucesso");
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível remover o organizador."));
        }
      },
      {
        title: "Remover organizador",
        description: `${member.name} continuará como membro do evento, mas perderá o acesso de organizador.`,
        confirmText: "Remover",
        cancelText: "Cancelar",
        danger: true,
        icon: LuShieldOff,
      },
    );
  };

  // Sair do evento (self-service) — linha do próprio usuário na tabela usa
  // isso em vez de handleRemoveMember. Backend já bloqueia sair sendo o
  // único organizador; front só evita o round-trip óbvio.
  const handleLeaveEvent = (member: EventMember) => {
    if (!eventId) return;

    if (member.isOrganizer && organizerCount <= 1) {
      error("Você é o único organizador do evento — promova outro organizador antes de sair.");
      return;
    }

    confirmAndRun(
      async () => {
        try {
          await leaveEventMutation.mutateAsync(eventId);
          routeSuccess("Você saiu do evento.");
          navigateToEventsRoot();
        } catch (e) {
          error(extractErrorMessage(e, "Não foi possível sair do evento."));
        }
      },
      {
        title: "Sair do evento",
        description:
          "Você perde o acesso a este evento e precisará de um novo convite ou solicitação para voltar a participar.",
        confirmText: "Sair",
        cancelText: "Cancelar",
        danger: true,
        icon: LuLogOut,
      },
    );
  };

  return {
    handleRemoveMember,
    handlePromoteToOrganizer,
    handleRemoveOrganizer,
    handleLeaveEvent,
    confirmationProps,
    isMutating:
      removeMemberMutation.isPending ||
      setOrganizerMutation.isPending ||
      removeOrganizerMutation.isPending ||
      leaveEventMutation.isPending,
  };
}

export default useEventMemberActions;
