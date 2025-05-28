import { useUser } from "@/providers/user/UserProvider";
import AuthPaths from "@/resources/paths/authPaths";
import ErrorPaths from "@/resources/paths/errorPaths";
import { UserRole } from "@/types/auth/UserRoleTypes";
import { Navigate, useLocation } from "react-router-dom";

interface ProtectedUserRouteProps {
    children: React.ReactNode;
    requiredRoles?: UserRole[];
}

export const ProtectedUserRoute = ({ children, requiredRoles }: ProtectedUserRouteProps) => {
    const { user, userLoading } = useUser();
    const location = useLocation();

    if (!user && !userLoading) {
        <Navigate to={AuthPaths.SIGNIN} state={{ from: location }} replace />;
        return null;
    }

    // Se o usuário estiver autenticado, mas não tiver o papel necessário
    if (user && requiredRoles && !requiredRoles.includes(user.role)) {
        return <Navigate to={ErrorPaths.ERROR_ROOT} replace />; // Redireciona para página de acesso negado
    }

    if(userLoading)
    {
        return null;
    }

    return <>{children}</>;
};