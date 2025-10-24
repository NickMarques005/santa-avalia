import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const EventActivitiesFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhuma atividade registrada"
      description="Ainda não há atividades associadas a este evento."
      icon={<BaseIcon name="FaBellSlash" size={40} color="#999" ariaLabel="Sem atividades" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventActivitiesFallback;