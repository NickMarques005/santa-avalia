import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { CompleteEventPaths } from "@/shared/constants/paths/app/event/eventPaths";
import images from "@/shared/utils/ui/images/images";
import React from "react";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

const CurrentEventLiveNotFoundFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Evento ao vivo não encontrado"
      description="O evento solicitado não está disponível ou você não tem permissão para acessá-lo."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      size="small"
      showCircularBackground={true}
      centered={true}
      cta={
        <ButtonLink
          variant="filled"
          scheme={"primary"}
          radius="pill"
          to={CompleteEventPaths.ROOT}
        >
          Voltar para Eventos
        </ButtonLink>
      }
    />
  );
};

export default CurrentEventLiveNotFoundFallback;
