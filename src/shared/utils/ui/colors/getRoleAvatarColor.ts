import { UserRole } from "@/shared/types/auth/userRole.types";

/**
 * Retorna uma cor hexadecimal associada ao papel do usuário.
 */
export const getRoleAvatarColor = (role: UserRole) => {
    switch (role) {
        case "administrador":
            return "#3750ac";
        case "avaliador":
            return "#ba5c5c";
        case "gerente":
            return "#aa3850";
        default:
            return "#c5c5c5";
    }
};
