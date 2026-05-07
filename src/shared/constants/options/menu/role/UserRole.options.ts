import { UserRole } from "@/shared/types/auth/userRole.types";
import { IconType } from "react-icons";
import { FaClipboardCheck, FaUserGear, FaUserTie } from "react-icons/fa6";
export interface RoleOption {
  role: UserRole;
  label: string;
  icon: IconType;
  colorVariant?: string;
  positionVariant?: string;
}

export const userRoleOptions: RoleOption[] = [
  {
    role: "avaliador",
    label: "Avaliador",
    icon: FaClipboardCheck,
    positionVariant: "up",
    colorVariant: "dark-red",
  },
  {
    role: "administrador",
    label: "Administrador",
    icon: FaUserGear,
    positionVariant: "down",
    colorVariant: "dark-red",
  },
  {
    role: "gerente",
    label: "Gerente",
    icon: FaUserTie,
    positionVariant: "up",
    colorVariant: "dark-red",
  },
];
