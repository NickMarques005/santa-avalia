import AppPaths from "@/resources/paths/appPaths";
import { GenericNavigateOptions } from "../useGenericNavigation";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useAppNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToAppRoot: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AppPaths.ROOT, options, task),
        hardNavigateToAppRoot: (task?: Promise<any>) =>
            navigateWithProgress(AppPaths.ROOT, { reload: true }, task),

        navigateToDesktop: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AppPaths.DESKTOP, options, task),
        hardNavigateToDesktop: (task?: Promise<any>) =>
            navigateWithProgress(AppPaths.DESKTOP, { reload: true }, task),

        navigateToFormBuilder: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AppPaths.FORM_BUILDER, options, task),

        navigateToEvaluations: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AppPaths.EVALUATIONS, options, task),

        navigateToSettings: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AppPaths.SETTINGS, options, task),
    };
};
