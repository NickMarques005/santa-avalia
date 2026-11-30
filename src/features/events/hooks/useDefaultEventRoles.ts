import { useCallback } from "react";
import { EventRolePermissionsMap } from "@/shared/types/event/event.permissions.types";
import { DefaultEventRolePermissions } from "@/features/events/constants/defaultEventRolePermissions";

export function useDefaultEventRoles() {
  const getDefaults = useCallback((): EventRolePermissionsMap => {
    return JSON.parse(JSON.stringify(DefaultEventRolePermissions)) as EventRolePermissionsMap;
  }, []);

  return {
    getDefaults,
  };
}