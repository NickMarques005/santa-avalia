import React from "react";
import clsx from "clsx";
import { TbCalendarCheck, TbChevronRight } from "react-icons/tb";
import images from "@/shared/utils/ui/images/images";
import styles from "./EvaluationsSummaryCard.module.scss";
import SegmentedArcGauge from "./components/SegmentedArcGauge";
import type { EventLiveDashboardStats } from "@/features/events/types/event.live.types";

interface EvaluationsSummaryCardProps {
  dashboard: EventLiveDashboardStats | null;
  isLoading: boolean;
  onAttentionClick?: () => void;
}

const EvaluationsSummaryCard: React.FC<EvaluationsSummaryCardProps> = ({
  dashboard,
  isLoading,
  onAttentionClick,
}) => {
  const completed = dashboard?.completedCount ?? 0;
  const inProgress = dashboard?.inProgressCount ?? 0;
  const pending = dashboard?.pendingCount ?? 0;
  // "Atrasadas" = só as que ainda podem ser respondidas (overdue) — bate com o filtro da lista e com o
  // alerta de atenção. not_evaluated / no_show são terminais (evento encerrou) e têm linha própria.
  const late = dashboard?.overdueCount ?? 0;
  const notEvaluated = dashboard?.notEvaluatedCount ?? 0;
  const noShow = dashboard?.noShowCount ?? 0;

  const legend = [
    { key: "completed", label: "Concluídas", value: completed },
    { key: "inProgress", label: "Em andamento", value: inProgress },
    { key: "pending", label: "Pendentes", value: pending },
    { key: "late", label: "Atrasadas", value: late },
    // Só existem depois que o evento encerra — não ocupam linha antes disso.
    ...(notEvaluated > 0
      ? [
          {
            key: "notEvaluated",
            label: "Não avaliadas",
            value: notEvaluated,
          } as const,
        ]
      : []),
    ...(noShow > 0
      ? [
          {
            key: "noShow",
            label: "Grupo não compareceu",
            value: noShow,
          } as const,
        ]
      : []),
  ];

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <div className={styles.titlePill}>
          <span className={styles.titleIcon}>
            <TbCalendarCheck size={24} />
          </span>
          <h3 className={styles.title}>Resumo das Avaliações</h3>
        </div>
        <div className={styles.illustrationSlot} aria-hidden="true">
          <img
            src={images.event_images.illustrations.live_event_evaluations_summary_illustration}
            alt=""
            className={styles.illustration}
          />
        </div>
      </div>

      {isLoading ? (
        <div className={styles.skeletonBody} aria-busy="true">
          <div className={styles.skeletonCircle} />
          <div className={styles.skeletonLines}>
            <div className={styles.skeletonBlock} style={{ width: "70%" }} />
            <div className={styles.skeletonBlock} style={{ width: "90%" }} />
            <div className={styles.skeletonBlock} style={{ width: "60%" }} />
          </div>
        </div>
      ) : (
        <>
          <div className={styles.body}>
            <div className={styles.gaugeWrap}>
              <SegmentedArcGauge
                data={{
                  completed,
                  inProgress,
                  pending,
                  late,
                  notEvaluated,
                  noShow,
                }}
              />
            </div>

            <ul className={styles.legend}>
              {legend.map((row) => (
                <li
                  key={row.key}
                  className={clsx(styles.legendRow, styles[row.key])}
                >
                  <span className={styles.legendDot} aria-hidden="true" />
                  <span className={styles.legendLabel}>{row.label}</span>
                  <span className={styles.legendValue}>{row.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {late > 0 && (
            <div className={styles.footer}>
              <button
                type="button"
                className={styles.alert}
                onClick={onAttentionClick}
              >
                <span className={styles.alertIcon} aria-hidden="true">
                  !
                </span>
                <span>
                  {late}{" "}
                  {late === 1 ? "avaliação requer" : "avaliações requerem"}{" "}
                  atenção
                </span>
                <TbChevronRight
                  size={18}
                  className={styles.alertChevron}
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EvaluationsSummaryCard;
