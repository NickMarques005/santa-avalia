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

const IssueRow: React.FC<{
  issue: PeriodValidationIssue;
}> = ({ issue }) => {
  return (
    <div
      className={`${styles.issueRow} ${issue.level === "error" ? styles.issueError : styles.issueWarning}`}
    >
      <div className={styles.issueIcon}>
        {issue.level === "error" ? (
          <MdOutlineNearbyError color="currentColor" />
        ) : (
          <PiWarningFill color="currentColor" />
        )}
      </div>
      <div className={styles.issueText}>
        {issue.level === "error" ? "Erro" : "Aviso"}: {issue.message}
      </div>
    </div>
  );
};

const ComputeSummary: React.FC<{
  values: EventPeriod;
}> = ({ values }) => {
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
      {/* validation issues */}
      {issues.length > 0 && (
        <div className={styles.issuesBox} role="alert" aria-live="polite">
          {issues.map((it, i) => (
            <IssueRow key={i} issue={it} />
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
