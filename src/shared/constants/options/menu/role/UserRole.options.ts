import { UserRole } from "@/shared/types/auth/userRole.types";

export interface RoleOption {
    role: UserRole;
    label: string;
    iconName: string;
    colorVariant?: string;
    positionVariant?: string;
}

export const userRoleOptions: RoleOption[] = [
    {
        role: "avaliador",
        label: "Avaliador",
        iconName: "FaClipboardCheck",
        positionVariant: "up",
        colorVariant: "dark-red"
    },
    {
        role: "administrador",
        label: "Administrador",
        iconName: "FaUserGear",
        positionVariant: "down",
        colorVariant: "dark-red"
    },
    {
        role: "gerente",
        label: "Gerente",
        iconName: "FaUserTie",
        positionVariant: "up",
        colorVariant: "dark-red"
    }
];