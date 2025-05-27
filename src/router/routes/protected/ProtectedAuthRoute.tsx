import { Navigate, useLocation } from "react-router-dom";
import { useUserRole } from "@providers/auth/UserRoleProvider";
import { JSX } from "react";
import AuthPaths from "@/resources/paths/authPaths";
import AppPaths from "@/resources/paths/appPaths";
import { checkIfSessionCookieExists } from "@/utils/cookies/checkSessionCookies";

const ProtectedAuthRoute = ({ children }: { children: JSX.Element }) => {
    const { userRole } = useUserRole();
    const location = useLocation();
    const sessionCookieExists = checkIfSessionCookieExists();

    if(!sessionCookieExists)
    {
        return <Navigate to={AppPaths.DESKTOP} state={{ from: location }} replace/>
    }

    if (!userRole) {
        return <Navigate to={AuthPaths.ROLE_SELECTION} state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedAuthRoute;