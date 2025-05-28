import AuthPaths from "@/resources/paths/authPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useAuthNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToSignIn: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.SIGNIN, ...params }),

        hardNavigateToSignIn: (params: { task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.SIGNIN, options: { reload: true }, ...params }),

        navigateToSignUp: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.SIGNUP, ...params }),

        hardNavigateToSignUp: (params: { task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.SIGNUP, options: { reload: true }, ...params }),

        navigateToVerifyAccountSuccess: (params: { options?: any; task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.VERIFY_ACCOUNT_SUCCESS, ...params }),

        hardNavigateToVerifyAccountSuccess: (params: { task?: Promise<any>; onSuccess?: () => void } = {}) =>
            navigateWithProgress({ path: AuthPaths.VERIFY_ACCOUNT_SUCCESS, options: { reload: true }, ...params }),
    };
};
