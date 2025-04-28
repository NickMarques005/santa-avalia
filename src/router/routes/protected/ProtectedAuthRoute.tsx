import { Navigate, useLocation } from "react-router-dom";
import { useUserRole } from "@providers/auth/UserRoleProvider";
import { JSX } from "react";
import AuthPaths from "@/resources/paths/authPaths";

const ProtectedAuthRoute = ({ children }: { children: JSX.Element }) => {
    const { userRole } = useUserRole();
    const location = useLocation();

    console.log("User Role: ", userRole);

    if (!userRole) {
        return <Navigate to={AuthPaths.ROLE_SELECTION} state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedAuthRoute;