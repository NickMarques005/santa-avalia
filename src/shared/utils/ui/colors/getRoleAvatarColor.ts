import { UserRole } from "@/shared/types/auth/userRole.types";
import { EventRole } from "@/shared/types/features/event/event.structure.types";

/**
 * Retorna uma cor hexadecimal associada ao papel do usuário.
 */
export const getRoleAvatarColor = (role: UserRole | EventRole) => {
    switch (role) {
        case "administrador":
            return "#3750ac";
        case "avaliador":
            return "#ba5c5c";
        case "gerente":
            return "#aa3850";
        case "organizador":
            return "#7e38aa";
        default:
            return "#c5c5c5";
    }
};
