import React from "react";
import styles from "./ComputeEventPeriodSummary.module.scss";
import { EventPeriod } from "@/shared/types/features/period/period.types";
import { useEventPeriodSummary } from "@/features/events/hooks/useEventPeriodSummary";
import { MdOutlineNearbyError } from "react-icons/md";
import { PiWarningFill } from "react-icons/pi";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import { useEventPeriodValidation } from "@/features/events/hooks/useEventPeriodValidation";
import { formatTimeDuration } from "@/shared/utils/date/formatTime";
import { PeriodValidationIssue } from "@/features/events/helpers/eventPeriodValidation";

interface ComputeEventPeriodSummaryProps {
  values: EventPeriod;
}

// Resumo visual de um período de evento: intervalo geral, tempo total e
// detalhamento por horário/recorrência, com avisos e erros de validação.
const ComputeEventPeriodSummary: React.FC<ComputeEventPeriodSummaryProps> = ({
  values,
}) => {
  const { slotSummaries, totalMinutes, overallPeriodLabel } =
    useEventPeriodSummary(values.slots ?? [], values.startDate, values.endDate);

  const issues = useEventPeriodValidation(
    values.slots ?? [],
    values.startDate,
    values.endDate,
  );

  if (!values.startDate) {
    return (
      <div className={styles.summary}>
        Defina uma data de início para ver o resumo.
      </div>
    );
  }

  return (
    <div className={styles.summary}>
      {issues.length > 0 && (
        <div className={styles.issuesBox} role="alert" aria-live="polite">
          {issues.map((issue: PeriodValidationIssue, i) => (
            <HintMessage dismissible={false}
              key={i}
              variant={issue.level === "error" ? "error" : "warning"}
              icon={issue.level === "error" ? MdOutlineNearbyError : PiWarningFill}
              iconSize={18}
            >
              <strong>{issue.level === "error" ? "Erro" : "Aviso"}</strong>:{" "}
              {issue.message}
            </HintMessage>
          ))}
        </div>
      )}

      <div className={styles.summaryMain}>
        <div>
          Esse evento ocorrerá em: <strong>{overallPeriodLabel}</strong>
        </div>
        <span className={styles.totalBadge}>
          Total {formatTimeDuration(totalMinutes)}
        </span>
      </div>

      {slotSummaries.length > 0 && (
        <div className={styles.summaryDetails}>
          {slotSummaries.map((s, i) => (
            <div key={i} className={styles.summaryRow}>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComputeEventPeriodSummary;