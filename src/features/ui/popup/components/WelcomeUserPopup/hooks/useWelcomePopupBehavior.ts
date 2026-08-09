import { useCallback } from "react";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useStaticPopupsService } from "@/features/ui/popup/hooks/useStaticPopupsService";

export interface UseWelcomePopupBehaviorReturn {
  shouldShow: boolean;
  markAsCompleted: () => Promise<void>;
}

export function useWelcomePopupBehavior(): UseWelcomePopupBehaviorReturn {
  const { user } = useUser();
  const { welcome } = useStaticPopupsService();

  const shouldShow =
    !!user &&
    user.status === "active" &&
    (user.staticPopups?.welcome?.completedAt ?? null) === null;

  const markAsCompleted = useCallback(async () => {
    await welcome.completeWelcome();
  }, [welcome]);

  return {
    shouldShow,
    markAsCompleted,
  };
}