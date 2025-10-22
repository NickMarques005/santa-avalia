import React from "react";
import clsx from "clsx";
import styles from "./DefaultReportGridCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import TextBadge from "@/shared/components/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { DefaultReportGridCardProps } from "./types";

const DefaultReportGridCard: React.FC<DefaultReportGridCardProps> = ({ report, className, onToggleMenu }) => {
  const updatedLabel = report.updatedAt ? formatRelativeTimeFromNow(report.updatedAt) : "—";
  const lastRun = report.lastRunAt ? `Executado ${formatRelativeTimeFromNow(report.lastRunAt)}` : "Nunca executado";

  const hasPreview = !!report.previewSnapshot;

  return (
    <article className={clsx(styles.card, className)} aria-roledescription="report-card">
      <div className={styles.preview}>
        {!hasPreview ? (
          <div className={styles.previewWithImage}>
            <div className={styles.previewHeader}>
              <div className={styles.previewBadges}>
                <TextBadge text={report.format?.toUpperCase() ?? "—"} className={styles.formatBadge} />
                {report.status && <TextBadge text={report.status} className={styles.statusBadge} />}
              </div>
            </div>

            <div className={styles.previewImageWrap}>
              <img
                src={report.previewSnapshot as string}
                alt={`Preview do relatório ${report.title}`}
                className={styles.previewImage}
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <div className={styles.chartPlaceholder}>
            <div className={styles.placeholderHeader}>
              <div className={styles.previewBadges}>
                <TextBadge text={report.format?.toUpperCase() ?? "—"} className={styles.formatBadge} />
                {report.status && <TextBadge text={report.status} className={styles.statusBadge} />}
              </div>
            </div>

            <div className={styles.placeholderCenter}>
              <BaseIcon name="FaChartSimple" size={36} color={"white"} />
            </div>
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.title} title={report.title}>
            {report.title}
          </h3>

          <button className={styles.optionsButton} onClick={onToggleMenu} aria-label="Opções">
            <BaseIcon name="FaEllipsisVertical" size={16} color="#6b7280" />
          </button>
        </div>

        <p className={styles.description}>{report.description ?? "—"}</p>

        <div className={styles.metrics}>
          {report.metrics.slice(0, 3).map((m) => (
            <div key={m.id} className={styles.metric}>
              <BaseIcon name="FaCalculator" size={12} />
              <span className={styles.metricLabel}>{m.label ?? m.metric}</span>
            </div>
          ))}

          {report.metrics.length > 3 && <div className={styles.more}>+{report.metrics.length - 3} métricas</div>}
        </div>

        <div className={styles.footer}>
          <div className={styles.meta}>
            <span className={styles.metaLabel}>{lastRun}</span>
            <span className={styles.metaSeparator}>•</span>
            <span className={styles.metaLabel}>Atualizado {updatedLabel}</span>
          </div>

          <div className={styles.version}>v{report.version ?? 1}</div>
        </div>
      </div>
    </article>
  );
};

export default DefaultReportGridCard;