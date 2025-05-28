import { RouteObject, Navigate } from "react-router-dom";
import { useUser } from "@/providers/user/UserProvider";
import AuthPaths from "@/resources/paths/authPaths";
import RolePage from "@/pages/authentication/RolePage";
import SignInPage from "@/pages/authentication/SignInPage";
import SignUpPage from "@/pages/authentication/SignUpPage";
import VerifyAccountPage from "@/pages/authentication/verify-account/VerifyAccountPage";
import AccountVerifiedPage from "@/pages/authentication/verify-account/AccountVerifiedPage";
import ProtectedAuthRoute from "../protected/ProtectedAuthRoute";

export const useAuthRoutes = (): RouteObject[] => {

    // Usuário não autenticado - registra rotas de auth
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
                    <SignUpPage />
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
    ];
};
