import React from "react";
import clsx from "clsx";
import styles from "./MobileDefaultReportListCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { MobileDefaultReportListCardProps } from "./types";
import { FaChartSimple } from "react-icons/fa6";
import { LuEllipsisVertical } from "react-icons/lu";

const MobileDefaultReportListCard: React.FC<
  MobileDefaultReportListCardProps
> = ({ report, className, onToggleMenu, onClick, cardHeight }) => {
  const subtitle =
    report.description ??
    report.metrics
      .map((m) => m.label ?? m.metric)
      .slice(0, 2)
      .join(" • ");
  const lastRun = report.lastRunAt
    ? formatRelativeTimeFromNow(report.lastRunAt)
    : "Nunca";
  const hasPreview = !!report.previewSnapshot;

  const rootStyle: React.CSSProperties | undefined = cardHeight
    ? {
        height: typeof cardHeight === "number" ? `${cardHeight}px` : cardHeight,
      }
    : undefined;

  const previewInnerStyle: React.CSSProperties = {
    height: "100%",
    width: "100%",
  };

  return (
    <article
      className={clsx(styles.card, className)}
      aria-roledescription="report-list-item"
      role={onClick ? "button" : "article"}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      style={rootStyle}
    >
      <div className={styles.left}>
        <div className={styles.previewWrap} style={previewInnerStyle}>
          {!hasPreview ? (
            <img
              src={report.previewSnapshot as string}
              alt={`Preview do relatório ${report.title}`}
              className={styles.previewImage}
              loading="lazy"
            />
          ) : (
            <div className={styles.miniPlaceholder} aria-hidden>
              <FaChartSimple size={18} color={"white"} />
            </div>
          )}
        </div>
      </div>

      <div className={styles.center}>
        <h4 className={styles.title} title={report.title}>
          {report.title}
        </h4>
        <div className={styles.subtitle}>{subtitle}</div>
        <div className={styles.metaRow}>
          <span className={styles.metaItem}>v{report.version ?? 1}</span>
          <span className={styles.metaSeparator}>•</span>
          <span className={styles.metaItem}>{lastRun}</span>
        </div>
      </div>

      <div className={styles.right}>
        <TextBadge
          text={report.format?.toUpperCase() ?? "—"}
          className={styles.formatBadge}
        />
        <button
          className={styles.optionsButton}
          onClick={(e) => {
            e.stopPropagation();
            onToggleMenu?.();
          }}
          aria-label="Opções do relatório"
        >
          <LuEllipsisVertical size={16} color="#6b7280" />
        </button>
      </div>
    </article>
  );
};

export default MobileDefaultReportListCard;
