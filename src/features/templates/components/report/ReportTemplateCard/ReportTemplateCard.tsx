import React, { useState } from "react";
import clsx from "clsx";
import { LuClock, LuLayers, LuPuzzle, LuRepeat } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { REPORT_FORMAT_OPTIONS } from "@/features/reports/components/GenerateReportFloatingPanel/constants/generateReportPanel.constants";
import { useReportTypeDefinition } from "@/features/reports/services/useReportCatalog.api";
import TemplateBadge from "@/features/templates/components/TemplateBadge";
import { getTemplateVisibilityBadgeProps } from "@/features/templates/constants/templateVisibility.config";
import { ReportTemplateCardProps } from "./types";
import styles from "./ReportTemplateCard.module.scss";

const ReportTemplateCard: React.FC<ReportTemplateCardProps> = ({
  template,
  className,
  onOpen,
  actions = [],
  onSelectAction,
}) => {
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const type = TYPE_CONFIG[template.reportType];
  const TypeIcon = type.icon;
  const format = REPORT_FORMAT_OPTIONS.find((option) => option.value === template.format);
  const FormatIcon = format?.icon;
  const visibility = getTemplateVisibilityBadgeProps(template.visibility);

  const totalBlocks = useReportTypeDefinition(template.context ?? "event", template.reportType)?.blocks.length ?? 0;
  const blocksLabel =
    template.blocks === undefined
      ? "Todas as peças"
      : template.blocks.length === 0
        ? "Só o essencial"
        : `${template.blocks.length} de ${totalBlocks} peças`;

  const updatedLabel = template.updatedAt ? formatRelativeTimeFromNow(template.updatedAt) : "—";
  const usageLabel = template.usageCount > 0 ? `Usado ${template.usageCount}x` : "Nunca usado";

  return (
    <div
      className={clsx(styles.card, className)}
      data-hover-reveal-root
      onClick={() => onOpen?.(template)}
      role="button"
      tabIndex={0}
      aria-label={template.title}
    >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          actions.length > 0 && (
            <ActionDropdown
              iconOnly
              buttonVariant="filled"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onSelectAction?.(value)}
              onOpenChange={setActionsMenuOpen}
              ariaLabel={`Ações de ${template.title}`}
            />
          )
        }
      >
        <div
          className={styles.cover}
          style={{ "--type-accent": type.accent, "--type-glow": type.accentGlow } as React.CSSProperties}
        >
          <TypeIcon size={34} />
          {FormatIcon && (
            <span className={styles.formatChip} style={{ color: format?.iconColor }}>
              <FormatIcon size={13} /> {format?.label}
            </span>
          )}
          <TemplateBadge size="md" variant="solid" />
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <h3 className={styles.title} title={template.title}>
            {template.title}
          </h3>
          <div className={styles.badges}>
            <CustomBadge label={type.label} color={type.accent} bgColor={type.trackColor} size="sm" />
            <CustomBadge label={visibility.label} color={visibility.color} bgColor={visibility.bgColor} size="sm" />
          </div>

          {template.description && <p className={styles.description}>{template.description}</p>}

          <div className={styles.statsRow}>
            <span className={styles.statItem}>
              <LuPuzzle size={13} /> {blocksLabel}
            </span>
            {template.groupBy && (
              <span className={styles.statItem}>
                <LuLayers size={13} /> Por disciplina
              </span>
            )}
          </div>
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />
          <div className={styles.footer}>
            <span className={styles.metaItem}>
              <LuRepeat size={13} /> {usageLabel}
            </span>
            <span className={styles.metaItem}>
              <LuClock size={13} /> {updatedLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportTemplateCard;
