import { RouteObject, Navigate } from "react-router-dom";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import ProtectedAuthRoute from "../protected/ProtectedAuthRoute";
import RolePage from "@/features/auth/pages/RolePage";
import SignInPage from "@/features/auth/pages/SignInPage";
import SignUpPage from "@/features/auth/pages/SignUpPage";
import VerifyAccountPage from "@/features/auth/pages/VerifyAccountPage";
import AccountVerifiedPage from "@/features/auth/pages/AccountVerifiedPage";
import ForgotPasswordPage from "@/features/auth/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/features/auth/pages/ResetPasswordPage/page";

export const useAuthRoutes = (): RouteObject[] => {

    return [
        {
            path: AuthPaths.ROOT,
            element: <Navigate to={AuthPaths.SIGNIN} replace />,
        },
        {
            path: AuthPaths.ROLE_SELECTION,
            element: <RolePage />,
        },
        {
            path: "/auth/quem-e-voce",
            element: <Navigate to={AuthPaths.ROLE_SELECTION} replace />,
        },
        {
            path: AuthPaths.SIGNIN,
            element:
                <ProtectedAuthRoute>
                    <SignInPage />
                </ProtectedAuthRoute>
                ,
        },
        {
            path: AuthPaths.SIGNUP,
            element:
                <ProtectedAuthRoute>
                    <SignUpPage/>
                </ProtectedAuthRoute>
            ,
        },
        {
            path: AuthPaths.VERIFY_ACCOUNT,
            element: <VerifyAccountPage />,
        },
        {
            path: AuthPaths.VERIFY_ACCOUNT_SUCCESS,
            element: <AccountVerifiedPage />,
        },
        {
            path: AuthPaths.FORGOT_PASSWORD,
            element: <ForgotPasswordPage />
        },
        {
            path: AuthPaths.RESET_PASSWORD,
            element: <ResetPasswordPage />
        }
    ];
};
