import React, { useMemo, useState } from "react";
import clsx from "clsx";
import { LuCalendarClock, LuFlagTriangleRight } from "react-icons/lu";
import styles from "./ReportScheduleFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import StandaloneMuiTimePicker from "@/shared/mui/components/picker/StandaloneMuiTimePicker";
import { requestToastService } from "@/resources/toast/requestToastService";
import useCreateReportSchedule from "@/features/reports/services/useCreateReportSchedule.api";
import type { ReportGenerateRequest } from "@/features/reports/types/report.types";
import type { EventStatus } from "@/features/events/types/event.structure.types";

interface ReportScheduleFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  // Define se "ao encerrar o evento" ainda faz sentido (só antes do encerramento).
  eventStatus: EventStatus;
  reportConfig: Omit<ReportGenerateRequest, "persist">;
  onScheduled: () => void;
}

type ScheduleMode = "once" | "on_event_complete";

// Depois de encerrado/cancelado, "ao encerrar" nunca mais dispara.
const canScheduleOnComplete = (status: EventStatus) =>
  status === "draft" || status === "upcoming" || status === "in_progress";

// Agendamento (RDN §9): "once" (data e hora exatas) ou "on_event_complete" (gera sozinho quando o evento
// for encerrado — o resultado já vem congelado e o organizador recebe o aviso #20). daily/weekly seguem
// fora (sem demanda). Agendado é sempre persistido (o tipo de `reportConfig` nem tem `persist`).
const ReportScheduleFloatingPanel: React.FC<ReportScheduleFloatingPanelProps> = ({
  isOpen,
  onClose,
  eventId,
  eventStatus,
  reportConfig,
  onScheduled,
}) => {
  const onCompleteAvailable = canScheduleOnComplete(eventStatus);
  const [mode, setMode] = useState<ScheduleMode>(
    onCompleteAvailable ? "on_event_complete" : "once",
  );
  const effectiveMode: ScheduleMode = onCompleteAvailable ? mode : "once";
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");

  const { mutate: createSchedule, isPending } = useCreateReportSchedule({
    onSuccess: () => {
      requestToastService.success(
        effectiveMode === "on_event_complete"
          ? "O relatório será gerado quando o evento for encerrado e ficará na biblioteca."
          : "O relatório será gerado no horário escolhido e ficará na biblioteca.",
        "Relatório agendado",
      );
      onScheduled();
    },
    onError: (error) => {
      requestToastService.error(error.message || "Não foi possível agendar o relatório.");
    },
  });

  const scheduledAt = useMemo(() => {
    if (!date || !time) return null;
    const parsed = new Date(`${date}T${time}:00`);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }, [date, time]);

  const isInPast = scheduledAt !== null && scheduledAt.getTime() <= Date.now();
  const canSubmit =
    !isPending && (effectiveMode === "on_event_complete" || (scheduledAt !== null && !isInPast));

  const handleSubmit = () => {
    if (!canSubmit) return;
    if (effectiveMode === "on_event_complete") {
      createSchedule({ reportConfig, frequency: "on_event_complete", eventId, enabled: true });
      return;
    }
    if (!scheduledAt) return;
    createSchedule({
      reportConfig,
      frequency: "once",
      scheduledAt: scheduledAt.toISOString(),
      eventId,
      enabled: true,
    });
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="xs" overlayDismissible={!isPending}>
      <FloatingPanelHeader
        title="Agendar relatório"
        subtitle={
          effectiveMode === "on_event_complete"
            ? "O relatório será gerado sozinho quando o evento for encerrado."
            : "Escolha quando o relatório será gerado."
        }
        icon={LuCalendarClock}
        iconColor="#e03030"
        onClose={onClose}
        actionsDisabled={isPending}
      />

      <div className={styles.content}>
        {onCompleteAvailable && (
          <div className={styles.modes} role="radiogroup" aria-label="Quando gerar">
            <button
              type="button"
              role="radio"
              aria-checked={effectiveMode === "on_event_complete"}
              className={clsx(
                styles.mode,
                effectiveMode === "on_event_complete" && styles.modeSelected,
              )}
              onClick={() => setMode("on_event_complete")}
            >
              <LuFlagTriangleRight size={16} aria-hidden="true" />
              Ao encerrar o evento
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={effectiveMode === "once"}
              className={clsx(styles.mode, effectiveMode === "once" && styles.modeSelected)}
              onClick={() => setMode("once")}
            >
              <LuCalendarClock size={16} aria-hidden="true" />
              Em data e hora
            </button>
          </div>
        )}

        {effectiveMode === "once" && (
          <>
            <div className={styles.field}>
              <span className={styles.label}>Data</span>
              <StandaloneMuiDatePicker
                value={date}
                onChange={setDate}
                placeholder="Selecione a data"
                disablePast
              />
            </div>

            <div className={styles.field}>
              <span className={styles.label}>Horário</span>
              <StandaloneMuiTimePicker value={time} onChange={setTime} minutesStep={15} />
            </div>

            {isInPast && <p className={styles.error}>Escolha um horário no futuro.</p>}
          </>
        )}

        <p className={styles.hint}>
          O relatório agendado é sempre salvo na biblioteca, com a configuração atual do painel.
          {effectiveMode === "on_event_complete" &&
            " Você recebe um aviso quando ele ficar pronto, já com o resultado final congelado."}
        </p>
      </div>

      <FloatingPanelFooter alignment="right">
        <Button scheme="neutral" variant="ghost" onClick={onClose} disabled={isPending}>
          Cancelar
        </Button>
        <Button
          scheme="primary"
          variant="filled"
          leftIcon={LuCalendarClock}
          loading={isPending}
          disabled={!canSubmit}
          onClick={handleSubmit}
        >
          Agendar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default ReportScheduleFloatingPanel;
