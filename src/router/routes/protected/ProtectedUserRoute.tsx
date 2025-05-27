import { useAuthNavigation } from "@/hooks/navigation/nav-types/useAuthNavigation";
import { useUser } from "@/providers/user/UserProvider";
import ErrorPaths from "@/resources/paths/errorPaths";
import { UserRole } from "@/types/auth/UserRoleTypes";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedUserRouteProps {
    children: React.ReactNode;
    requiredRoles?: UserRole[];
}

export const ProtectedUserRoute = ({ children, requiredRoles }: ProtectedUserRouteProps) => {
    const { user, userLoading } = useUser();
    const { navigateToSignIn } = useAuthNavigation();

    useEffect(() => {
        if (!userLoading && !user) {
            navigateToSignIn();
        }
    }, [user, userLoading]);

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