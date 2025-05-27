import { UserMainOptionKey } from "@/resources/options/UserMainOptions";
import { useDesktopNavigation } from "../navigation/nav-types/useDesktopNavigation";

interface UseUserOptionsParams {
    logout: () => void;
    onUserModalClose: () => void;
}

export const useUserOptionHandler = ({
    logout,
    onUserModalClose
}: UseUserOptionsParams) => {
    const { navigateToDesktopRoot } = useDesktopNavigation();
    const { navigateToEventsMyEvents } = useDesktopNavigation();

    const handleOptionClick = (key: UserMainOptionKey) => {
        switch (key) {
            case "desktop":
                console.log("Ir para área de trabalho");
                navigateToDesktopRoot();
                break;
            case "my-events":
                navigateToEventsMyEvents();
                break;
            case "settings":
                console.log("Abrir configurações");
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
        handleOptionClick
    }
}