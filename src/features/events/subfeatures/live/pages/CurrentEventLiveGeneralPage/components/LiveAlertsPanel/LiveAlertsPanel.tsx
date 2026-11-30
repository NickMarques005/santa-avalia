import React, { useState } from "react";
import { TbArrowRight } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { buildProjectFormLinkDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useLiveLifecycle } from "@/features/events/subfeatures/live/contexts/LiveLifecycleContext";
import { useLiveEventAlerts } from "@/features/events/subfeatures/live/hooks";
import type { LiveAlert } from "@/features/events/types/event.live.alerts.types";
import LiveAlertItem, { type LiveAlertAction } from "./LiveAlertItem";
import LiveAlertsDrawer, { type LiveAlertEntry } from "./LiveAlertsDrawer";
import styles from "./LiveAlertsPanel.module.scss";

// Quantos alertas ocupam a aba Geral — o resto não some: fica no drawer "Ver todos".
const MAX_VISIBLE = 2;
const MAX_PROJECT_NAMES = 3;

// "Projeto A, Projeto B e mais 2" — para os alertas que trazem os vínculos afetados (sessão sem avaliador, horário fora da janela).
const describeProjects = (alert: LiveAlert): string | null => {
  let projectNames: string[];
  if (alert.kind === "session_without_evaluator" || alert.kind === "open_assignment_unclaimed") projectNames = alert.data.formAssignments.map((item) => item.projectName);
  else if (alert.kind === "schedule_outside_window") projectNames = alert.data.items.map((item) => item.projectName);
  else return null;
  const names = [...new Set(projectNames)];
  if (names.length === 0) return null;
  const shown = names.slice(0, MAX_PROJECT_NAMES).join(", ");
  const hidden = names.length - MAX_PROJECT_NAMES;
  return hidden > 0 ? `${shown} e mais ${hidden}` : shown;
};

const LiveAlertsPanel: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { navigateToEventLiveSub } = useEventNavigation();
  const { navigateTo } = useNavigationHelper();
  const lifecycle = useLiveLifecycle();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const canViewAlerts = event?.permissions.canViewAlerts === true;
  const { alerts, presenceAvailable, dismiss } = useLiveEventAlerts(event?.id, canViewAlerts);

  if (!event || !canViewAlerts) return null;
  const eventId = event.id;

  const resolveAction = (alert: LiveAlert): LiveAlertAction | null => {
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
      case "schedule_outside_window": {
        // O ajuste do horário é feito no vínculo (modo de edição) — leva ao primeiro afetado.
        const first = alert.data.items[0];
        return event.permissions.canManageResources && first
          ? { label: "Ajustar horário", onClick: () => navigateTo(buildProjectFormLinkDetailPath(eventId, first.formAssignmentId)) }
          : { label: "Ver avaliações", onClick: () => navigateToEventLiveSub(eventId, "EVALUATIONS") };
      }
      case "open_assignment_unclaimed":
      case "evaluator_absent":
      case "evaluations_overdue":
        return { label: "Ver avaliações", onClick: () => navigateToEventLiveSub(eventId, "EVALUATIONS") };
    }
  };

  if (alerts.length === 0 && presenceAvailable) return null;

  const entries: LiveAlertEntry[] = alerts.map((alert) => ({
    alert,
    action: resolveAction(alert),
    detail: describeProjects(alert),
  }));
  const visible = entries.slice(0, MAX_VISIBLE);
  const hiddenCount = entries.length - visible.length;
  const criticalCount = entries.filter((entry) => entry.alert.severity === "critical").length;
  const warningCount = entries.length - criticalCount;

  return (
    <section className={styles.panel} aria-label="Alertas do evento">
      {visible.map(({ alert, action, detail }) => (
        <LiveAlertItem key={alert.id} alert={alert} action={action} detail={detail} onDismiss={dismiss} />
      ))}

      {hiddenCount > 0 && (
        <div className={styles.more}>
          <span className={styles.moreText}>
            +{hiddenCount} {hiddenCount === 1 ? "alerta" : "alertas"}
            {criticalCount > 0 && (
              <span className={`${styles.pill} ${styles.pillCritical}`}>
                {criticalCount} {criticalCount === 1 ? "crítico" : "críticos"}
              </span>
            )}
            {warningCount > 0 && (
              <span className={`${styles.pill} ${styles.pillWarning}`}>
                {warningCount} {warningCount === 1 ? "aviso" : "avisos"}
              </span>
            )}
          </span>
          <Button variant="ghost" scheme="neutral" size="sm" rightIcon={TbArrowRight} onClick={() => setIsDrawerOpen(true)}>
            Ver todos
          </Button>
        </div>
      )}

      {!presenceAvailable && (
        <p className={styles.note}>
          Não foi possível ler quem está conectado agora — os avisos de avaliador ausente ficam suspensos até a
          presença voltar.
        </p>
      )}

      <LiveAlertsDrawer
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        entries={entries}
        onDismiss={dismiss}
      />
    </section>
  );
};

export default LiveAlertsPanel;
