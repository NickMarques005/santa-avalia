import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbMailOff } from "react-icons/tb";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompleteAdminManageUserPaths } from "@/shared/constants/paths/app/admin/adminPaths";

const InvalidInvitationFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<TbMailOff size={28} aria-hidden="true" />}
      title="Convite não encontrado"
      description="O convite que você está tentando acessar não existe, foi removido ou o link é inválido."
      size="small"
      variant="default"
      centered
      cta={
        <ButtonLink
          scheme={"admin"}
          href={CompleteAdminManageUserPaths.INVITATIONS}
        >
          Voltar para convites
        </ButtonLink>
      }
    />
  );
};

export default InvalidInvitationFallback;
