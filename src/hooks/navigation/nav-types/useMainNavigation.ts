import MainPaths from "@/resources/paths/mainPaths";
import { useNavigationHelpers } from "../helper/useNavigationHelpers";

export const useMainNavigation = () => {
    const { navigateWithProgress } = useNavigationHelpers();

    return {
        navigateToMainRoot: (params = {}) =>
            navigateWithProgress({ path: MainPaths.ROOT, ...params }),

        hardNavigateToMainRoot: (params = {}) =>
            navigateWithProgress({ path: MainPaths.ROOT, options: { reload: true }, ...params }),

        navigateToEvents: (params = {}) =>
            navigateWithProgress({ path: MainPaths.EVENTS, ...params }),

        navigateToHelp: (params = {}) =>
            navigateWithProgress({ path: MainPaths.HELP, ...params }),

        navigateToAbout: (params = {}) =>
            navigateWithProgress({ path: MainPaths.ABOUT, ...params }),
    };
};
