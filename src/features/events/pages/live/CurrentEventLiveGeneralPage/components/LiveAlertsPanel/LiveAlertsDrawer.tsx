import React from "react";
import { TbBellRinging, TbX } from "react-icons/tb";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import type { LiveAlert } from "@/features/events/types/event.live.alerts.types";
import LiveAlertItem, { type LiveAlertAction } from "./LiveAlertItem";
import styles from "./LiveAlertsDrawer.module.scss";

export interface LiveAlertEntry {
  alert: LiveAlert;
  action: LiveAlertAction | null;
  detail: string | null;
}

interface LiveAlertsDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: LiveAlertEntry[];
  onDismiss: (id: string) => void;
}

const GROUPS: { severity: LiveAlert["severity"]; title: string }[] = [
  { severity: "critical", title: "Críticos" },
  { severity: "warning", title: "Avisos" },
];

// Todos os alertas do evento, agrupados por gravidade. Lateral direita em telas normais; gaveta inferior no mobile
// (mesmo padrão do painel de detalhes da sessão).
const LiveAlertsDrawer: React.FC<LiveAlertsDrawerProps> = ({ open, onClose, entries, onDismiss }) => {
  const isMobileLargeDown = useBreakpointDown("mobileLarge");

  return (
    <DefaultDrawer
      open={open}
      onClose={onClose}
      side={isMobileLargeDown ? "bottom" : "right"}
      width="440px"
      variant="light"
      rounded={isMobileLargeDown}
      showDragHandle={isMobileLargeDown}
      ariaLabel="Todos os alertas do evento"
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <span className={styles.headerIcon} aria-hidden="true">
            <TbBellRinging size={20} />
          </span>
          <div className={styles.headerText}>
            <h2 className={styles.title}>Alertas do evento</h2>
            <p className={styles.subtitle}>
              {entries.length} {entries.length === 1 ? "alerta ativo" : "alertas ativos"}
            </p>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar">
            <TbX size={20} />
          </button>
        </header>

        <div className={styles.content}>
          {entries.length === 0 && <p className={styles.empty}>Nenhum alerta no momento.</p>}

          {GROUPS.map(({ severity, title }) => {
            const group = entries.filter((entry) => entry.alert.severity === severity);
            if (group.length === 0) return null;

            return (
              <section key={severity} className={styles.group}>
                <h3 className={styles.groupTitle}>
                  {title} <span className={styles.groupCount}>{group.length}</span>
                </h3>
                {group.map(({ alert, action, detail }) => (
                  <LiveAlertItem
                    key={alert.id}
                    alert={alert}
                    detail={detail}
                    onDismiss={onDismiss}
                    variant="full"
                    action={
                      action
                        ? {
                            label: action.label,
                            onClick: () => {
                              onClose();
                              action.onClick();
                            },
                          }
                        : null
                    }
                  />
                ))}
              </section>
            );
          })}
        </div>
      </div>
    </DefaultDrawer>
  );
};

export default LiveAlertsDrawer;
