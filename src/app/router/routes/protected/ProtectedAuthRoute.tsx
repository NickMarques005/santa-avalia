import { Navigate, useLocation } from "react-router-dom";
import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import { JSX } from "react";
import AuthPaths from "@/resources/paths/authPaths";
import { useUser } from "@/app/providers/user/UserProvider";

const ProtectedAuthRoute = ({ children }: { children: JSX.Element }) => {
    const { userRole } = useUserRole();
    const { } = useUser();
    const location = useLocation();

    if (!userRole) {
        return <Navigate to={AuthPaths.ROLE_SELECTION} state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedAuthRoute;