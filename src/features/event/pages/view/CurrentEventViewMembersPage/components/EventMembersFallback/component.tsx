import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const EventMembersFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      size="medium"
      title="Nenhum membro"
      description="Este evento ainda não possui participantes."
      icon={<BaseIcon name="LuUsers" size={40} color="#999" ariaLabel="Ícone membros" />}
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventMembersFallback;