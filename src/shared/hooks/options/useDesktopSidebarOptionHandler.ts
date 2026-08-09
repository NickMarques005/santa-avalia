import { DesktopSidebarMenuKey } from "@/shared/types/components/sidebar.types";

interface UseDesktopSidebarOptionHandlerParams {
    handleNotifications: () => void;
    handleAccount: () => void;
    handleAppMenu: () => void;
}

export const useDesktopSidebarOptionHandler = ({
    handleNotifications,
    handleAccount,
    handleAppMenu
}: UseDesktopSidebarOptionHandlerParams) => {

    const handleOptionClick = (key: DesktopSidebarMenuKey) => {
        switch (key) {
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