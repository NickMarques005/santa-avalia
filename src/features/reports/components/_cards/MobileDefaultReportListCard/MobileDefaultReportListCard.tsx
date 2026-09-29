import React from "react";
import clsx from "clsx";
import styles from "./MobileDefaultReportListCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { REPORT_BLOCK_CATALOG } from "@/features/reports/constants/reportBlockCatalog";
import { MobileDefaultReportListCardProps } from "./types";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
import { FaChartSimple } from "react-icons/fa6";

const MobileDefaultReportListCard: React.FC<
  MobileDefaultReportListCardProps
> = ({ report, className, menuOptions, onClick, cardHeight }) => {
  const blockCatalog = REPORT_BLOCK_CATALOG[report.type];
  const subtitle =
    report.description ??
    (report.blocks ?? [])
      .map((id) => blockCatalog.find((b) => b.id === id)?.label)
      .filter((label): label is string => !!label)
      .slice(0, 2)
      .join(" • ");
  const updatedLabel = report.updatedAt
    ? formatRelativeTimeFromNow(report.updatedAt)
    : "—";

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
          <div className={styles.miniPlaceholder} aria-hidden>
            <FaChartSimple size={18} color={"white"} />
          </div>
        </div>
      </div>

      <div className={styles.center}>
        <h4 className={styles.title} title={report.title}>
          {report.title}
        </h4>
        <div className={styles.subtitle}>{subtitle}</div>
        <div className={styles.metaRow}>
          <span className={styles.metaItem}>{updatedLabel}</span>
        </div>
      </div>

      <div className={styles.right}>
        <TextBadge
          text={report.format?.toUpperCase() ?? "—"}
          className={styles.formatBadge}
        />
        {menuOptions && menuOptions.length > 0 && (
          // O menu abre num portal, mas o clique ainda borbulha pela árvore do React até o card.
          <div className={styles.menuSlot} onClick={(event) => event.stopPropagation()}>
            <MuiMenuDropdown options={menuOptions} />
          </div>
        )}
      </div>
    </article>
  );
};

export default MobileDefaultReportListCard;
