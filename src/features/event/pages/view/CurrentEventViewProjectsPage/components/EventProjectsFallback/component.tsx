import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const EventProjectsFallback: React.FC = () => {

  return (
    <EmptyStateFallback
      title="Nenhum projeto vinculado"
      description="Ainda não há projetos associados a este evento."
      icon={<BaseIcon name="LuFolderX" size={40} color="#999" ariaLabel="Ícone projetos" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventProjectsFallback;