import React, { useCallback } from "react";
import FormControlRow from "@/shared/components/form/FormControlRow";
import RoleToggleGroup from "@/shared/components/toggle/group/RoleToggleGroup";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import styles from "../SettingsViews.module.scss"
import roleStyles from "./SettingsRolesView.module.scss";
import { useEventRolePermissionDefs } from "@/shared/hooks/event/useEventRolePermissionsDefs";
import { useSettingsEventRolesForm } from "@/shared/hooks/event/useEventRolesForm";
import { EVALUATOR_ALLOWED_PERMS, EVENT_ROLE_PERMISSION_DEFINITIONS, PermissionKey } from "@/shared/constants/permissions/eventRolePermissions";
import { EventRole } from "@/shared/types/features/event/event.structure.types";
import { isEditableRole } from "@/shared/utils/permissions/eventOrganizerPermissions";

const SettingsRolesView: React.FC = () => {
  const roleDefs = useEventRolePermissionDefs();
  const { valueFor, togglePermission, restoreDefaultsToForm } = useSettingsEventRolesForm({
    fieldPath: "roles",
    applyDefaultsOnMount: true,
  });

  const onToggle = useCallback(
    (permKey: PermissionKey, role: EventRole) => {
      // somente se for cargo editável (administrador/gerente) ou avaliador (avaliador)
      if (!isEditableRole(role) && role !== "avaliador") return;

      // se for avaliador, checar permissões permitidas para avaliadores
      if (role === "avaliador" && !EVALUATOR_ALLOWED_PERMS.has(permKey)) return;

      togglePermission(permKey, role);
    },
    [togglePermission]
  );

  return (
    <div className={styles.viewContent}>
      <div className={roleStyles.container}>
        <div className={roleStyles.explanationControl}>
          <div className={roleStyles.controlRight}>
            {roleDefs.map((rd) => (
              <div key={rd.key} className={roleStyles.legendItem} title={rd.label}>
                <div className={roleStyles.legendColor} style={{ background: rd.color }} />
                <div className={roleStyles.legendLabel}>{rd.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={roleStyles.permissionsList}>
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
                    if (!isEditableRole(role as EventRole) && (role as EventRole) !== "avaliador") {
                      return true;
                    }
                    if ((role as EventRole) === "avaliador" && !EVALUATOR_ALLOWED_PERMS.has(permission.key)) {
                      return true;
                    }
                    return false;
                  }}
                  ariaLabelPrefix={`Permissão ${permission.label} para`}
                  compact
                />
              }
              compact
              hasDivider
            />
          ))}
        </div>

        <div className={roleStyles.footerActions}>
          <SecondaryButton
            variant="simple"
            onClick={restoreDefaultsToForm}
            text="Restaurar padrões do evento"
          />
        </div>
      </div>
    </div>
  );
};

export default SettingsRolesView;