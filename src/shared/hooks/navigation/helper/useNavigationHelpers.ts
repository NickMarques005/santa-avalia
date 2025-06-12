import { GenericNavigateParams, useGenericNavigation } from "../useGenericNavigation";
import { useNavigationProgress } from "@/app/providers/navigation/NavigationProgressProbider";


export const useNavigationHelpers = () => {
    const { navigateTo, hardNavigateTo } = useGenericNavigation();
    const { startLoading, stopLoading } = useNavigationProgress();

    const executeWithProgress = async (task: Promise<any>) => {
        startLoading();
        try {
            await task;
        } finally {
            stopLoading();
        }
    };

    const navigateWithProgress = async (params: GenericNavigateParams) => {
        startLoading();
        try {
            navigateTo(params);
        } finally {
            stopLoading();
        }
    };

    const navigateWithTaskAndProgress = async (
        params: GenericNavigateParams & { task: Promise<any> }
    ) => {
        startLoading();
        try {
            await params.task;
            navigateTo(params);
        } finally {
            stopLoading();
        }
    };

    return {
        navigateTo,
        hardNavigateTo,
        executeWithProgress,
        navigateWithProgress,
        navigateWithTaskAndProgress
    };
};
