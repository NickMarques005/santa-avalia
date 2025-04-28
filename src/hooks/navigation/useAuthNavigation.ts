import AuthPaths from "@/resources/paths/authPaths";
import { useNavigate } from "react-router-dom";

export const useAuthNavigation = () => {
    const authRoutes = {
        sign_in_route: AuthPaths.SIGNIN,
        sign_up_route: AuthPaths.SIGNUP,
        verify_account_success: AuthPaths.VERIFY_ACCOUNT_SUCCESS
    };

    const navigate = useNavigate();

    const navigateToSignIn = () => {
        navigate(authRoutes.sign_in_route, { replace: true });
    }

    const navigateToSignUp = () => {
        navigate(authRoutes.sign_up_route, { replace: true });
    }

    const navigateToVerifyAccountSuccess = () => {
        navigate(authRoutes.verify_account_success, { replace: true });
    }

    return {
        navigateToSignIn,
        navigateToSignUp,
        navigateToVerifyAccountSuccess
    };
}