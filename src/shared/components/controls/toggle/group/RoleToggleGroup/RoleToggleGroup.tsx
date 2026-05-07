import React from "react";
import clsx from "clsx";
import styles from "./RoleToggleGroup.module.scss";
import { RoleToggleGroupProps } from "./types";
import { FaCheck } from "react-icons/fa6";

const RoleToggleGroup: React.FC<RoleToggleGroupProps> = ({
  roles,
  valueForRole,
  onToggleRole,
  ariaLabelPrefix = "",
  compact = false,
  isRoleDisabled,
}) => {
  return (
    <div className={clsx(styles.group, compact && styles.compact)}>
      {roles.map((r) => {
        const active = !!valueForRole(r.key);
        const disabled = !!isRoleDisabled?.(r.key);
        const Icon = r.icon;

        return (
          <button
            key={r.key}
            type="button"
            className={clsx(
              styles.roleChip,
              active && styles.active,
              disabled && styles.disabled,
            )}
            onClick={() => {
              if (disabled) return;
              onToggleRole(r.key);
            }}
            aria-pressed={active}
            aria-disabled={disabled}
            aria-label={`${ariaLabelPrefix} ${r.label}`}
            title={r.label}
            style={
              r.color
                ? {
                    borderColor: r.color,
                  }
                : undefined
            }
            disabled={disabled}
          >
            <div
              className={styles.roleInner}
              style={
                active && r.color
                  ? {
                      background: r.color,
                    }
                  : undefined
              }
            >
              {Icon ? (
                <div className={styles.iconWrap}>
                  {Icon && (
                    <Icon size={16} color={active ? "white" : "#666"} />
                  )}
                </div>
              ) : (
                <span className={styles.roleText}>{r.short ?? r.label}</span>
              )}

              {active && (
                <span className={styles.checkIcon}>
                  <FaCheck size={10} color={r.color} />
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default React.memo(RoleToggleGroup);
