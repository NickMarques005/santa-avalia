import { DesktopSidebarMenuKey } from "@/types/components/SIdeBarTypes";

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