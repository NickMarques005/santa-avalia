import { UserRole } from "@/types/auth/UserRoleTypes";

export interface RoleOption {
    role: UserRole;
    label: string;
    iconName: string;
    optionVariant?: string;
}

export const userRoleOptions: RoleOption[] = [
    {
        role: "avaliador",
        label: "Avaliador",
        iconName: "FaClipboardCheck",
        optionVariant: "role-option-position-up custom-dark-red"
    },
    {
        role: "administrador",
        label: "Administrador",
        iconName: "FaUserGear",
        optionVariant: "role-option-position-down custom-dark-red"
    },
    {
        role: "gerente",
        label: "Gerente",
        iconName: "FaUserTie",
        optionVariant: "role-option-position-up custom-dark-red"
    }
];