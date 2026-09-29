import React, { useMemo, useState } from "react";
import { LuCalendarClock } from "react-icons/lu";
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

interface ReportScheduleFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  reportConfig: Omit<ReportGenerateRequest, "persist">;
  onScheduled: () => void;
}

// Agendamento pontual ("once", RDN §9). No pós-evento (`completed`) só esse
// faz sentido — daily/weekly/on_event_complete pertencem ao ponto de entrada
// durante `in_progress` e entram quando ele existir. Agendado é sempre
// persistido (o tipo de `reportConfig` nem tem `persist`).
const ReportScheduleFloatingPanel: React.FC<ReportScheduleFloatingPanelProps> = ({
  isOpen,
  onClose,
  eventId,
  reportConfig,
  onScheduled,
}) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");

  const { mutate: createSchedule, isPending } = useCreateReportSchedule({
    onSuccess: () => {
      requestToastService.success(
        "O relatório será gerado no horário escolhido e ficará na biblioteca.",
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
  const canSubmit = scheduledAt !== null && !isInPast && !isPending;

  const handleSubmit = () => {
    if (!scheduledAt || !canSubmit) return;
    createSchedule({
      reportConfig,
      frequency: "once",
      scheduledAt: scheduledAt.toISOString(),
      eventId,
      enabled: true,
    });
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="xs"
      overlayDismissible={!isPending}
    >
      <FloatingPanelHeader
        title="Agendar relatório"
        subtitle="Escolha quando o relatório será gerado."
        icon={LuCalendarClock}
        iconColor="#e03030"
        onClose={onClose}
        actionsDisabled={isPending}
      />

      <div className={styles.content}>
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

        <p className={styles.hint}>
          O relatório agendado é sempre salvo na biblioteca, com a configuração atual do painel.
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
