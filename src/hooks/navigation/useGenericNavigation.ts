import { useNavigate } from "react-router-dom";
import { shouldReplaceNavigation } from "./functions/handleReplaceNavigation";

export type GenericNavigateOptions = {
    replace?: boolean;
    reload?: boolean;
    state?: Record<string, unknown>;
};

export const useGenericNavigation = () => {
    const navigate = useNavigate();

    const navigateTo = (path: string, options: GenericNavigateOptions = {}) => {
        const { reload = false, state } = options;

        if (reload) {
            window.location.href = path;
            return;
        }

        const currentPath = location.pathname;

        const replace = options.replace ?? shouldReplaceNavigation(currentPath, path);

        navigate(path, { replace, state });
        //Seta o usuário no topo da página: window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const hardNavigateTo = (path: string) => {
        window.location.href = path;
    };

    return { navigateTo, hardNavigateTo };
};
