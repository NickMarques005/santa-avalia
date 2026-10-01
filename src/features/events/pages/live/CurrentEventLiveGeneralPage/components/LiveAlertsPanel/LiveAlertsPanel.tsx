import React, { useState } from "react";
import clsx from "clsx";
import { TbAlertOctagon, TbAlertTriangle, TbX } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useCurrentEventLive } from "@/features/events/contexts/live/CurrentLiveEventContext";
import { useLiveLifecycle } from "@/features/events/contexts/live/LiveLifecycleContext";
import { useLiveEventAlerts } from "@/features/events/hooks/live";
import type { LiveAlert } from "@/features/events/types/event.live.alerts.types";
import styles from "./LiveAlertsPanel.module.scss";

// Quantos alertas aparecem antes de "Mostrar mais" — o resto não some, só não ocupa a tela toda.
const COLLAPSED_COUNT = 3;
const MAX_PROJECT_NAMES = 3;

interface AlertAction {
  label: string;
  onClick: () => void;
}

// "Projeto A, Projeto B e mais 2" — só para o alerta de sessão sem avaliador, que traz os vínculos afetados.
const describeProjects = (alert: LiveAlert): string | null => {
  if (alert.kind !== "session_without_evaluator") return null;
  const names = [...new Set(alert.data.formAssignments.map((item) => item.projectName))];
  if (names.length === 0) return null;
  const shown = names.slice(0, MAX_PROJECT_NAMES).join(", ");
  const hidden = names.length - MAX_PROJECT_NAMES;
  return hidden > 0 ? `${shown} e mais ${hidden}` : shown;
};

// Alertas da aba Geral do live (só para quem vê o andamento de todos os avaliadores — `canViewAlerts`):
// falha do agendador, sessão sem avaliador, avaliador ausente e sessão encerrada com avaliações em aberto. O texto
// vem pronto do backend; aqui ficam a severidade, as ações (por tipo e permissão) e a dispensa de avisos.
const LiveAlertsPanel: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { navigateToEventLiveSub } = useEventNavigation();
  const lifecycle = useLiveLifecycle();
  const [expanded, setExpanded] = useState(false);

  const canViewAlerts = event?.permissions.canViewAlerts === true;
  const { alerts, presenceAvailable, dismiss } = useLiveEventAlerts(event?.id, canViewAlerts);

  if (!event || !canViewAlerts) return null;
  const eventId = event.id;

  const resolveAction = (alert: LiveAlert): AlertAction | null => {
    switch (alert.kind) {
      case "lifecycle_error":
        if (alert.data.transition === "start" && lifecycle.actions.canStart) {
          return { label: "Iniciar agora", onClick: lifecycle.requestStart };
        }
        if (alert.data.transition === "complete" && lifecycle.actions.canComplete) {
          return { label: "Encerrar agora", onClick: lifecycle.requestComplete };
        }
        return null;
      case "session_without_evaluator":
        return event.permissions.canManageResources
          ? { label: "Resolver", onClick: () => navigateToEventLiveSub(eventId, "SESSIONS") }
          : null;
      case "evaluator_absent":
      case "evaluations_overdue":
        return { label: "Ver avaliações", onClick: () => navigateToEventLiveSub(eventId, "EVALUATIONS") };
    }
  };

  const hasHidden = alerts.length > COLLAPSED_COUNT;
  const visible = expanded ? alerts : alerts.slice(0, COLLAPSED_COUNT);

  if (alerts.length === 0 && presenceAvailable) return null;

  return (
    <section className={styles.panel} aria-label="Alertas do evento">
      {visible.map((alert) => {
        const action = resolveAction(alert);
        const detail = describeProjects(alert);
        const Icon = alert.severity === "critical" ? TbAlertOctagon : TbAlertTriangle;

        return (
          <div key={alert.id} className={clsx(styles.alert, styles[alert.severity])} role="alert">
            <span className={styles.icon} aria-hidden="true">
              <Icon size={24} />
            </span>

            <div className={styles.text}>
              <p className={styles.message}>{alert.message}</p>
              {detail && <p className={styles.detail}>{detail}</p>}
            </div>

            <div className={styles.actions}>
              {action && (
                <Button scheme="primary" variant="outline" size="sm" onClick={action.onClick}>
                  {action.label}
                </Button>
              )}
              {alert.severity === "warning" && (
                <button
                  type="button"
                  className={styles.dismiss}
                  onClick={() => dismiss(alert.id)}
                  aria-label="Dispensar este aviso"
                  title="Dispensar este aviso"
                >
                  <TbX size={18} />
                </button>
              )}
            </div>
          </div>
        );
      })}

      {hasHidden && (
        <button type="button" className={styles.toggle} onClick={() => setExpanded((value) => !value)}>
          {expanded ? "Mostrar menos" : `Mostrar mais ${alerts.length - COLLAPSED_COUNT}`}
        </button>
      )}

      {!presenceAvailable && (
        <p className={styles.note}>
          Não foi possível ler quem está conectado agora — os avisos de avaliador ausente ficam suspensos até a
          presença voltar.
        </p>
      )}
    </section>
  );
};

export default LiveAlertsPanel;
