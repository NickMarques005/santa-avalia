import React from "react";
import HelpButton from "@/features/documentation/components/HelpButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import { FaUserPlus } from "react-icons/fa6";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useCollaborationPageView } from "@/shared/hooks/collaboration/useCollaborationPageView";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";

interface EventMembersPageHeaderProps {
  // Evento terminado: não se adiciona nem convida mais (a página explica o motivo).
  locked?: boolean;
  onAddMember: () => void;
  addMemberLabel?: string;
}

const EventMembersPageHeader: React.FC<EventMembersPageHeaderProps> = ({
  locked = false,
  onAddMember,
  addMemberLabel = "Adicionar membro",
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;

  // Presença de página (nível 1, RDN de Colaboração §3.4) — domínio "members"
  // é compartilhado com EditEventInvitationsPage (ver
  // MembersCollaborationContext), então quem está vendo Convites Pendentes
  // também aparece aqui.
  const { otherActiveActors, isSelfActive } = useCollaborationPageView(eventId, "members");

  const addAction = (
    <EventPermissionGate anyOf={["canManageMembers", "canInviteGuests"]}>
      <Button
        variant="filled"
        scheme="primary"
        leftIcon={FaUserPlus}
        onClick={onAddMember}
      >
        {addMemberLabel}
      </Button>
    </EventPermissionGate>
  );

  return (
    <PageSectionHeader
      title="Membros do Evento"
      description="Gerencie participantes, funções, permissões e convites deste evento."
      presence={
        <CollaboratorStack
          otherActors={otherActiveActors}
          isSelfActive={isSelfActive}
          verb="nesta página"
        />
      }
      rightContent={
        <>
          <HelpButton slug="eventos/introducao/colaboradores" mobileSize="sm" />
          {!locked && addAction}
        </>
      }
    />
  );
};

export default EventMembersPageHeader;
