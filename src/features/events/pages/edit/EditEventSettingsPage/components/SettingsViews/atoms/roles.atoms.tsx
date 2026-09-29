import React, { useCallback } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import RoleToggleGroup from "@/shared/components/controls/toggle/group/RoleToggleGroup";
import EventPermissionPresetSelect from "@/features/events/components/EventPermissionRoleSelect";
import { useEventRolePermissionDefs } from "@/features/events/hooks/useEventRolePermissionsDefs";
import { useSettingsEventRolesForm } from "@/features/events/hooks/useEventRolesForm";
import { EVENT_PERMISSION_PRESET_MAPS } from "@/features/events/constants/eventPermissionPresets";
import {
  EVALUATOR_ALLOWED_PERMS,
  EVENT_ROLE_PERMISSION_DEFINITIONS,
  PermissionKey,
} from "@/features/events/constants/eventRolePermissions";
import { EventRole } from "@/features/events/types/event.structure.types";
import type { EventPermissionPreset } from "@/features/events/types/event.permissions.types";
import { isEditableRole } from "@/shared/utils/permissions/eventOrganizerPermissions";
import styles from "../SettingsAtoms.module.scss";

export const SettingRolesPermissions: React.FC = () => {
  const { control, setValue } = useFormContext();
  const permissionPreset = useWatch({
    name: "permissionPreset",
    defaultValue: "custom" as EventPermissionPreset,
  }) as EventPermissionPreset;
  const isLocked = permissionPreset !== "custom";

  const roleDefs = useEventRolePermissionDefs();
  const { valueFor, togglePermission } = useSettingsEventRolesForm({
    fieldPath: "roles",
    applyDefaultsOnMount: true,
  });

  const handlePresetChange = useCallback(
    (preset: EventPermissionPreset) => {
      setValue("permissionPreset", preset, { shouldDirty: true, shouldValidate: true });
      // preset != custom trava a matriz e passa a ser a fonte da verdade de
      // `roles` (o backend rejeita `roles` manual enquanto o preset salvo não
      // for "custom") — atualiza o preview aqui pra UI refletir o que vai ser
      // persistido. Em "custom" não mexe em `roles`: mantém o que já estava,
      // agora editável a partir dali.
      if (preset !== "custom") {
        setValue("roles", EVENT_PERMISSION_PRESET_MAPS[preset], {
          shouldDirty: true,
          shouldValidate: true,
        });
      }
    },
    [setValue],
  );

  const onToggle = useCallback(
    (permKey: PermissionKey, role: EventRole) => {
      if (isLocked) return;
      if (!isEditableRole(role) && role !== "avaliador") return;
      if (role === "avaliador" && !EVALUATOR_ALLOWED_PERMS.has(permKey)) return;
      togglePermission(permKey, role);
    },
    [isLocked, togglePermission],
  );

  return (
    <div className={styles.container} style={{ padding: "1rem 0" }}>
      <Controller
        control={control}
        name="permissionPreset"
        defaultValue="custom"
        render={({ field }) => (
          <EventPermissionPresetSelect value={field.value} onChange={handlePresetChange} />
        )}
      />

      <div className={styles.explanationControl}>
        <div className={styles.controlRight}>
          {roleDefs.map((rd) => (
            <div key={rd.key} className={styles.legendItem} title={rd.label}>
              <div
                className={styles.legendColor}
                style={{ background: rd.color }}
              />
              <div className={styles.legendLabel}>{rd.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.permissionsList}>
        {EVENT_ROLE_PERMISSION_DEFINITIONS.map((permission) => (
          <FormControlRow
            key={permission.key}
            id={`perm-${permission.key}`}
            label={permission.label}
            control={
              <RoleToggleGroup
                roles={roleDefs}
                valueForRole={(role) => valueFor(permission.key, role)}
                onToggleRole={(role) => onToggle(permission.key, role)}
                isRoleDisabled={(role) => {
                  if (isLocked) return true;
                  if (
                    !isEditableRole(role as EventRole) &&
                    (role as EventRole) !== "avaliador"
                  )
                    return true;
                  if (
                    (role as EventRole) === "avaliador" &&
                    !EVALUATOR_ALLOWED_PERMS.has(permission.key)
                  )
                    return true;
                  return false;
                }}
                ariaLabelPrefix={`Permissão ${permission.label} para`}
              />
            }
            compact
            hasDivider
          />
        ))}
      </div>
    </div>
  );
};