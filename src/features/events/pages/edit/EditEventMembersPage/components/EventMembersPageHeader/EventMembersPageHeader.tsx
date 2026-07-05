import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import { FaUserPlus } from "react-icons/fa6";
import { LuFileInput, LuLink } from "react-icons/lu";
import PageSectionHeader from "@/shared/components/composition/section/PageSectionHeader";

interface EventMembersPageHeaderProps {
  onImport: () => void;
  onInviteByLink: () => void;
  onAddMember: () => void;
}

const EventMembersPageHeader: React.FC<EventMembersPageHeaderProps> = ({
  onImport,
  onInviteByLink,
  onAddMember,
}) => {
  const actions = (
    <>
      <Button
        variant="outline"
        scheme="neutral"
        leftIcon={LuFileInput}
        onClick={onImport}
      >
        Importar
      </Button>

      <Button
        variant="outline"
        scheme="neutral"
        leftIcon={LuLink}
        onClick={onInviteByLink}
      >
        Convidar por link
      </Button>

      <Button
        variant="filled"
        scheme="primary"
        leftIcon={FaUserPlus}
        onClick={onAddMember}
      >
        Adicionar membro
      </Button>
    </>
  );

  return (
    <PageSectionHeader
      title="Membros do Evento"
      description="Gerencie participantes, funções, permissões e convites deste evento."
      rightContent={actions}
    />
  );
};

export default EventMembersPageHeader;
