import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { Activity } from "@/features/activities/types/activity.types";
import { resolveActivityResourcePath } from "@/features/activities/helpers/eventActivityResourcePath.helpers";

export function useMyActivityResourceNavigation() {
  const navigate = useNavigate();

  const openActivityResource = useCallback(
    (activity: Activity) => {
      const path = resolveActivityResourcePath(activity);
      if (path) navigate(path);
    },
    [navigate],
  );

  return { openActivityResource };
}
