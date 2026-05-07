import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { CompletePublicEventPaths } from "@/shared/constants/paths/main/publicEventPaths";
import images from "@/shared/utils/ui/images/images";

const PublicEventDetailsNotFoundFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Evento não encontrado"
      description="O evento que você está procurando não existe ou não está disponível. Verifique a URL ou explore outros eventos."
      illustrationSrc={images.state_images.illustrations.small_calendar_empty}
      size="small"
      showCircularBackground
      centered
      cta={
        <ButtonLink
          variant="filled"
          scheme="primary"
          radius="pill"
          to={CompletePublicEventPaths.EXPLORE}
        >
          Explorar Eventos
        </ButtonLink>
      }
    />
  );
};

export default PublicEventDetailsNotFoundFallback;
