import React from "react";
import clsx from "clsx";
import styles from "./DefaultReportGridCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { REPORT_BLOCK_CATALOG } from "@/features/reports/constants/reportBlockCatalog";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import { DefaultReportGridCardProps } from "./types";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
import { FaPuzzlePiece, FaChartSimple } from "react-icons/fa6";

const DefaultReportGridCard: React.FC<DefaultReportGridCardProps> = ({
  report,
  className,
  onClick,
  menuOptions
}) => {
  const updatedLabel = report.updatedAt ? formatRelativeTimeFromNow(report.updatedAt) : "—";
  const statusLabel = REPORT_STATUS_CONFIG[report.status].label;
  const blockCatalog = REPORT_BLOCK_CATALOG[report.type];
  const selectedBlocks = (report.blocks ?? [])
    .map((id) => blockCatalog.find((b) => b.id === id))
    .filter((b): b is (typeof blockCatalog)[number] => !!b);

  return <article
      className={clsx(styles.card, onClick && styles.clickable, className)}
      aria-roledescription="report-card"
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (event) => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      } : undefined}
    >
      <div className={styles.preview}>
        <div className={styles.chartPlaceholder}>
          <div className={styles.placeholderHeader}>
            <div className={styles.previewBadges}>
              <TextBadge text={report.format?.toUpperCase() ?? "—"} className={styles.formatBadge} />
              <TextBadge text={statusLabel} className={styles.statusBadge} />
            </div>
          </div>

          <div className={styles.placeholderCenter}>
            <FaChartSimple size={36} color={"white"} />
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.title} title={report.title}>
            {report.title}
          </h3>

          {menuOptions && menuOptions.length > 0 && (
            // O menu abre num portal, mas o clique ainda borbulha pela árvore do React até o card.
            <div className={styles.menuSlot} onClick={(event) => event.stopPropagation()}>
              <MuiMenuDropdown options={menuOptions} />
            </div>
          )}
        </div>

        <p className={styles.description}>{report.description ?? "—"}</p>

        <div className={styles.metrics}>
          {selectedBlocks.slice(0, 3).map(b => <div key={b.id} className={styles.metric}>
              <FaPuzzlePiece size={12} color="currentColor" />
              <span className={styles.metricLabel}>{b.label}</span>
            </div>)}

          {selectedBlocks.length > 3 && <div className={styles.more}>+{selectedBlocks.length - 3} peças</div>}
        </div>

        <div className={styles.footer}>
          <div className={styles.meta}>
            <span className={styles.metaLabel}>Atualizado {updatedLabel}</span>
          </div>
        </div>
      </div>
    </article>;
};
export default DefaultReportGridCard;