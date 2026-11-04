import { useNavigate } from "react-router-dom";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { getReadinessFixPath } from "@/features/events/helpers/eventReadinessFix.helper";
import type { EventReadinessFixTarget } from "@/features/events/types/event.readiness.types";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";

export type GeneralPageEditSubKey = keyof typeof CompleteCurrentEventEditPaths;
export type GeneralPageResourceKey = Parameters<typeof getCompleteResourcePath>[1];

// Atalhos de navegação da aba Geral — centraliza "ir pra aba X / recurso Y / live /
// tela que corrige uma pendência" pra seções e hooks não montarem caminho na mão.
export function useGeneralPageNavigation(eventId: string) {
  const navigate = useNavigate();
  const { navigateToEventLiveRoot } = useEventNavigation();

  return {
    toEditSub: (key: GeneralPageEditSubKey) =>
      navigate(CompleteCurrentEventEditPaths[key].replace(":id", eventId)),
    toResource: (key: GeneralPageResourceKey) =>
      navigate(getCompleteResourcePath(eventId, key)),
    toReadinessFix: (target: EventReadinessFixTarget) =>
      navigate(getReadinessFixPath(eventId, target)),
    toLive: () => navigateToEventLiveRoot(eventId),
  };
}

export type GeneralPageNavigation = ReturnType<typeof useGeneralPageNavigation>;
