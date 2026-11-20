import React from "react";
import { LuCalendarClock, LuFlagTriangleRight } from "react-icons/lu";
import styles from "./ReportScheduleFloatingPanel.module.scss";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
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

// Agendamento (RDN §9) = gerar sozinho quando o evento encerrar: o resultado já vem congelado e o organizador recebe
// o aviso #20. Data/hora, diária e semanal saíram (antes do fim davam relatório parcial; depois, é só gerar).
const ReportScheduleFloatingPanel: React.FC<ReportScheduleFloatingPanelProps> = ({
  isOpen,
  onClose,
  eventId,
  reportConfig,
  onScheduled,
}) => {
  const { mutate: createSchedule, isPending } = useCreateReportSchedule({
    onSuccess: () => {
      requestToastService.success(
        "O relatório será gerado quando o evento for encerrado e ficará na biblioteca.",
        "Relatório agendado",
      );
      onScheduled();
    },
    onError: (error) => {
      requestToastService.error(error.message || "Não foi possível agendar o relatório.");
    },
  });

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="xs" overlayDismissible={!isPending}>
      <FloatingPanelHeader
        title="Agendar relatório"
        subtitle="O relatório será gerado sozinho quando o evento for encerrado."
        icon={LuCalendarClock}
        iconColor="#e03030"
        onClose={onClose}
        actionsDisabled={isPending}
      />

      <div className={styles.content}>
        <p className={styles.hint}>
          <LuFlagTriangleRight size={14} aria-hidden="true" /> Assim que o evento encerrar — inclusive pelo encerramento
          automático — o relatório é gerado com a configuração atual do painel e o resultado final já congelado. Ele fica
          salvo na biblioteca e você recebe um aviso quando estiver pronto.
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
          onClick={() => createSchedule({ reportConfig, frequency: "on_event_complete", eventId, enabled: true })}
        >
          Agendar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default ReportScheduleFloatingPanel;
