import { useNavigationProgress } from "@/providers/navigation/NavigationProgressProbider";
import { GenericNavigateOptions } from "../useGenericNavigation";
import { useTaskNavigationWrapper } from "./useTaskNavigationWrapper";

export const useProgressNavigationWrapper = () => {
    const { startLoading, stopLoading } = useNavigationProgress();
    const { navigateWithTask } = useTaskNavigationWrapper();

    const navigateWithProgress = async (
        path: string,
        options?: GenericNavigateOptions,
        task?: Promise<any>
    ) => {
        startLoading();
        try {
            await navigateWithTask(path, options, task);
        } finally {
            stopLoading();
        }
    };

    return { navigateWithProgress };
};
