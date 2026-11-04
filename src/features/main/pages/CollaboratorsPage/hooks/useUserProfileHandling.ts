import useProfileNavigation from "@/shared/hooks/navigation/nav-types/useProfileNavigation";
import { useCallback, useState } from "react";
import type { AppUser } from "@/features/user/types/user.types";

export const useUserProfileHandling = () => {
  const { navigateToViewProfile } = useProfileNavigation();

  // Usuário para quem o painel "Adicionar a evento" está aberto (null = fechado).
  const [addToEventTarget, setAddToEventTarget] = useState<AppUser | null>(null);
  const handleAddToEvent = useCallback((user: AppUser) => setAddToEventTarget(user), []);
  const closeAddToEvent = useCallback(() => setAddToEventTarget(null), []);

  const handleViewProfile = useCallback((userId?: string, username?: string) => {
    if (username && username.length > 0) {
      navigateToViewProfile(username);
      return;
    }

    console.warn("[profile] handleViewProfile chamado sem username. userId:", userId);
  }, [navigateToViewProfile]);

  return {
    handleAddToEvent,
    addToEventTarget,
    closeAddToEvent,
    handleViewProfile,
  };
};

export default useUserProfileHandling;