import React from "react";
import clsx from "clsx";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import styles from "./ReportTemplateGridCard.module.scss";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { ReportTemplateGridCardProps } from "./types";
import {
  FaCalculator,
  FaChartSimple,
  FaEllipsisVertical,
} from "react-icons/fa6";

const metricLabel = (m: { metric: string; label?: string }) =>
  m.label ? `${m.label}` : `${m.metric}`;

const ReportTemplateGridCard: React.FC<ReportTemplateGridCardProps> = ({
  reportTemplate,
  className,
  onToggleMenu,
}) => {
  const metrics = reportTemplate.metrics || [];
  const previewMetrics = metrics.slice(0, 3); // mostra até 3 métricas na preview

  const updatedLabel = reportTemplate.updatedAt
    ? formatRelativeTimeFromNow(reportTemplate.updatedAt)
    : "—";

  const createdLabel = reportTemplate.createdAt
    ? formatRelativeTimeFromNow(reportTemplate.createdAt)
    : "—";

  return (
    <article
      className={clsx(styles.card, className)}
      aria-roledescription="report-template-card"
    >
      {/* Preview area (mini gráfico/placeholder) */}
      <div className={styles.preview}>
        <div className={styles.previewInner}>
          {/* Placeholder gráfico — pode ser trocado por mini-chart real */}
          <div className={styles.chartPlaceholder}>
            <FaChartSimple size={36} color="#fff" />
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <div className={styles.titleBlock}>
            <h3 className={styles.title} title={reportTemplate.title}>
              {reportTemplate.title}
            </h3>

            <div className={styles.badgesRow}>
              <TextBadge text="Template" className={styles.templateBadge} />
              {reportTemplate.groupBy && (
                <TextBadge
                  text={`Agrupar por: ${reportTemplate.groupBy}`}
                  className={styles.groupBadge}
                />
              )}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              className={styles.optionsButton}
              aria-label="Opções do template"
              onClick={onToggleMenu}
              type="button"
            >
              <FaEllipsisVertical size={16} color="#6b7280" />
            </button>
          </div>
        </div>

        {/* linhas de métricas */}
        <div className={styles.metricsSection}>
          {previewMetrics.length === 0 ? (
            <div className={styles.noMetrics}>Nenhuma métrica configurada</div>
          ) : (
            previewMetrics.map((m) => (
              <div key={m.id} className={styles.metricRow}>
                <FaCalculator size={14} color="currentColor" />
                <span className={styles.metricLabel}>{metricLabel(m)}</span>
              </div>
            ))
          )}

          {metrics.length > previewMetrics.length && (
            <div className={styles.moreMetrics}>
              +{metrics.length - previewMetrics.length} métric
              {metrics.length - previewMetrics.length > 1 ? "as" : "a"}
            </div>
          )}
        </div>

        {/* footer meta */}
        <div className={styles.footerRow}>
          <div className={styles.meta}>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Criado</span>
              <span className={styles.metaValue}>{createdLabel}</span>
            </div>
            <div className={styles.metaRow}>
              <span className={styles.metaLabel}>Última edição</span>
              <span className={styles.metaValue}>{updatedLabel}</span>
            </div>
          </div>

          <div className={styles.version}>
            <span className={styles.versionLabel}>
              v{reportTemplate.version ?? 1}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ReportTemplateGridCard;
