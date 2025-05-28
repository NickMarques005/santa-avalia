import { useNavigationProgress } from "@/providers/navigation/NavigationProgressProbider";
import { useTaskNavigationWrapper, TaskNavigateParams } from "./useTaskNavigationWrapper";

export interface ProgressNavigation {
    navigateWithProgress: (params: TaskNavigateParams) => Promise<void>;
}

export const useProgressNavigationWrapper = (): ProgressNavigation => {
    const { startLoading, stopLoading } = useNavigationProgress();
    const { navigateWithTask } = useTaskNavigationWrapper();

    const navigateWithProgress = async (params: TaskNavigateParams) => {
        startLoading();
        try {
            await navigateWithTask(params);
        } finally {
            stopLoading();
        }
    };

    return { navigateWithProgress };
};
