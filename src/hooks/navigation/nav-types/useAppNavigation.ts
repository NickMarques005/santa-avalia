import AppPaths from "@/resources/paths/appPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useAppNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToAppRoot: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.ROOT, ...params }),

        hardNavigateToAppRoot: (params: { task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.ROOT, options: { reload: true }, ...params }),

        navigateToDesktop: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.DESKTOP, ...params }),

        hardNavigateToDesktop: (params: { task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.DESKTOP, options: { reload: true }, ...params }),

        navigateToFormBuilder: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.FORM_BUILDER, ...params }),

        navigateToEvaluations: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.EVALUATIONS, ...params }),

        navigateToSettings: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AppPaths.SETTINGS, ...params }),
    };
};
