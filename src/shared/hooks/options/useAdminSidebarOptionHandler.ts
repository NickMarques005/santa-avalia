import { AdminSidebarMenuKey } from "@/shared/types/components/sidebar.types";

interface UseAdminSidebarOptionHandlerParams {
  handleChat: () => void;
  handleNotifications: () => void;
  handleAccount: () => void;
  handleAppMenu: () => void;
}

export const useAdminSidebarOptionHandler = ({
  handleChat,
  handleNotifications,
  handleAccount,
  handleAppMenu,
}: UseAdminSidebarOptionHandlerParams) => {
  const handleOptionClick = (key: AdminSidebarMenuKey) => {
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
      case "app":
        handleAppMenu();
        break;
      default:
        console.warn("Opção do sidebar não reconhecida:", key);
    }
  };

  return {
    handleOptionClick,
  };
};

export default useAdminSidebarOptionHandler;