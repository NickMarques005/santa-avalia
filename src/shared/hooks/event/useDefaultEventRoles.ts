import { useCallback } from "react";
import { EventRolePermissionsMap } from "@/shared/types/features/event/event.permissions.types";
import { DefaultEventRolePermissions } from "@/shared/constants/defaults/events/defaultEventRolePermissions";

export function useDefaultEventRoles() {
  const getDefaults = useCallback((): EventRolePermissionsMap => {
    return JSON.parse(JSON.stringify(DefaultEventRolePermissions)) as EventRolePermissionsMap;
  }, []);

  const restoreDefaults = useCallback((): EventRolePermissionsMap => {
    return getDefaults();
  }, [getDefaults]);

  return {
    getDefaults,
    restoreDefaults,
  };
}