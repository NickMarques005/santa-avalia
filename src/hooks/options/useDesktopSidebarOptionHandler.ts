import { DesktopSidebarMenuKey } from "@/types/components/sidebar";

interface UseDesktopSidebarOptionHandlerParams {
    logout: () => void;
}

export const useDesktopSidebarOptionHandler = ({
    logout
}: UseDesktopSidebarOptionHandlerParams) => {

    const handleOptionClick = (key: DesktopSidebarMenuKey) => {
        switch (key) {
            case "logout":
                logout();
                break;
            default:
                console.log("Opção não reconhecida");
        }
    };

    return {
        handleOptionClick
    }
}