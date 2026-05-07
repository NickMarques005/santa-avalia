import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useCallback } from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import FormControlRow from "@/shared/components/composition/row/CustomControlRow";
import RoleToggleGroup from "@/shared/components/controls/toggle/group/RoleToggleGroup";
import styles from "./SettingRolesGroup.module.scss";
import { FaLock } from "react-icons/fa6";
import { EventPermissionKey } from "@/shared/types/features/event/event.permissions.types";
import {
  isEditableRole,
  isEvaluatorRole,
} from "@/shared/utils/permissions/eventOrganizerPermissions";
import {
  EVALUATOR_ALLOWED_PERMS,
  EVENT_ROLE_PERMISSION_DEFINITIONS,
} from "@/shared/constants/permissions/eventRolePermissions";
import { EventRole } from "@/shared/types/features/event/event.structure.types";
import { useEventRolePermissionDefs } from "@/shared/hooks/event/useEventRolePermissionsDefs";
import { useSettingsEventRolesForm } from "@/shared/hooks/event/useEventRolesForm";

const SettingRolesGroup: React.FC = () => {
  const roleDefs = useEventRolePermissionDefs();
  const { valueFor, togglePermission, restoreDefaultsToForm } =
    useSettingsEventRolesForm();

  const onToggle = useCallback(
    (permKey: EventPermissionKey, role: EventRole) => {
      if (!isEditableRole(role) && !isEvaluatorRole(role)) return;

      if (isEvaluatorRole(role) && !EVALUATOR_ALLOWED_PERMS.has(permKey))
        return;

      togglePermission(permKey, role);
    },
    [togglePermission],
  );

  return (
    <ContentGroup title="Permissões" groupIcon={<FaLock size={18} />}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerTitle}>Permissões por cargo</div>
            <div className={styles.headerSubtitle}>
              Administrador e Gerente podem ser configurados. Organizadores têm
              controle total no evento.
            </div>
          </div>

          <div className={styles.headerRight}>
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
          {EVENT_ROLE_PERMISSION_DEFINITIONS.map((p) => (
            <FormControlRow
              key={p.key}
              id={`perm-${p.key}`}
              label={p.label}
              control={
                <RoleToggleGroup
                  roles={roleDefs}
                  valueForRole={(role) =>
                    valueFor(p.key as EventPermissionKey, role)
                  }
                  onToggleRole={(role) =>
                    onToggle(p.key as EventPermissionKey, role)
                  }
                  isRoleDisabled={(role) => {
                    if (!isEditableRole(role) && !isEvaluatorRole(role))
                      return true;
                    if (
                      isEvaluatorRole(role) &&
                      !EVALUATOR_ALLOWED_PERMS.has(p.key as EventPermissionKey)
                    )
                      return true;
                    return false;
                  }}
                  ariaLabelPrefix={`Permissão ${p.label} para`}
                  compact
                />
              }
              compact
            />
          ))}
        </div>

        <div className={styles.footerActions}>
          <Button onClick={restoreDefaultsToForm}>
            {"Restaurar padrões do evento"}
          </Button>
        </div>
      </div>
    </ContentGroup>
  );
};

export default SettingRolesGroup;
