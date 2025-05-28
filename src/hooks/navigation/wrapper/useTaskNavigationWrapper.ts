import { useGenericNavigation, GenericNavigateParams } from "../useGenericNavigation";

export interface TaskNavigateParams extends GenericNavigateParams {
    task?: Promise<any>;
    onSuccess?: () => void;
}

export interface TaskNavigation {
    navigateWithTask: (params: TaskNavigateParams) => Promise<void>;
}

export const useTaskNavigationWrapper = (): TaskNavigation => {
    const { navigateTo } = useGenericNavigation();

    const navigateWithTask = async ({
        path,
        options,
        task,
        onSuccess,
    }: TaskNavigateParams) => {
        try {
            if (task) {
                await task;
            } else {
                await new Promise((res) => setTimeout(res, 700));
            }

            navigateTo({ path, options });

            onSuccess?.();
        } catch (error) {
            console.error("Navigation task failed:", error);
            throw error;
        }
    };

    return { navigateWithTask };
};
