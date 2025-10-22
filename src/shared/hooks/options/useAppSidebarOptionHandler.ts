import { AppSidebarMenuKey } from "@/shared/types/components/sidebar.types";

interface UseAppSidebarOptionHandlerParams {
  handleChat: () => void;
  handleNotifications: () => void;
  handleAccount: () => void;
  handlePublicMenu: () => void;
}

export const useAppSidebarOptionHandler = ({
  handleChat,
  handleNotifications,
  handleAccount,
  handlePublicMenu
}: UseAppSidebarOptionHandlerParams) => {
  const handleOptionClick = (key: AppSidebarMenuKey) => {
    switch (key) {
      case "chat":
        handleChat();
        break;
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