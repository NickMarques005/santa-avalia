import React from "react";
import { LuLink2 } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { buildProjectFormLinksPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";

// Atalho para a listagem de vínculos formulário×projeto (/vinculos) a partir dos controls das páginas
// de Formulários e Projetos do evento. Some se o evento ainda não carregou.
const FormLinksButtonLink: React.FC<{ iconOnly?: boolean }> = ({ iconOnly = false }) => {
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id;
  if (!eventId) return null;

  return (
    <ButtonLink
      to={buildProjectFormLinksPath(eventId)}
      variant="outline"
      scheme="neutral"
      size={iconOnly ? "md" : "sm"}
      iconOnly={iconOnly}
      leftIcon={LuLink2}
      aria-label="Acessar vínculos"
    >
      Acessar Vínculos
    </ButtonLink>
  );
};

export default FormLinksButtonLink;
