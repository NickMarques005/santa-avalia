import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { Activity } from "@/features/activities/types/activity.types";
import { resolveEventActivityResourcePath } from "@/features/activities/helpers/eventActivityResourcePath.helpers";

export function useMyActivityResourceNavigation() {
  const navigate = useNavigate();

  const openActivityResource = useCallback(
    (activity: Activity) => {
      if (activity.activityType === "event") {
        const path = resolveEventActivityResourcePath(activity.eventId, activity);
        if (path) navigate(path);
        return;
      }

      if (activity.activityType === "user") {
        navigate("/minha-conta");
        return;
      }

      // system/app: sem destino de navegação por padrão
    },
    [navigate],
  );

  return { openActivityResource };
}
