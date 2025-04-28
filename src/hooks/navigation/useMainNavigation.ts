// hooks/useMainNavigation.ts
import { useNavigate } from "react-router-dom";
import MainPaths from "@/resources/paths/mainPaths";

export const useMainNavigation = () => {
    const navigate = useNavigate();

    const navigateToMainRoot = () => {
        navigate(MainPaths.ROOT, { replace: true });
    };

    const navigateToEvents = () => {
        navigate(MainPaths.EVENTS, { replace: true });
    };

    const navigateToHelp = () => {
        navigate(MainPaths.HELP, { replace: true });
    };

    const navigateToAbout = () => {
        navigate(MainPaths.ABOUT, { replace: true });
    };

    return {
        navigateToMainRoot,
        navigateToEvents,
        navigateToHelp,
        navigateToAbout
    };
};
