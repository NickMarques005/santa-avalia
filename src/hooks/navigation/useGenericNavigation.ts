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

export interface GenericNavigation {
    navigateTo: (params: GenericNavigateParams) => void;
    hardNavigateTo: (params: { path: string }) => void;
}

export const useGenericNavigation = (): GenericNavigation => {
    const navigate = useNavigate();

    const navigateTo = ({ path, options = {} }: GenericNavigateParams) => {
        const { reload = false, state } = options;

        if (reload) {
            window.location.href = path;
            return;
        }

        const currentPath = location.pathname;
        const replace = options.replace ?? shouldReplaceNavigation(currentPath, path);

        navigate(path, { replace, state });
    };

    const hardNavigateTo = ({ path }: { path: string }) => {
        window.location.href = path;
    };

    return { navigateTo, hardNavigateTo };
};
