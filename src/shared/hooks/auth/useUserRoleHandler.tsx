import { useRedirect } from "../navigation/redirects/useRedirect";
import { useUserRole } from "@/app/providers/auth/UserRoleProvider";
import { UserRole } from "@shared/types/auth/userRole"

export const useUserRoleHandler = () => {
    const { handleUserRole } = useUserRole();
    const { redirectToPreviousRoute } = useRedirect();

    const handleSelectRole = (role: UserRole) => {
        console.log("Papel selecionado: ", role);
        handleUserRole(role);
        redirectToPreviousRoute();
    }

    return {
        handleSelectRole
    }
}