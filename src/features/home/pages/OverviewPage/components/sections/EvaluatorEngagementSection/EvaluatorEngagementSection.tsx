import React from "react";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown/SelectDropdown";
import { evaluationInsightEvents } from "@/shared/mocks/evaluationInsightsMockData";
import styles from "./EvaluatorEngagementCard.module.scss";
import { useEvaluatorEngagement } from "./hooks/useEvaluatorEngagement";

const eventOptions = evaluationInsightEvents.map((evt) => ({
  value: evt.id,
  label: evt.name,
}));

function rateColor(rate: number): string {
  if (rate >= 0.9) return "#16a34a";
  if (rate >= 0.6) return "#d97706";
  return "#ef4444";
}

const EvaluatorEngagementCard: React.FC = () => {
  const { rows, selectedEventId, setSelectedEventId, isLoading } =
    useEvaluatorEngagement();

  const pendingTotal = rows.reduce(
    (sum, r) => sum + (r.assigned - r.completed),
    0,
  );

  return (
    <HomeCardSection
      header={{
        title: "Conclusão por Avaliador",
        subtitle: `${pendingTotal} avaliação${pendingTotal !== 1 ? "ões" : ""} pendente${pendingTotal !== 1 ? "s" : ""}`,
        actionSlot: (
          <SelectDropdown
            options={eventOptions}
            selected={selectedEventId}
            onChange={setSelectedEventId}
            variant="red"
          />
        ),
      }}
      style={{ flex: "2 1 0%" }}
    >
      <div className={styles.list}>
        {isLoading
          ? null
          : rows.map((row) => {
              const pct = Math.round(row.completionRate * 100);
              const color = rateColor(row.completionRate);

              return (
                <div key={row.name} className={styles.row}>
                  <span className={styles.name}>{row.name}</span>

                  <div className={styles.trackWrap}>
                    <div className={styles.track}>
                      <div
                        className={styles.fill}
                        style={{
                          width: `${pct}%`,
                          background: color,
                        }}
                      />
                    </div>
                  </div>

                  <div className={styles.countBadge}>
                    <span className={styles.countCompleted}>
                      {row.completed}
                    </span>
                    <span className={styles.countSep}>/</span>
                    <span className={styles.countTotal}>{row.assigned}</span>
                  </div>

                  <span className={styles.pct} style={{ color }}>
                    {pct}%
                  </span>
                </div>
              );
            })}
      </div>
    </HomeCardSection>
  );
};

export default EvaluatorEngagementCard;
