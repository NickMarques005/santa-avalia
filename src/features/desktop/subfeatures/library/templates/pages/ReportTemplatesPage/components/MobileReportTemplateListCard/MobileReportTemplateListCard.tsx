import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./MobileReportTemplateListCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { REPORT_BLOCK_CATALOG } from "@/features/reports/constants/reportBlockCatalog";
import { MobileReportTemplateListCardProps } from "./types";
import { FaChartBar, FaEllipsisVertical } from "react-icons/fa6";

const MobileReportTemplateListCard: React.FC<
  MobileReportTemplateListCardProps
> = ({ reportTemplate, className, onToggleMenu }) => {
  const catalog = REPORT_BLOCK_CATALOG[reportTemplate.baseType];
  const blockIds = reportTemplate.blocks ?? [];
  const metricsCount = blockIds.length;
  const previewLabel = reportTemplate.groupBy
    ? `Agrupar por ${reportTemplate.groupBy}`
    : "Sem agrupamento";

  const authorName = reportTemplate.createdBy ?? "—";
  const updatedLabel = reportTemplate.updatedAt
    ? formatRelativeTimeFromNow(reportTemplate.updatedAt)
    : "—";

  const firstMetrics = blockIds
    .slice(0, 2)
    .map((id) => catalog.find((b) => b.id === id)?.label)
    .filter((label): label is string => !!label);

  const moreCount = Math.max(0, metricsCount - firstMetrics.length);

  return (
    <article
      className={clsx(styles.card, className)}
      aria-roledescription="report-template-card"
    >
      {/* preview pequeno à esquerda */}
      <div className={styles.preview}>
        <div className={styles.previewInner}>
          <FaChartBar size={20} color="#fff" />
        </div>
      </div>

      {/* conteúdo principal */}
      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.titleBlock}>
            <h3 className={styles.title} title={reportTemplate.title}>
              {reportTemplate.title}
            </h3>
            <div className={styles.metaInline}>
              <TextBadge text="Template" className={styles.templateBadge} />
              <span className={styles.smallMeta}>
                • {metricsCount} peça{metricsCount !== 1 ? "s" : ""} •{" "}
                {previewLabel}
              </span>
            </div>
          </div>

          <button
            className={styles.optionsButton}
            aria-label="Opções do template"
            onClick={onToggleMenu}
            type="button"
          >
            <FaEllipsisVertical size={16} color="#7a6b6b" />
          </button>
        </div>

        <div className={styles.middleRow}>
          <div className={styles.metricsPreview}>
            {firstMetrics.map((label, idx) => (
              <span key={idx} className={styles.metricChip}>
                {label}
              </span>
            ))}
            {moreCount > 0 && (
              <span className={styles.moreChip}>+{moreCount} mais</span>
            )}
          </div>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Autor</span>
              <span className={styles.metaValue}>{authorName}</span>
            </div>

            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Atualizado</span>
              <span className={styles.metaValue}>{updatedLabel}</span>
            </div>
          </div>

          <div
            className={styles.shortDescription}
            title={reportTemplate.description}
          >
            {reportTemplate.description || "Sem descrição"}
          </div>
        </div>
      </div>
    </article>
  );
};

export default MobileReportTemplateListCard;
