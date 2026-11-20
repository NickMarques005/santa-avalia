import React from "react";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import clsx from "clsx";
import { LuLink, LuRefreshCw, LuTriangleAlert } from "react-icons/lu";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import Button from "@/shared/components/controls/toggle/button/Button";
import {
  getAvatarColor,
  getAvatarTextColor,
} from "@/features/admin/constants/user-status.map.labels";
import { REPORT_FORMAT_IMAGES } from "@/features/reports/constants/reportFormatImages";
import { getReportOrigin } from "@/features/reports/helpers/getReportOrigin";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  ReportOriginBadge,
  ReportStatusBadge,
  ReportTypeBadge,
} from "../../_badges/ReportBadges";
import AdminReportCardDropdown from "../shared/AdminReportCardDropdown";
import type { AdminReportCardBaseProps } from "../adminReportCard.types";
import styles from "./AdminReportGridCard.module.scss";

const AdminReportGridCard: React.FC<AdminReportCardBaseProps> = ({
  report,
  selectionMode = false,
  isSelected = false,
  isPending = false,
  onToggleSelect,
  onAction,
}) => {
  const subject = getReportSubject(report);
  const originName = getReportOriginInfo(report).name;
  const creatorName = report.createdByName ?? "Usuário removido";
  const isFailed = report.status === "failed";

  // Em modo de seleção o card inteiro alterna a seleção; fora dele abre o detalhe.
  const handleClick = () =>
    selectionMode ? onToggleSelect?.(report.id) : onAction("view", report);

  return (
    <article
      className={clsx(
        styles.card,
        selectionMode && styles.selectable,
        isSelected && styles.selected,
        isPending && styles.pending,
      )}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={selectionMode ? isSelected : undefined}
      aria-label={`Relatório ${report.title}`}
    >
      <div className={styles.top}>
        {selectionMode && (
          <div className={styles.checkbox} onClick={(e) => e.stopPropagation()}>
            <DefaultCheckbox
              checked={isSelected}
              onChange={() => onToggleSelect?.(report.id)}
              ariaLabel={`Selecionar relatório ${report.title}`}
            />
          </div>
        )}
        <img
          className={styles.formatIcon}
          src={REPORT_FORMAT_IMAGES[report.format]}
          alt={report.format.toUpperCase()}
        />
        <div className={styles.badges}>
          <ReportTypeBadge type={report.type} />
          <ReportStatusBadge status={report.status} />
        </div>
        {!selectionMode && (
          <div className={styles.menu}>
            <AdminReportCardDropdown
              report={report}
              mode="manage"
              onAction={onAction}
              buttonVariant={"ghost"}
            />
          </div>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title} title={report.title}>
          {report.title}
        </h3>
        {originName && <p className={styles.line}>{originName}</p>}
        {subject && (
          <p
            className={clsx(styles.line, styles.subject)}
            title={subject.label}
          >
            <subject.icon size={13} />
            <span>{subject.label}</span>
          </p>
        )}
      </div>

      {isFailed && (
        <div className={styles.error} onClick={(e) => e.stopPropagation()}>
          <p className={styles.errorText}>
            <LuTriangleAlert size={14} />
            <span>
              {report.errorMessage || "Não foi possível gerar o relatório."}
            </span>
          </p>
          <Button
            variant="filled"
            scheme="danger"
            size="sm"
            leftIcon={LuRefreshCw}
            onClick={() => onAction("retry", report)}
          >
            Tentar novamente
          </Button>
        </div>
      )}

      <div className={styles.author}>
        <ProfileAvatar
          size={30}
          avatarImage={report.createdByAvatar ?? undefined}
          backgroundColor={getAvatarColor(creatorName)}
          iconColor={getAvatarTextColor(creatorName)}
        />
        <div className={styles.authorInfo}>
          <span className={styles.authorName}>{creatorName}</span>
          <span className={styles.authorMeta}>
            {[
              formatDateCompactLabel(report.createdAt),
              report.fileSizeKb
                ? formatReportFileSize(report.fileSizeKb)
                : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
        </div>
      </div>

      <div className={styles.footer}>
        <ReportOriginBadge origin={getReportOrigin(report)} />
        {report.activeShareCount > 0 && (
          <span className={styles.shares}>
            <LuLink size={13} />
            {report.activeShareCount === 1
              ? "1 link"
              : `${report.activeShareCount} links`}
          </span>
        )}
      </div>
    </article>
  );
};

export default AdminReportGridCard;
