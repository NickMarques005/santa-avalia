import { useUser } from "@/providers/user/UserProvider";
import AuthPaths from "@/resources/paths/authPaths";
import ErrorPaths from "@/resources/paths/errorPaths";
import { UserRole } from "@/types/auth/UserRoleTypes";
import { checkIfSessionCookieExists } from "@/utils/cookies/checkSessionCookies";
import { Navigate } from "react-router-dom";

interface ProtectedUserRouteProps {
    children: React.ReactNode;
    requiredRoles?: UserRole[];
}

export const ProtectedUserRoute = ({ children, requiredRoles }: ProtectedUserRouteProps) => {
    const { user, userLoading } = useUser();
    const sessionCookieExists = checkIfSessionCookieExists();

    if (!user && !userLoading && !sessionCookieExists) {
        window.location.href = AuthPaths.SIGNIN;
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