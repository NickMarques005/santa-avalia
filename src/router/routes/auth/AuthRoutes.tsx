import { Navigate, RouteObject } from "react-router-dom";
import RolePage from "@pages/authentication/RolePage";
import SignInPage from "@/pages/authentication/SignInPage";
import SignUpPage from "@/pages/authentication/SignUpPage";
import AccountVerifiedPage from "@/pages/authentication/verify-account/AccountVerifiedPage";
import VerifyAccountPage from "@/pages/authentication/verify-account/VerifyAccountPage";
import AuthPaths from "@/resources/paths/authPaths";
import ProtectedAuthRoute from "../protected/ProtectedAuthRoute";

const AuthRoutes: RouteObject[] = [
    {
        path: AuthPaths.ROOT,
        element: <Navigate to={AuthPaths.SIGNIN} replace />,
    },
    {
        path: AuthPaths.ROLE_SELECTION,
        element: <RolePage />
        ,
    },
    {
        path: "/auth/quem-e-voce",
        element: <Navigate to={AuthPaths.ROLE_SELECTION} replace />,
    },
    {
        path: AuthPaths.SIGNIN,
        element: (
            <ProtectedAuthRoute>
                <SignInPage />
            </ProtectedAuthRoute>
        ),
    },
    {
        path: AuthPaths.SIGNUP,
        element: (
            <ProtectedAuthRoute>
                <SignUpPage />
            </ProtectedAuthRoute>
        ),
    },
    {
        path: AuthPaths.VERIFY_ACCOUNT,
        element: <VerifyAccountPage />,
    },
    {
        path: AuthPaths.VERIFY_ACCOUNT_SUCCESS,
        element: <AccountVerifiedPage />,
    }
];

export default AuthRoutes;