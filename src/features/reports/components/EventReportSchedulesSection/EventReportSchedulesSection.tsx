import React from "react";
import clsx from "clsx";
import { LuFlagTriangleRight, LuPause, LuPlay, LuTrash2 } from "react-icons/lu";
import styles from "./EventReportSchedulesSection.module.scss";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useListReportSchedules from "@/features/reports/services/useListReportSchedules.api";
import useUpdateReportSchedule from "@/features/reports/services/useUpdateReportSchedule.api";
import useDeleteReportSchedule from "@/features/reports/services/useDeleteReportSchedule.api";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_FORMAT_OPTIONS } from "@/features/reports/components/GenerateReportFloatingPanel/constants/generateReportPanel.constants";
import type { ReportSchedule } from "@/features/reports/types/report.types";

interface EventReportSchedulesSectionProps {
  eventId: string;
}

const formatDateTime = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "—";

// O evento só encerra uma vez: depois de rodar, o agendamento vira histórico (sem pausar/ativar).
const hasAlreadyRun = (schedule: ReportSchedule) => !!schedule.lastRunAt;

// Agendamentos do usuário logado para ESTE evento (`GET /reports/schedules?eventId=`): pausar/ativar e excluir.
// Criar é pelo painel de relatório ("Agendar relatório").
const EventReportSchedulesSection: React.FC<EventReportSchedulesSectionProps> = ({ eventId }) => {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { data } = useListReportSchedules(eventId);
  const { mutate: updateSchedule, isPending: isUpdating } = useUpdateReportSchedule({
    onError: (err) => error(err.message || "Não foi possível atualizar o agendamento."),
  });
  const { mutateAsync: deleteSchedule } = useDeleteReportSchedule();

  const schedules = (data?.data ?? []).filter((schedule) => schedule.eventId === eventId);

  const handleDelete = (schedule: ReportSchedule) =>
    confirmAndRun(
      async () => {
        try {
          await deleteSchedule(schedule.id);
          success("Agendamento removido.");
        } catch (err) {
          error(err instanceof Error ? err.message : "Não foi possível remover o agendamento.");
        }
      },
      {
        title: "Remover agendamento",
        description:
          "O relatório deixa de ser gerado automaticamente. Relatórios já gerados continuam na biblioteca.",
        confirmText: "Remover",
        icon: LuTrash2,
        danger: true,
        keepOpenWhileRunning: true,
      },
    );

  return (
    <>
      {schedules.length > 0 && (
        <section className={styles.section} aria-label="Relatórios agendados">
          <div className={styles.header}>
            <h3 className={styles.title}>Relatórios agendados</h3>
            <p className={styles.subtitle}>
              Gerações automáticas deste evento, em data marcada ou ao encerrar.
            </p>
          </div>
          <ul className={styles.list}>
            {schedules.map((schedule) => {
              const config = schedule.reportConfig;
              const formatLabel =
                REPORT_FORMAT_OPTIONS.find((option) => option.value === config.format)?.label ??
                config.format;
              const done = hasAlreadyRun(schedule);
              return (
                <li
                  key={schedule.id}
                  className={clsx(styles.item, !schedule.enabled && styles.paused)}
                >
                  <LuFlagTriangleRight size={18} className={styles.itemIcon} aria-hidden="true" />
                  <div className={styles.itemBody}>
                    <span className={styles.itemTitle}>
                      {TYPE_CONFIG[config.type].label} · {formatLabel}
                    </span>
                    <span className={styles.itemMeta}>
                      Ao encerrar o evento
                      {done
                        ? ` · gerado em ${formatDateTime(schedule.lastRunAt)}`
                        : schedule.enabled
                          ? ""
                          : " · pausado"}
                    </span>
                  </div>
                  <div className={styles.actions}>
                    {!done && (
                      <button
                        type="button"
                        className={styles.actionButton}
                        disabled={isUpdating}
                        aria-label={schedule.enabled ? "Pausar agendamento" : "Ativar agendamento"}
                        title={schedule.enabled ? "Pausar" : "Ativar"}
                        onClick={() =>
                          updateSchedule({
                            scheduleId: schedule.id,
                            payload: { enabled: !schedule.enabled },
                          })
                        }
                      >
                        {schedule.enabled ? <LuPause size={16} /> : <LuPlay size={16} />}
                      </button>
                    )}
                    <button
                      type="button"
                      className={clsx(styles.actionButton, styles.danger)}
                      aria-label="Remover agendamento"
                      title="Remover"
                      onClick={() => handleDelete(schedule)}
                    >
                      <LuTrash2 size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default EventReportSchedulesSection;
