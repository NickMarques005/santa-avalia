import { useMemo } from "react";
import { APP_ROLE_KEYS, ROLE_LABELS } from "@/shared/types/auth/userRole.types";
import { RoleDef } from "@/shared/components/controls/toggle/group/RoleToggleGroup/types";
import { IconType } from "react-icons";
import {
  RiFileCheckLine,
  RiShieldUserLine,
  RiUserSettingsLine,
} from "react-icons/ri";

export function useEventRolePermissionDefs() {
  return useMemo<RoleDef[]>(() => {
    const colorMap: Record<string, string> = {
      administrador: "#2563eb",
      gerente: "#dc2626",
      avaliador: "#f97316",
    };

    const iconMap: Record<string, IconType> = {
      administrador: RiShieldUserLine,
      gerente: RiUserSettingsLine,
      avaliador: RiFileCheckLine,
    };

    return APP_ROLE_KEYS.map((role) => ({
      key: role,
      label: ROLE_LABELS[role] ?? role,
      color: colorMap[role] ?? "#6b7280",
      icon: iconMap[role],
    }));
  }, []);
}
