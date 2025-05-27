import { GenericNavigateOptions } from "../useGenericNavigation";
import MainPaths from "@/resources/paths/mainPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useMainNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToMainRoot: (options?: GenericNavigateOptions, task?: Promise<any>) => 
            navigateWithProgress(MainPaths.ROOT, options, task),

        hardNavigateToMainRoot: (task?: Promise<any>) => 
            navigateWithProgress(MainPaths.ROOT, { reload: true }, task),

        navigateToEvents: (options?: GenericNavigateOptions, task?: Promise<any>) => 
            navigateWithProgress(MainPaths.EVENTS, options, task),

        navigateToHelp: (options?: GenericNavigateOptions, task?: Promise<any>) => 
            navigateWithProgress(MainPaths.HELP, options, task),

        navigateToAbout: (options?: GenericNavigateOptions, task?: Promise<any>) => 
            navigateWithProgress(MainPaths.ABOUT, options, task),
    };
};
