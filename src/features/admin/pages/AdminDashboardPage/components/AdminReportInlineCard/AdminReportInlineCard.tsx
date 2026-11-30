import React, { useMemo } from "react";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import { formatFileSize } from "@/shared/utils/file/fileValidation";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import {
  getAvatarColor,
  getAvatarTextColor,
} from "@/features/admin/constants/user-status.map.labels";
import { ReportType } from "@/shared/types/report/report.types";
import type { AdminReportItem } from "@/features/admin/types/adminReport.types";
import type { AdminReportMenuAction } from "../../../../components/_cards/adminReportCard.types";
import { buildAdminReportMenuOptions } from "../../../../components/_cards/shared/adminReportMenuOptions";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import styles from "./AdminReportInlineCard.module.scss";
import images from "@/shared/utils/ui/images/images";
import { REPORT_FORMAT_IMAGES } from "@/features/reports/constants/reportFormatImages";

// Cor/ícone/rótulo do tipo vêm do TYPE_CONFIG (fonte única, a mesma dos badges da página de gerenciamento).
const getTypeVisual = (type: ReportType) => {
  const { label, icon, accent, accentRgb } = TYPE_CONFIG[type];
  return { label, icon, color: accent, bg: `rgba(${accentRgb},0.1)` };
};

interface AdminReportInlineCardProps {
  // A listagem do admin já resolve o autor (nome + avatar); `createdBy` é só o id.
  report: AdminReportItem;
  /** Clicar no card = "Ver detalhes". */
  onAction?: (value: AdminReportMenuAction, report: AdminReportItem) => void;
}

const AdminReportInlineCard: React.FC<AdminReportInlineCardProps> = ({
  report,
  onAction,
}) => {
  const fmt = report.format ?? "pdf";
  const statusCfg = REPORT_STATUS_CONFIG[report.status];
  const typeCfg = getTypeVisual(report.type);
  const TypeIcon = typeCfg.icon;

  const formatImage =
    REPORT_FORMAT_IMAGES[fmt] ?? images.generic_images.icons.files.pdf.default;

  const creatorName = report.createdByName ?? null;
  const avatarBg = creatorName ? getAvatarColor(creatorName) : "#64748b";
  const avatarFg = creatorName ? getAvatarTextColor(creatorName) : "#fff";

  const dropdownHeader = creatorName ? (
    <div className={styles.dropdownCreatedBy}>
      <span className={styles.dropdownCreatedByLabel}>Criado por</span>
      <div className={styles.dropdownCreatedByAuthor}>
        <ProfileAvatar
          size={26}
          avatarImage={report.createdByAvatar ?? undefined}
          backgroundColor={avatarBg}
          iconColor={avatarFg}
        />
        <span className={styles.dropdownCreatedByName}>{creatorName}</span>
      </div>
    </div>
  ) : null;

  // Mesmas opções (por status) da página de gerenciamento.
  const dropdownActions = useMemo(() => buildAdminReportMenuOptions(report, "manage"), [report]);

  const handleSelect = (value: AdminReportMenuAction) => {
    onAction?.(value, report);
  };

  return (
    <div className={styles.row}>
      <button
        type="button"
        onClick={() => onAction?.("view", report)}
        aria-label={`Ver detalhes do relatório ${report.title}`}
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
      </button>

      <div className={styles.dropdownCol}>
        <ActionDropdown
          actions={dropdownActions}
          onSelect={handleSelect}
          iconSize={17}
          iconOnly
          showChevron={false}
          ariaLabel={`Ações do relatório ${report.title}`}
          dropdownMaxWidth={220}
          header={dropdownHeader}
          buttonVariant={"ghost"}
        />
      </div>
    </div>
  );
};

export default AdminReportInlineCard;
