import { GenericNavigateOptions } from "../useGenericNavigation";
import AuthPaths from "@/resources/paths/authPaths";
import { useProgressNavigationWrapper } from "../wrapper/useProgressNavigationWrapper";

export const useAuthNavigation = () => {
    const { navigateWithProgress } = useProgressNavigationWrapper();

    return {
        navigateToSignIn: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.SIGNIN, options, task),
        
        hardNavigateToSignIn: (task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.SIGNIN, { reload: true }, task),

        navigateToSignUp: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.SIGNUP, options, task),
        
        hardNavigateToSignUp: (task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.SIGNUP, { reload: true }, task),

        navigateToVerifyAccountSuccess: (options?: GenericNavigateOptions, task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.VERIFY_ACCOUNT_SUCCESS, options, task),
        
        hardNavigateToVerifyAccountSuccess: (task?: Promise<any>) =>
            navigateWithProgress(AuthPaths.VERIFY_ACCOUNT_SUCCESS, { reload: true }, task),
    };
};
