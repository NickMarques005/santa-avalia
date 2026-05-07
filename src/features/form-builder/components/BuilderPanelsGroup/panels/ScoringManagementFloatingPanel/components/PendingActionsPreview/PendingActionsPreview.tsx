import React from "react";
import clsx from "clsx";
import styles from "./PendingActionsPreview.module.scss";
import { PendingActionsPreviewProps } from "./types";
import { SCORING_MANAGEMENT_PENDING_ACTION_LABELS } from "@/features/form-builder/constants/scoring-management-pending-actions";
import { LuX } from "react-icons/lu";

const PendingActionsPreview: React.FC<PendingActionsPreviewProps> = ({
  actions,
  onRemove,
  className,
}) => {
  if (actions.length === 0) return null;
  return (
    <div className={clsx(styles.container, className)}>
      <div className={styles.actionsList}>
        {actions.map((action, index) => {
          const config = SCORING_MANAGEMENT_PENDING_ACTION_LABELS[action];
          return (
            <div key={`${action}-${index}`} className={styles.actionItem}>
              {config.icon && <config.icon size={14} color="currentColor" />}
              <span className={styles.actionLabel}>{config.label}</span>

              {onRemove && (
                <button
                  className={styles.removeButton}
                  onClick={() => onRemove(action)}
                  aria-label={`Remover ação: ${config.label}`}
                >
                  <LuX size={13} color="currentColor" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PendingActionsPreview;
