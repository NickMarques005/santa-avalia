import { GenericNavigateOptions, useGenericNavigation } from "../useGenericNavigation";

export const useTaskNavigationWrapper = () => {
    const { navigateTo } = useGenericNavigation();

    const navigateWithTask = async (
        path: string,
        options?: GenericNavigateOptions,
        task?: Promise<any>
    ) => {
        try {
            if (task) {
                await task;
            } else {
                // Fallback para garantir que o usuário veja o loading
                await new Promise((res) => setTimeout(res, 1500));
            }

            navigateTo(path, options);
        } catch (error) {
            console.error("Navigation task failed:", error);
            throw error;
        }
    };

    return { navigateWithTask };
};
