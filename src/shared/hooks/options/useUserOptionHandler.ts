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
    hardNavigateToWorkspaceMyEvaluations,
    hardNavigateToWorkspaceMyEvents,
  } = useDesktopNavigation();
  const { hardNavigateToSettingsRoot } = useSettingsNavigation();
  const { hardNavigateToViewProfile } = useProfileNavigation();
  const { hardNavigateToHome } = useAppNavigation();
  const { hardNavigateToAdminRoot } = useAdminNavigation();

  const handleOptionClick = (key: UserMainOptionKey) => {
    switch (key) {
      case "profile":
        hardNavigateToViewProfile(user?.username);
        break;
      case "home":
        hardNavigateToHome();
        break;
      case "my-events":
        hardNavigateToWorkspaceMyEvents();
        break;
      case "my-evaluations":
        hardNavigateToWorkspaceMyEvaluations();
        break;
      case "admin":
        hardNavigateToAdminRoot();
        break;
      case "settings":
        hardNavigateToSettingsRoot();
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
