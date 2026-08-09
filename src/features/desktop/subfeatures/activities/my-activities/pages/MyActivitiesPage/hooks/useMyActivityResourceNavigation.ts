import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { Activity } from "@/features/activities/types/activity.types";

export function useMyActivityResourceNavigation() {
  const navigate = useNavigate();

  const openActivityResource = useCallback(
    (activity: Activity) => {
      if (activity.activityType === "event") {
        // TODO: resolver slug do evento a partir de activity.eventId
        // (reaproveitar o resolver que useEventActivityResourceNavigation já usa)
        navigate(`/eventos/${activity.eventId}`);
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
