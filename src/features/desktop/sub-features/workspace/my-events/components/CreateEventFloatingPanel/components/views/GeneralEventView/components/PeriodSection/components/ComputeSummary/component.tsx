
import React from "react";
import styles from "./ComputeSummary.module.scss";
import { EventPeriod } from "@/shared/types/features/period/period.types";
import { formatDuration, useComputeSlotSummary } from "./hooks/useComputeSummary";
import { useComputeOverallPeriod } from "./hooks/useComputeOverallPeriod";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { PeriodValidationIssue, useValidatePeriod } from "./hooks/useValidatePeriod";

const IssueRow: React.FC<{ issue: PeriodValidationIssue }> = ({ issue }) => {
  return (
    <div className={`${styles.issueRow} ${issue.level === "error" ? styles.issueError : styles.issueWarning}`}>
      <div className={styles.issueIcon}>
        <BaseIcon name={issue.level === "error" ? "MdOutlineNearbyError" : "PiWarningFill"} size={20} />
      </div>
      <div className={styles.issueText}>{issue.level === "error" ? "Erro" : "Aviso"}: {issue.message}</div>
    </div>
  );
};

const ComputeSummary: React.FC<{ values: EventPeriod }> = ({ values }) => {
  const { slotSummaries, totalMinutes } = useComputeSlotSummary(
    values.slots ?? [],
    values.startDate ?? "",
    values.endDate ?? ""
  );

  const issues = useValidatePeriod(values.slots ?? [], values.startDate ?? "", values.endDate ?? "");

  const overallPeriod = useComputeOverallPeriod(values.startDate ?? "", values.endDate ?? "");

  if (!values.startDate) {
    return <div className={styles.summary}>Defina uma data de início para ver o resumo.</div>;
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
        <span className={styles.totalBadge}>Total {formatDuration(totalMinutes)}</span>
      </div>

      {slotSummaries.length > 0 && (
        <div className={styles.summaryDetails}>
          {slotSummaries.map((s, i) => (
            <div key={i} className={styles.summaryRow}>{s}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComputeSummary;