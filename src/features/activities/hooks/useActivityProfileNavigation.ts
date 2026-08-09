import { useCallback } from "react";
import useProfileNavigation from "@/shared/hooks/navigation/nav-types/useProfileNavigation";
import type { EventActivity } from "@/features/activities/types/activity.types";

/**
 * Resolve "Ver perfil do ator" — navega para o perfil de activity.actor.
 * Retorna false quando a atividade não tem actor (AppActivity) ou o actor
 * não tem username (não navegável, ver ActivityActor.username).
 */
export function useActivityProfileNavigation() {
  const { navigateToViewProfile } = useProfileNavigation();

  const openActorProfile = useCallback(
    (activity: EventActivity): boolean => {
      const username = activity.actor?.username;
      if (!username) return false;

      navigateToViewProfile(username);
      return true;
    },
    [navigateToViewProfile],
  );

  return { openActorProfile };
}