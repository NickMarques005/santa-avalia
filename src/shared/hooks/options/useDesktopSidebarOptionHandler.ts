import { DesktopSidebarMenuKey } from "@/shared/types/components/sidebar.types";

interface UseDesktopSidebarOptionHandlerParams {
    handleNotifications: () => void;
    handleChat: () => void;
    handleAccount: () => void;
    handleAppMenu: () => void;
}

export const useDesktopSidebarOptionHandler = ({
    handleChat,
    handleNotifications,
    handleAccount,
    handleAppMenu
}: UseDesktopSidebarOptionHandlerParams) => {

    const handleOptionClick = (key: DesktopSidebarMenuKey) => {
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
                console.log("Opção não reconhecida");
        }
    };

    return {
        handleOptionClick
    }
}