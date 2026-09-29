import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";

// Props de navegação pro ButtonLink "Ver todas as atividades" — usado tanto
// nos cards de Atividade Recente de Resource quanto nas seções de Detail.
// `to`/`href` de ButtonLinkProps são mutuamente exclusivos (ver
// ButtonLinkInternal/ButtonLinkExternal), por isso retorna só uma chave.
export function buildActivitiesLinkProps(eventId?: string | null) {
  return eventId
    ? ({ to: CompleteCurrentEventEditPaths.ACTIVITIES.replace(":id", eventId) } as const)
    : ({ href: "#" } as const);
}
