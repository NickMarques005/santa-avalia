import React, { useMemo } from "react";
import {
  LuDownload,
  LuTrash2,
  LuExternalLink,
  LuClipboardCheck,
  LuFolderOpen,
  LuCalendarDays,
  LuChartBarBig,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { REPORT_STATUS_CONFIG } from "@/shared/constants/component/report-status.map.labels";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import {
  getAvatarColor,
  getAvatarTextColor,
} from "@/shared/constants/component/user-status.map.labels";
import {
  ReportItem,
  ReportFormatType,
  ReportType,
} from "@/shared/types/features/report/report.types";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import { IconType } from "react-icons";
import styles from "./AdminReportInlineCard.module.scss";
import images from "@/shared/utils/ui/images/images";

const FORMAT_IMAGES: Record<ReportFormatType, string> = {
  pdf: images.generic_images.icons.files.pdf.default,
  csv: images.generic_images.icons.files.csv.default,
  xlsx: images.generic_images.icons.files.xls.default,
};

const REPORT_TYPE_CONFIG: Record<
  ReportType,
  { label: string; icon: IconType; color: string; bg: string }
> = {
  evaluation: {
    label: "Avaliação",
    icon: LuClipboardCheck,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
  },
  project: {
    label: "Projeto",
    icon: LuFolderOpen,
    color: "#8b5cf6",
    bg: "rgba(139,92,246,0.1)",
  },
  event: {
    label: "Evento",
    icon: LuCalendarDays,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.1)",
  },
  comparative: {
    label: "Comparativo",
    icon: LuChartBarBig,
    color: "#f59e0b",
    bg: "rgba(245, 120, 11, 0.1)",
  },
};

type ReportAction = "view" | "download" | "delete";

interface AdminReportInlineCardProps {
  report: ReportItem;
  detailPath: string;
  onAction?: (value: ReportAction, report: ReportItem) => void;
}

const AdminReportInlineCard: React.FC<AdminReportInlineCardProps> = ({
  report,
  detailPath,
  onAction,
}) => {
  const fmt = report.format ?? "pdf";
  const statusCfg = REPORT_STATUS_CONFIG[report.status ?? "generated"];
  const typeCfg = REPORT_TYPE_CONFIG[report.type];
  const TypeIcon = typeCfg.icon;

  const formatImage =
    FORMAT_IMAGES[fmt] ?? images.generic_images.icons.files.pdf.default;

  const avatarBg = report.createdBy
    ? getAvatarColor(report.createdBy)
    : "#64748b";
  const avatarFg = report.createdBy
    ? getAvatarTextColor(report.createdBy)
    : "#fff";

  const dropdownHeader = report.createdBy ? (
    <div className={styles.dropdownCreatedBy}>
      <span className={styles.dropdownCreatedByLabel}>Criado por</span>
      <div className={styles.dropdownCreatedByAuthor}>
        <ProfileAvatar
          size={26}
          backgroundColor={avatarBg}
          iconColor={avatarFg}
        />
        <span className={styles.dropdownCreatedByName}>{report.createdBy}</span>
      </div>
    </div>
  ) : null;

  const dropdownActions = useMemo<ActionDropdownOption<ReportAction>[]>(
    () => [
      {
        label: "Ver detalhes",
        value: "view",
        icon: LuExternalLink,
        variant: "default",
      },
      {
        label: "Download",
        value: "download",
        icon: LuDownload,
        variant: "default",
        hasBottomDivider: true,
      },
      {
        label: "Excluir",
        value: "delete",
        icon: LuTrash2,
        variant: "danger",
      },
    ],
    [],
  );

  const handleSelect = (value: ReportAction) => {
    onAction?.(value, report);
  };

  return (
    <div className={styles.row}>
      <CardLink
        to={detailPath}
        linkLabel={`Ver detalhes do relatório ${report.title}`}
        className={styles.rowLink}
      >
        <div className={styles.content}>
          {/* Format icon */}
          <div className={styles.formatBlock}>
            <div className={styles.formatIcon}>
              <img
                src={formatImage}
                alt={`${fmt} file icon`}
                className={styles.formatImage}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    images.generic_images.icons.files.pdf.default;
                }}
              />
            </div>
          </div>

          {/* Title + meta */}
          <div className={styles.info}>
            <span className={styles.title}>{report.title}</span>
            <div className={styles.meta}>
              <div className={styles.metaRow}>
                {/* Report type badge */}
                <span
                  className={styles.typeBadge}
                  style={{ color: typeCfg.color, background: typeCfg.bg }}
                >
                  <TypeIcon size={14} />
                  {typeCfg.label}
                </span>

                {report.createdAt && (
                  <span className={styles.metaItem}>
                    {formatRelativeTimeFromNow(report.createdAt)}
                  </span>
                )}
                {report.fileSizeKb != null && (
                  <span className={styles.metaItem}>
                    {formatFileSize(report.fileSizeKb)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Status badge — full label on wider viewports */}
          <span
            className={styles.statusBadge}
            style={{
              color: statusCfg.color,
              background: statusCfg.bg,
              borderColor: statusCfg.border,
            }}
          >
            <span
              className={styles.statusDot}
              style={{ background: statusCfg.color }}
            />
            {statusCfg.label}
          </span>

          {/* Status icon — compact fallback */}
          <span
            className={styles.statusCompact}
            style={{
              borderColor: statusCfg.border,
              background: statusCfg.bg,
              color: statusCfg.color,
            }}
            title={statusCfg.label}
          >
            {<statusCfg.iconCompact size={14} />}
          </span>
        </div>
      </CardLink>

      <div className={styles.dropdownCol}>
        <ActionDropdown
          actions={dropdownActions}
          onSelect={handleSelect}
          variant="toggle-icon-light"
          iconSize={17}
          ariaLabel={`Ações do relatório ${report.title}`}
          dropdownMaxWidth={220}
          header={dropdownHeader}
        />
      </div>
    </div>
  );
};

export default AdminReportInlineCard;
