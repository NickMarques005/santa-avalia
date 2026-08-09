import { AppSidebarMenuKey } from "@/shared/types/components/sidebar.types";

interface UseAppSidebarOptionHandlerParams {
  handleNotifications: () => void;
  handleAccount: () => void;
  handlePublicMenu: () => void;
}

export const useAppSidebarOptionHandler = ({
  handleNotifications,
  handleAccount,
  handlePublicMenu
}: UseAppSidebarOptionHandlerParams) => {
  const handleOptionClick = (key: AppSidebarMenuKey) => {
    switch (key) {
      case "notifications":
        handleNotifications();
        break;
      case "account":
        handleAccount();
        break;
      case "public":
        handlePublicMenu();
        break;
      default:
        console.warn("Opção do sidebar não reconhecida:", key);
    }
  };

  return {
    handleOptionClick,
  };
};

export default useAppSidebarOptionHandler;