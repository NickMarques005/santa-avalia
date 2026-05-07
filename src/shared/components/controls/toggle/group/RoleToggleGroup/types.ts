import { AppRoles } from "@/shared/types/auth/userRole.types";
import { IconType } from "react-icons";
export type RoleKey = AppRoles;

export interface RoleDef {
  key: RoleKey;
  label: string;
  color?: string; // cor principal para estado ativo
  icon?: IconType;
  short?: string; // fallback texto curto (não usado se iconName presente)
}

export interface RoleToggleGroupProps {
  roles: RoleDef[];
  valueForRole: (role: RoleKey) => boolean; // consulta se está ativo para o role
  onToggleRole: (role: RoleKey) => void; // handler toggle
  ariaLabelPrefix?: string;
  compact?: boolean;
  isRoleDisabled?: (role: RoleKey) => boolean;
}