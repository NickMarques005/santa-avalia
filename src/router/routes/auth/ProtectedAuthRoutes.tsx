import { Navigate, useLocation } from "react-router-dom";
import { useUserRole } from "@providers/auth/UserRoleProvider";
import { JSX } from "react";

const ProtectedAuthRoutes = ({ children }: { children: JSX.Element }) => {
    const { userRole } = useUserRole();
    const location = useLocation();

    console.log("User Role: ", userRole);

    if (!userRole) {
        return <Navigate to="/auth/quem-é-você" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedAuthRoutes;