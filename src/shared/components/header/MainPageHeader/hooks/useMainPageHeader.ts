import { useUser } from "@/app/contexts/global/user/UserContext";
import { useHeaderMinimizer } from "./useHeaderMinimizer";
import { useHeaderVisibility } from "./useMainHeaderVisibility";

export const useMainPageHeader = () => {
  const { user, userLoading } = useUser();
  const isVisible = useHeaderVisibility();
  const { isMinimized, handleInteraction, headerRef } = useHeaderMinimizer();

  return {
    user,
    userLoading,
    isVisible,
    isMinimized,
    headerRef,
    handleInteraction
  };
};