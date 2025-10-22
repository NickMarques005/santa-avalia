import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const NextEventsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhum evento encontrado"
      description="Oops! Parece que ainda não há eventos agendados."
      icon={
        <BaseIcon
          name="FaCalendarCheck"
          size={40}
          color="#999"
          ariaLabel="Nenhum evento"
        />
      }
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default NextEventsFallback;
