import { useNavigate } from "react-router-dom";
import AppPaths from "@/resources/paths/appPaths";

export const useAppNavigation = () => {
    const navigate = useNavigate();

    const navigateToAppRoot = () => {
        navigate(AppPaths.ROOT, { replace: true });
    };

    const navigateToDesktop = () => {
        navigate(AppPaths.DESKTOP, { replace: true });
    };

    const navigateToFormBuilder = () => {
        navigate(AppPaths.FORM_BUILDER, { replace: true });
    };

    const navigateToEvaluations = () => {
        navigate(AppPaths.EVALUATIONS, { replace: true });
    };

    const navigateToSettings = () => {
        navigate(AppPaths.SETTINGS, { replace: true });
    };

    return {
        navigateToAppRoot,
        navigateToDesktop,
        navigateToFormBuilder,
        navigateToEvaluations,
        navigateToSettings
    };
};