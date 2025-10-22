// @/shared/hooks/events/useEventRolesForm.ts
import { useCallback, useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { EventRolePermissionsMap } from "@/shared/types/features/event/event.permissions.types";
import { useDefaultEventRoles } from "./useDefaultEventRoles";

interface UseSettingsEventRolesFormOptions {
  fieldPath?: string;
  applyDefaultsOnMount?: boolean;
}

export function useSettingsEventRolesForm(options: UseSettingsEventRolesFormOptions = {}) {
  const { fieldPath = "settings.roles", applyDefaultsOnMount = true } = options;

  const { getValues, setValue } = useFormContext();
  const rolesState = useWatch({
    name: fieldPath,
    defaultValue: undefined,
  }) as EventRolePermissionsMap | undefined;

  const { getDefaults, restoreDefaults } = useDefaultEventRoles();

  // Aplicação de valores default no início da montagem
  useEffect(() => {
    if (!applyDefaultsOnMount) return;

    const current = getValues(fieldPath);
    const isEmpty =
      !current ||
      (typeof current === "object" && Object.keys(current).length === 0);

    if (isEmpty) {
      setValue(fieldPath, getDefaults(), {
        shouldDirty: false,
        shouldValidate: false,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const valueFor = useCallback(
    (permKey: string, roleKey: string) => {
      return !!rolesState?.[roleKey as keyof EventRolePermissionsMap]?.[
        permKey
      ];
    },
    [rolesState]
  );

  const togglePermission = useCallback(
    (permKey: string, roleKey: string) => {
      const currentRoles = (getValues(fieldPath) || {}) as Record<
        string,
        Record<string, boolean> | undefined
      >;
      const current = !!currentRoles?.[roleKey]?.[permKey];
      const next = {
        ...currentRoles,
        [roleKey]: {
          ...(currentRoles?.[roleKey] || {}),
          [permKey]: !current,
        },
      } as EventRolePermissionsMap;
      setValue(fieldPath, next, { shouldDirty: true, shouldValidate: true });
    },
    [fieldPath, getValues, setValue]
  );

  const restoreDefaultsToForm = useCallback(() => {
    setValue(fieldPath, restoreDefaults(), {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [fieldPath, restoreDefaults, setValue]);

  return {
    rolesState,
    valueFor,
    togglePermission,
    restoreDefaultsToForm,
  };
}
