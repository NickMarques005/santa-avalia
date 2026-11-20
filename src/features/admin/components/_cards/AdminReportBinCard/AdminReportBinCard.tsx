import React from "react";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import clsx from "clsx";
import { LuRotateCcw, LuTrash2 } from "react-icons/lu";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import Button from "@/shared/components/controls/toggle/button/Button";
import { getAvatarColor, getAvatarTextColor } from "@/features/admin/constants/user-status.map.labels";
import { REPORT_FORMAT_IMAGES } from "@/features/reports/constants/reportFormatImages";
import { getReportOrigin } from "@/features/reports/helpers/getReportOrigin";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { daysUntilPurge, formatPurgeIn, formatRemovedAgo } from "@/features/reports/helpers/formatTrashRetention";
import { ReportOriginBadge, ReportTypeBadge } from "../../_badges/ReportBadges";
import AdminReportCardDropdown from "../shared/AdminReportCardDropdown";
import type { BinReportItem } from "@/features/admin/types/adminReport.types";
import type { AdminReportCardBaseProps } from "../adminReportCard.types";
import styles from "./AdminReportBinCard.module.scss";

// Falta pouco para a purga automática: a faixa vira vermelha mais forte.
const URGENT_DAYS = 7;

const AdminReportBinCard: React.FC<AdminReportCardBaseProps> = ({
  report: item,
  selectionMode = false,
  isSelected = false,
  isPending = false,
  onToggleSelect,
  onAction,
}) => {
  const report = item as BinReportItem;
  const subject = getReportSubject(report);
  const creatorName = report.createdByName ?? "Usuário removido";
  const isUrgent = daysUntilPurge(report.purgeAt) <= URGENT_DAYS;

  return (
    <article
      className={clsx(
        styles.card,
        selectionMode && styles.selectable,
        isSelected && styles.selected,
        isPending && styles.pending,
      )}
      onClick={selectionMode ? () => onToggleSelect?.(report.id) : undefined}
      role={selectionMode ? "button" : undefined}
      aria-pressed={selectionMode ? isSelected : undefined}
    >
      <div className={clsx(styles.banner, isUrgent && styles.urgent)}>
        <LuTrash2 size={14} />
        <span>
          Removido {formatRemovedAgo(report.deletedAt)}
          {report.deletedByName ? ` por ${report.deletedByName}` : ""} · exclusão definitiva {formatPurgeIn(report.purgeAt)}
        </span>
      </div>

      <div className={styles.body}>
        {selectionMode && (
          <div className={styles.checkbox} onClick={(e) => e.stopPropagation()}>
            <DefaultCheckbox
              checked={isSelected}
              onChange={() => onToggleSelect?.(report.id)}
              ariaLabel={`Selecionar relatório ${report.title}`}
            />
          </div>
        )}
        <img className={styles.formatIcon} src={REPORT_FORMAT_IMAGES[report.format]} alt={report.format.toUpperCase()} />

        <div className={styles.info}>
          <h3 className={styles.title} title={report.title}>
            {report.title}
          </h3>
          <p className={styles.line}>
            {[getReportOriginInfo(report).name, subject?.label].filter(Boolean).join(" · ") || "Sem origem"}
          </p>
          <div className={styles.meta}>
            <ProfileAvatar
              size={22}
              avatarImage={report.createdByAvatar ?? undefined}
              backgroundColor={getAvatarColor(creatorName)}
              iconColor={getAvatarTextColor(creatorName)}
            />
            <span className={styles.metaText}>{creatorName}</span>
            <span className={styles.metaText}>{formatReportFileSize(report.fileSizeKb)}</span>
            <ReportTypeBadge type={report.type} />
            <ReportOriginBadge origin={getReportOrigin(report)} />
          </div>
        </div>

        {!selectionMode && (
          <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
            <Button variant="outline" scheme="admin" size="sm" leftIcon={LuRotateCcw} onClick={() => onAction("restore", report)}>
              Restaurar
            </Button>
            <Button variant="outline" scheme="danger" size="sm" onClick={() => onAction("permanent_delete", report)}>
              Excluir definitivamente
            </Button>
            <AdminReportCardDropdown report={report} mode="bin" onAction={onAction} />
          </div>
        )}
      </div>
    </article>
  );
};

export default AdminReportBinCard;
