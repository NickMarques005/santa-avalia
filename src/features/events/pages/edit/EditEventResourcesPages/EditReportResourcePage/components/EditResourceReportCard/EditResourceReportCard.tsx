import React, { useState } from "react";
import clsx from "clsx";
import { LuClock, LuHardDrive, LuLayers } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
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

interface EditResourceReportCardProps extends ReportItemActionHandlers {
  report: ReportItem;
}

const EditResourceReportCard: React.FC<EditResourceReportCardProps> = ({
  report,
  ...handlers
}) => {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const typeConfig = TYPE_CONFIG[report.type];
  const TypeIcon = typeConfig.icon;
  const format = REPORT_FORMAT_CONFIG[report.format];
  const FormatIcon = format.icon;
  const origin = REPORT_ORIGIN_BADGE[getReportOrigin(report)];
  const blocksCount = report.blocks?.length ?? 0;

  return (
    <div
      className={styles.card}
      data-hover-reveal-root
      onClick={() => handlers.onOpenReport?.(report)}
      role="button"
      tabIndex={0}
      style={
        {
          "--accent": typeConfig.accent,
          "--accent-light": typeConfig.accentLight,
        } as React.CSSProperties
      }
    >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          <ActionDropdown
            iconOnly
            buttonVariant="filled"
            buttonScheme="white"
            buttonSize="sm"
            iconSize={18}
            showChevron={false}
            actions={getReportItemActions(report)}
            onSelect={(value) =>
              handleReportItemAction(value, report, handlers)
            }
            onOpenChange={setActionsMenuOpen}
            dropdownMaxWidth={260}
            ariaLabel={`Ações de ${report.title}`}
          />
        }
      >
        <div className={clsx(styles.cover, styles.coverFallback, styles.coverAccent)}>
          <TypeIcon size={32} />
          <span className={styles.coverCorner}>
            <FormatIcon size={13} />
            {format.label}
          </span>
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge
              label={origin.label}
              variant={origin.variant}
              icon={origin.icon}
            />
            <span className={styles.tagBadge}>{typeConfig.label}</span>
          </div>

          <div className={styles.titleRow}>
            <h3 className={styles.title}>{report.title}</h3>
          </div>
          <p className={styles.description}>
            {report.description ?? REPORT_TYPE_DESCRIPTIONS[report.type]}
          </p>
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <span className={styles.metaItem}>
              <LuHardDrive size={14} />{" "}
              {formatReportFileSize(report.fileSizeKb)}
            </span>

            <div className={styles.footerMeta}>
              {blocksCount > 0 && (
                <span className={styles.metaItem} title="Peças incluídas">
                  <LuLayers size={14} /> {blocksCount}
                </span>
              )}
              {report.createdAt && (
                <span className={styles.metaItem}>
                  <LuClock size={13} />{" "}
                  {formatCompactRelativeTime(report.createdAt)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditResourceReportCard;
