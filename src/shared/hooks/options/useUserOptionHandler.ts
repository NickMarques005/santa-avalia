import { useDesktopNavigation } from "../navigation/nav-types/useDesktopNavigation";
import { useSettingsNavigation } from "../navigation/nav-types/useSettingsNavigation";
import { UserData } from "@/features/user/types/user.types";
import useProfileNavigation from "../navigation/nav-types/useProfileNavigation";
import { UserMainOptionKey } from "@/shared/types/ui/menu/user-main-menu.types";
import { useAppNavigation } from "../navigation/nav-types/useAppNavigation";
import useAdminNavigation from "../navigation/nav-types/useAdminNavigation";

interface UseUserOptionsParams {
  user?: UserData | null;
  logout: () => void;
  onUserModalClose: () => void;
}

export const useUserOptionHandler = ({
  user,
  logout,
  onUserModalClose,
}: UseUserOptionsParams) => {
  const {
    navigateToWorkspaceMyEvaluations,
    navigateToWorkspaceMyEvents,
  } = useDesktopNavigation();
  const { navigateToSettingsRoot } = useSettingsNavigation();
  const { navigateToViewProfile } = useProfileNavigation();
  const { navigateToHome } = useAppNavigation();
  const { navigateToAdminRoot } = useAdminNavigation();

  const handleOptionClick = (key: UserMainOptionKey) => {
    switch (key) {
      case "profile":
        navigateToViewProfile(user?.username);
        break;
      case "home":
        navigateToHome();
        break;
      case "my-events":
        navigateToWorkspaceMyEvents();
        break;
      case "my-evaluations":
        navigateToWorkspaceMyEvaluations();
        break;
      case "admin":
        navigateToAdminRoot();
        break;
      case "settings":
        navigateToSettingsRoot();
        break;
      case "logout":
        logout();
        break;
      default:
        console.log("Opção não reconhecida");
    }

    onUserModalClose(); // Fecha o modal depois de clicar na opção
  };

  return {
    handleOptionClick,
  };
};
