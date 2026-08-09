import React, { useCallback } from "react";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import RoleToggleGroup from "@/shared/components/controls/toggle/group/RoleToggleGroup";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useEventRolePermissionDefs } from "@/features/events/hooks/useEventRolePermissionsDefs";
import { useSettingsEventRolesForm } from "@/features/events/hooks/useEventRolesForm";
import {
  EVALUATOR_ALLOWED_PERMS,
  EVENT_ROLE_PERMISSION_DEFINITIONS,
  PermissionKey,
} from "@/shared/constants/permissions/eventRolePermissions";
import { EventRole } from "@/features/events/types/event.structure.types";
import { isEditableRole } from "@/shared/utils/permissions/eventOrganizerPermissions";
import styles from "../SettingsAtoms.module.scss";

export const SettingRolesPermissions: React.FC = () => {
  const roleDefs = useEventRolePermissionDefs();
  const { valueFor, togglePermission, restoreDefaultsToForm } =
    useSettingsEventRolesForm({
      fieldPath: "roles",
      applyDefaultsOnMount: true,
    });

  const onToggle = useCallback(
    (permKey: PermissionKey, role: EventRole) => {
      if (!isEditableRole(role) && role !== "avaliador") return;
      if (role === "avaliador" && !EVALUATOR_ALLOWED_PERMS.has(permKey)) return;
      togglePermission(permKey, role);
    },
    [togglePermission],
  );

  return (
    <div className={styles.container} style={{ padding: "1rem 0" }}>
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

      <div className={styles.footerActions}>
        <Button
          scheme="neutral"
          variant="outline"
          onClick={restoreDefaultsToForm}
        >
          Restaurar padrões do evento
        </Button>
      </div>
    </div>
  );
};