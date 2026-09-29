import { useCallback } from "react";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { resolveEventActivityResourcePath } from "@/features/activities/helpers/eventActivityResourcePath.helpers";
import type { EventActivity } from "@/features/activities/types/activity.types";

interface UseEventActivityResourceNavigationOptions {
  id: string;
}

export function useEventActivityResourceNavigation({
  id,
}: UseEventActivityResourceNavigationOptions) {
  const { navigateTo } = useNavigationHelper();

  const openActivityResource = useCallback(
    (activity: EventActivity): boolean => {
      const path = resolveEventActivityResourcePath(id, activity);
      if (!path) return false;

      navigateTo(path);
      return true;
    },
    [id, navigateTo],
  );

  return { openActivityResource };
}
