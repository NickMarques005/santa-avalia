import React from "react";
import clsx from "clsx";
import { TbAlertOctagon, TbAlertTriangle, TbX } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import type { LiveAlert } from "@/features/events/types/event.live.alerts.types";
import styles from "./LiveAlertItem.module.scss";

export interface LiveAlertAction {
  label: string;
  onClick: () => void;
}

interface LiveAlertItemProps {
  alert: LiveAlert;
  action: LiveAlertAction | null;
  // "Projeto A, Projeto B e mais 2" — só para os alertas que trazem os vínculos afetados
  detail: string | null;
  onDismiss: (id: string) => void;
  // compact: linha enxuta do painel da aba Geral (texto limitado); full: card do drawer (texto inteiro, ações embaixo)
  variant?: "compact" | "full";
}

const LiveAlertItem: React.FC<LiveAlertItemProps> = ({ alert, action, detail, onDismiss, variant = "compact" }) => {
  const Icon = alert.severity === "critical" ? TbAlertOctagon : TbAlertTriangle;

  return (
    <div className={clsx(styles.alert, styles[alert.severity], styles[variant])} role="alert">
      <span className={styles.icon} aria-hidden="true">
        <Icon size={variant === "compact" ? 22 : 20} />
      </span>

      <div className={styles.text}>
        <p className={styles.message}>{alert.message}</p>
        {detail && <p className={styles.detail}>{detail}</p>}
      </div>

      <div className={styles.actions}>
        {action && (
          <Button scheme="warning" variant="outline" size="sm" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
        {alert.severity === "warning" && (
          <IconToggleButton
            icon={TbX}
            iconSize={16}
            size="xs"
            variant="ghost"
            scheme="warning"
            ariaLabel="Dispensar este aviso"
            onClick={() => onDismiss(alert.id)}
          />
        )}
      </div>
    </div>
  );
};

export default LiveAlertItem;
