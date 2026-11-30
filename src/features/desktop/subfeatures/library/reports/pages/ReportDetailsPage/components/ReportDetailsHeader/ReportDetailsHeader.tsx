import React from "react";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import { LuBookmarkPlus, LuDownload, LuEllipsisVertical, LuHardDrive, LuShare2, LuTrash2 } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import styles from "./ReportDetailsHeader.module.scss";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { formatScheduledDateTime } from "@/shared/utils/date/formatDate";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { canDownloadReport, canShareReport } from "@/features/reports/hooks/useReportActions";
import type { ReportItem } from "@/shared/types/report/report.types";

type HeaderAction = "save_template" | "delete";

const MENU_ACTIONS: ActionDropdownOption<HeaderAction>[] = [
  { label: "Salvar como template", value: "save_template", icon: LuBookmarkPlus },
  { label: "Excluir relatório", value: "delete", icon: LuTrash2, variant: "danger" },
];

interface ReportDetailsHeaderProps {
  report: ReportItem;
  isDownloading: boolean;
  onDownload: () => void;
  onShare: () => void;
  onSaveAsTemplate: () => void;
  onDelete: () => void;
}

const ReportDetailsHeader: React.FC<ReportDetailsHeaderProps> = ({ report, isDownloading, onDownload, onShare, onSaveAsTemplate, onDelete }) => {
  const { isMobileLargeDown } = useResponsive();
  const typeConfig = TYPE_CONFIG[report.type];
  const TypeIcon = typeConfig.icon;
  const status = REPORT_STATUS_CONFIG[report.status];
  const StatusIcon = status.iconCompact;
  const formatLabel = REPORT_FORMAT_CONFIG[report.format].label;
  const subject = getReportSubject(report);
  const originInfo = getReportOriginInfo(report);
  const OriginIcon = originInfo.icon;
  const SubjectIcon = subject?.icon;
  const fileSize = formatReportFileSize(report.fileSizeKb);

  return (
    <div className={styles.card} style={{ "--accent": typeConfig.accent } as React.CSSProperties}>
      <header className={styles.header}>
        <div className={styles.identity}>
          <span className={styles.icon} aria-hidden>
            <TypeIcon />
          </span>

          <div className={styles.text}>
            <h2 className={styles.title} title={report.title}>
              {report.title}
            </h2>

            <div className={styles.pills}>
              <span className={styles.pill} style={{ color: status.color, background: status.bg, borderColor: status.border }}>
                <StatusIcon size={12} />
                {status.label}
              </span>
              <span className={styles.pill}>{formatLabel}</span>
              <span className={styles.pillType}>
                <TypeIcon size={12} />
                {typeConfig.label}
              </span>
            </div>

            <div className={styles.meta}>
              {originInfo.name && (
                <span className={styles.metaItem} title={originInfo.name}>
                  <OriginIcon size={14} />
                  {originInfo.name}
                </span>
              )}
              {subject && SubjectIcon && (
                <span className={styles.metaItem} title={subject.label}>
                  <SubjectIcon size={14} />
                  {subject.label}
                </span>
              )}
              {report.createdByName && (
                <span className={styles.metaItem}>
                  <FaRegUser size={14} />
                  {report.createdByName}
                </span>
              )}
              {report.createdAt && <span className={styles.metaItem}>{formatScheduledDateTime(report.createdAt)}</span>}
              {fileSize !== "—" && (
                <span className={styles.metaItem}>
                  <LuHardDrive size={14} />
                  {fileSize}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          {canDownloadReport(report) &&
            (isMobileLargeDown ? (
              <IconToggleButton
                icon={LuDownload}
                ariaLabel={`Baixar ${formatLabel}`}
                variant="filled"
                scheme="primary"
                radius="circle"
                isLoading={isDownloading}
                onClick={onDownload}
              />
            ) : (
              <Button scheme="primary" variant="filled" leftIcon={LuDownload} loading={isDownloading} onClick={onDownload}>
                Baixar {formatLabel}
              </Button>
            ))}
          {canShareReport(report) &&
            (isMobileLargeDown ? (
              <IconToggleButton
                icon={LuShare2}
                ariaLabel="Compartilhar"
                variant="outline"
                scheme="neutral"
                radius="circle"
                onClick={onShare}
              />
            ) : (
              <Button scheme="neutral" variant="outline" leftIcon={LuShare2} onClick={onShare}>
                Compartilhar
              </Button>
            ))}
          <ActionDropdown
            iconOnly
            icon={LuEllipsisVertical}
            buttonVariant="outline"
            buttonScheme="neutral"
            radius="circle"
            showChevron={false}
            actions={MENU_ACTIONS}
            onSelect={(action) => (action === "delete" ? onDelete() : onSaveAsTemplate())}
            ariaLabel="Mais ações do relatório"
          />
        </div>
      </header>
    </div>
  );
};

export default ReportDetailsHeader;
