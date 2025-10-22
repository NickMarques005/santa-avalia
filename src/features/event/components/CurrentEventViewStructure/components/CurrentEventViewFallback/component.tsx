import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseLink from "@/shared/components/toggle/link/BaseLink";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import images from "@/shared/utils/ui/images/images";
import React from "react";

const CurrentEventViewNotFoundFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Evento não encontrado"
      description="O ID do evento não corresponde a um evento válido. Verifique a URL ou selecione outro evento."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      size="small"
      showCircularBackground={true}
      centered={true}
      cta={<BaseLink
        variant="filled-red"
        radius="pill"
        to={CompleteEventPaths.ROOT}
      >
        Voltar para Eventos Disponíveis
      </BaseLink>}
    />
  );
};

export default CurrentEventViewNotFoundFallback;