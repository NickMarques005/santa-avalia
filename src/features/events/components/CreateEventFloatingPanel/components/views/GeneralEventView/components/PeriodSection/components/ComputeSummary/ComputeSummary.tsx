import React from "react";
import styles from "./ComputeSummary.module.scss";
import { EventPeriod } from "@/shared/types/features/period/period.types";
import {
  formatDuration,
  useComputeSlotSummary,
} from "./hooks/useComputeSummary";
import { useComputeOverallPeriod } from "./hooks/useComputeOverallPeriod";
import {
  PeriodValidationIssue,
  useValidatePeriod,
} from "./hooks/useValidatePeriod";
import { MdOutlineNearbyError } from "react-icons/md";
import { PiWarningFill } from "react-icons/pi";
import HintMessage from "@/shared/components/feedback/message/HintMessage";

const ComputeSummary: React.FC<{ values: EventPeriod }> = ({ values }) => {
  const { slotSummaries, totalMinutes } = useComputeSlotSummary(
    values.slots ?? [],
    values.startDate ?? "",
    values.endDate ?? "",
  );
  const issues = useValidatePeriod(
    values.slots ?? [],
    values.startDate ?? "",
    values.endDate ?? "",
  );
  const overallPeriod = useComputeOverallPeriod(
    values.startDate ?? "",
    values.endDate ?? "",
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
            <HintMessage
              key={i}
              variant={issue.level === "error" ? "error" : "warning"}
              icon={
                issue.level === "error" ? MdOutlineNearbyError : PiWarningFill
              }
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
          Esse evento ocorrerá em: <strong>{overallPeriod}</strong>
        </div>
        <span className={styles.totalBadge}>
          Total {formatDuration(totalMinutes)}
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

export default ComputeSummary;
