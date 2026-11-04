import React from "react";
import clsx from "clsx";
import { LuClock, LuHardDrive, LuLayers } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_TYPE_DESCRIPTIONS } from "@/features/reports/constants/reportTypeVisuals";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import type { ReportItem } from "@/features/reports/types/report.types";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import {
  getReportItemActions,
  handleReportItemAction,
  ReportItemActionHandlers,
} from "../../constants/reportItem.actions";
import { REPORT_FORMAT_CONFIG } from "../../constants/reportFormat.config";
import { REPORT_ORIGIN_BADGE } from "../../constants/reportOrigin.config";
import { getReportOrigin } from "../../helpers/getReportOrigin.helper";
import styles from "../../../EditResourceCard.module.scss";

interface EditResourceReportListCardProps extends ReportItemActionHandlers {
  report: ReportItem;
}

// Linha de relatório para a visualização em lista (e mobile) — mesmos dados do card de grade, em horizontal.
const EditResourceReportListCard: React.FC<EditResourceReportListCardProps> = ({ report, ...handlers }) => {
  const typeConfig = TYPE_CONFIG[report.type];
  const TypeIcon = typeConfig.icon;
  const format = REPORT_FORMAT_CONFIG[report.format];
  const FormatIcon = format.icon;
  const origin = REPORT_ORIGIN_BADGE[getReportOrigin(report)];
  const blocksCount = report.blocks?.length ?? 0;

  return (
    <div
      className={styles.listCard}
      onClick={() => handlers.onOpenReport?.(report)}
      role="button"
      tabIndex={0}
      style={{ "--accent": typeConfig.accent, "--accent-light": typeConfig.accentLight } as React.CSSProperties}
    >
      <div className={clsx(styles.listLead, styles.listLeadTinted)}>
        <TypeIcon size={24} />
      </div>

      <div className={styles.listMain}>
        <div className={styles.listTitleRow}>
          <h3 className={styles.listTitle} title={report.title}>
            {report.title}
          </h3>
          <EventResourceStatusBadge label={origin.label} variant={origin.variant} icon={origin.icon} />
          <span className={styles.tagBadge}>{typeConfig.label}</span>
        </div>
        <p className={styles.listSub}>
          <span>{report.description ?? REPORT_TYPE_DESCRIPTIONS[report.type]}</span>
        </p>
      </div>

      <div className={styles.listMeta}>
        <span className={styles.metaItem}>
          <FormatIcon size={14} /> {format.label}
        </span>
        <span className={styles.metaItem}>
          <LuHardDrive size={14} /> {formatReportFileSize(report.fileSizeKb)}
        </span>
        {blocksCount > 0 && (
          <span className={styles.metaItem} title="Peças incluídas">
            <LuLayers size={14} /> {blocksCount}
          </span>
        )}
        {report.createdAt && (
          <span className={styles.metaItem}>
            <LuClock size={13} /> {formatCompactRelativeTime(report.createdAt)}
          </span>
        )}
      </div>

      <div className={styles.listActions} onClick={(e) => e.stopPropagation()}>
        <ActionDropdown
          iconOnly
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="md"
          showChevron={false}
          actions={getReportItemActions(report)}
          onSelect={(value) => handleReportItemAction(value, report, handlers)}
          dropdownMaxWidth={260}
          ariaLabel={`Ações de ${report.title}`}
        />
      </div>
    </div>
  );
};

export default EditResourceReportListCard;
