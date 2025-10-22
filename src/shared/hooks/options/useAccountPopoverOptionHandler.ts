
import { AccountPopoverOptionKey } from "@/shared/constants/options/menu/account/AccountPopoverMenu.options";
import { useSignOut } from "../auth/useSignOutHandler";
import useProfileNavigation from "../navigation/nav-types/userProfileNavigation";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useSettingsNavigation } from "../navigation/nav-types/useSettingsNavigation";
import { useMainNavigation } from "../navigation/nav-types/useMainNavigation";

interface UseAccountPopoverOptionsHandlerParams {
  onPopoverClose: () => void;
}

export const useAccountPopoverOptionsHandler = ({
  onPopoverClose,
}: UseAccountPopoverOptionsHandlerParams) => {
  const { handleLogout } = useSignOut();
  const { user } = useUser();
  const { navigateToViewProfile } = useProfileNavigation();
  const { hardNavigateToSettingsRoot } = useSettingsNavigation();
  const { hardNavigateToHelp } = useMainNavigation();

  const handlePopoverOptionClick = (key: AccountPopoverOptionKey) => {
    switch (key) {
      case "profile":
        navigateToViewProfile(user?.username);
        break;
      case "support":
        hardNavigateToHelp();
        break;
      case "settings":
        hardNavigateToSettingsRoot();
        break;
      case "logout":
        handleLogout();
        break;
      default:
        console.warn("Opção não reconhecida no popover da conta:", key);
    }

    onPopoverClose();
  };

  return {
    handlePopoverOptionClick,
  };
};
