import React from "react";
import { LuCalendarCog } from "react-icons/lu";
import HelpButton from "@/features/documentation/components/HelpButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import CollaboratorStack from "@/shared/components/collaboration/CollaboratorStack";
import { useSessionsEditingPresence } from "@/features/events/subfeatures/edit/contexts/SessionsEditingPresenceContext";

interface EditEventSessionsPageHeaderProps {
  onOpenSchedule: () => void;
}

// Espelho de EventMembersPageHeader — mesmo PageSectionHeader compartilhado,
// sem cabeçalho ilustrado próprio (ver progress/RDN-3K-*.md).
const EditEventSessionsPageHeader: React.FC<EditEventSessionsPageHeaderProps> = ({
  onOpenSchedule,
}) => {
  const { otherActiveActors, isSelfActive } = useSessionsEditingPresence();

  const actions = (
    <EventPermissionGate require="canManageSessions">
      <Button
        variant="filled"
        scheme="white"
        leftIcon={LuCalendarCog}
        onClick={onOpenSchedule}
      >
        Editar Horários do Evento
      </Button>
    </EventPermissionGate>
  );

  return (
    <PageSectionHeader
      title="Sessões do Evento"
      description="Organize os horários do evento e designe projetos e formulários para cada sessão."
      presence={
        <CollaboratorStack otherActors={otherActiveActors} isSelfActive={isSelfActive} />
      }
      rightContent={
        <>
          <HelpButton slug="eventos/agendamento" mobileSize="sm" ariaLabel="Ajuda sobre sessões" />
          {actions}
        </>
      }
    />
  );
};

export default EditEventSessionsPageHeader;
