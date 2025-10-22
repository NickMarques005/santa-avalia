import { Navigate, useLocation } from "react-router-dom";
import { JSX } from "react";
import { AuthPaths } from "@/shared/constants/paths/authPaths";
import { useUserRole } from "@/app/contexts/global/auth/UserRoleContext";

const ProtectedAuthRoute = ({ children }: { children: JSX.Element }) => {
    const { userRole } = useUserRole();
    const location = useLocation();

    if (!userRole) {
        return <Navigate to={AuthPaths.ROLE_SELECTION} state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedAuthRoute;