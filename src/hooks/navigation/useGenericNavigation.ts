import { useNavigate } from "react-router-dom";
import { shouldReplaceNavigation } from "./functions/handleReplaceNavigation";
export interface GenericNavigateParams {
    path: string;
    options?: {
        replace?: boolean;
        reload?: boolean;
        state?: Record<string, unknown>;
    };
}

export const useGenericNavigation = () => {
    const navigate = useNavigate();

    const navigateTo = ({ path, options = {} }: GenericNavigateParams) => {
        const { reload = false, state } = options;
        const currentPath = location.pathname;
        const replace = options.replace ?? shouldReplaceNavigation(currentPath, path);

        if (reload) {
            window.location.href = path;
            return;
        }

        navigate(path, { replace, state });
    };

    const hardNavigateTo = (path: string) => {
        window.location.href = path;
    };

    return { 
        navigateTo, 
        hardNavigateTo 
    };
};
