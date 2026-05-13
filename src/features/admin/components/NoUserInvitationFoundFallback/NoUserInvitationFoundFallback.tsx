import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbMailOff } from "react-icons/tb";
import images from "@/shared/utils/ui/images/images";
import { NoUserInvitationFoundFallbackProps } from "./types";

const NoUserInvitationFoundFallback: React.FC<
  NoUserInvitationFoundFallbackProps
> = ({ className, isFilterActive = false, description, cta }) => {
  const filterDescription =
    "Nenhum convite corresponde aos filtros aplicados. Tente ajustar os filtros ou buscar por outros termos.";

  const defaultDescription =
    "Não há convites ou solicitações pendentes no momento. Quando novos convites chegarem, eles aparecerão aqui.";

  const chosenDescription =
    description ?? (isFilterActive ? filterDescription : defaultDescription);

  const illustration =
    images?.state_images?.illustrations.small_inbox_empty ?? undefined;

  return (
    <EmptyStateFallback
      className={className}
      icon={<TbMailOff size={28} aria-hidden="true" />}
      title={
        isFilterActive ? "Nenhum convite encontrado" : "Sem convites pendentes"
      }
      description={chosenDescription}
      illustrationSrc={illustration}
      size="small"
      variant="default"
      centered={true}
      cta={cta}
    />
  );
};

export default NoUserInvitationFoundFallback;
