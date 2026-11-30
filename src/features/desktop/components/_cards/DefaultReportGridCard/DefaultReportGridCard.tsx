import React from "react";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import clsx from "clsx";
import { LuDownload, LuShare2 } from "react-icons/lu";
import styles from "./DefaultReportGridCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_TYPE_ILLUSTRATION } from "@/features/reports/constants/reportTypeVisuals";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { REPORT_ORIGIN_BADGE } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportOrigin.config";
import { getReportOrigin } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/helpers/getReportOrigin.helper";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { canDownloadReport, canShareReport } from "@/features/reports/hooks/useReportActions";
import { DefaultReportGridCardProps } from "./types";

const DefaultReportGridCard: React.FC<DefaultReportGridCardProps> = ({
  report,
  className,
  onClick,
  menuOptions,
  onDownload,
  onShare,
  compact = false,
}) => {
  const typeConfig = TYPE_CONFIG[report.type];
  const TypeIcon = typeConfig.icon;
  const status = REPORT_STATUS_CONFIG[report.status];
  const StatusIcon = status.iconCompact;
  const origin = REPORT_ORIGIN_BADGE[getReportOrigin(report)];
  const OriginIcon = origin.icon;
  const illustration = REPORT_TYPE_ILLUSTRATION[report.type];

  const subject = getReportSubject(report);
  const sourceInfo = getReportOriginInfo(report);
  const SourceIcon = sourceInfo.icon;
  const SubjectIcon = subject?.icon;

  // Sem hover no toque: no modo compacto as ações ficam só no menu ⋮.
  const showDownload = !compact && !!onDownload && canDownloadReport(report);
  const showShare = !compact && !!onShare && canShareReport(report);

  const createdLabel = report.createdAt ? formatCompactRelativeTime(report.createdAt) : "";
  const fileSize = formatReportFileSize(report.fileSizeKb);
  const footerInfo = [!compact && fileSize !== "—" ? fileSize : null, createdLabel || null].filter(Boolean).join(" · ");

  // Os botões do card não podem disparar o onClick (abrir detalhes) do <article>.
  const stop = (event: React.SyntheticEvent) => event.stopPropagation();

  return (
    <article
      className={clsx(styles.card, report.status === "failed" && styles.failed, compact && styles.compact, onClick && styles.clickable, className)}
      style={{ "--accent": typeConfig.accent } as React.CSSProperties}
      aria-roledescription="report-card"
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className={styles.preview}>
        <span className={clsx(styles.formatChip, styles[report.format])}>{REPORT_FORMAT_CONFIG[report.format].label}</span>
        <span
          className={styles.statusChip}
          style={{ color: status.color, background: status.bg, borderColor: status.border }}
        >
          <StatusIcon size={12} />
          {status.label}
        </span>

        {illustration ? (
          <img className={styles.illustration} src={illustration} alt="" draggable={false} />
        ) : (
          <TypeIcon className={styles.illustrationFallback} size={compact ? 32 : 40} />
        )}

        {(showDownload || showShare) && (
          <div className={styles.quickActions} onClick={stop}>
            {showDownload && (
              <button type="button" className={styles.quickAction} onClick={() => onDownload?.(report)}>
                <LuDownload size={14} />
                Baixar
              </button>
            )}
            {showShare && (
              <button type="button" className={styles.quickAction} onClick={() => onShare?.(report)}>
                <LuShare2 size={14} />
                Compartilhar
              </button>
            )}
          </div>
        )}
      </div>

      <div className={styles.content}>
        <span className={styles.type}>
          <TypeIcon size={13} />
          {typeConfig.label}
        </span>

        <h3 className={styles.title} title={report.title}>
          {report.title}
        </h3>

        {sourceInfo.name && (
          <span className={styles.detail} title={sourceInfo.name}>
            <SourceIcon size={14} />
            <span className={styles.detailName}>{sourceInfo.name}</span>
          </span>
        )}

        {subject && SubjectIcon && (
          <span className={styles.detail} title={subject.label}>
            <SubjectIcon size={14} />
            <span className={styles.detailName}>{subject.label}</span>
          </span>
        )}

        {report.status === "failed" && report.errorMessage && <p className={styles.errorMessage}>{report.errorMessage}</p>}

        <div className={styles.footer}>
          <span className={styles.origin} title={footerInfo ? `${origin.label} · ${footerInfo}` : origin.label}>
            <OriginIcon size={13} />
            {!compact && <span className={styles.originLabel}>{origin.label}</span>}
            {footerInfo && <span className={styles.footerInfo}>{compact ? footerInfo : `· ${footerInfo}`}</span>}
          </span>

          {menuOptions && menuOptions.length > 0 && (
            // O menu abre num portal, mas o clique ainda borbulha pela árvore do React até o card.
            <div className={styles.menuSlot} onClick={stop}>
              <ActionDropdown
                iconOnly
                buttonVariant="ghost"
                buttonScheme="neutral"
                buttonSize="sm"
                radius="circle"
                showChevron={false}
                actions={menuOptions}
                ariaLabel={`Ações de ${report.title}`}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
export default DefaultReportGridCard;
