import useProfileNavigation from "@/shared/hooks/navigation/nav-types/userProfileNavigation";
import { useCallback } from "react";

export const useUserProfileHandling = () => {
  const { navigateToViewProfile } = useProfileNavigation();

  const handleAddToEvent = useCallback((userId: string) => {

    console.log("[profile] adicionar ao evento:", userId);
  }, []);

  const handleViewProfile = useCallback((userId?: string, username?: string) => {
    console.log("Visualizar profile!");
    // username pra navegação
    if (username && username.length > 0) {
      navigateToViewProfile(username, { replace: true});
      return;
    }

    console.warn("[profile] handleViewProfile chamado sem username. userId:", userId);
  }, []);

  return {
    handleAddToEvent,
    handleViewProfile,
  };
};

export default useUserProfileHandling;