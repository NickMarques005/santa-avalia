import React from "react";
import clsx from "clsx";
import { RiFileList3Line } from "react-icons/ri";
import { TbCube } from "react-icons/tb";
import { LuLayers, LuListChecks, LuArrowRight } from "react-icons/lu";
import { SuggestedFormTemplateCardProps } from "./types";
import styles from "./SuggestedFormTemplateCard.module.scss";
import { TEMPLATE_CARD_COLOR_THEME } from "@/features/templates/constants/template-card.colors";

const SuggestedFormTemplateCard: React.FC<SuggestedFormTemplateCardProps> = ({
  template,
  color,
  className,
  onSelect,
}) => {
  const theme = TEMPLATE_CARD_COLOR_THEME[color];

  return (
    <div
      className={clsx(styles.card, className)}
      onClick={() => onSelect?.(template)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.coverWrap}>
        <div className={styles.cover} style={{ background: theme.gradient }}>
          <RiFileList3Line size={30} color="rgba(255,255,255,0.9)" />
          <span className={styles.templateBadge}>
            <TbCube size={18} />
          </span>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <span
            className={styles.tagBadge}
            style={{ background: theme.badgeBg, color: theme.badgeColor }}
          >
            Template
          </span>

          <h3 className={styles.title}>{template.title}</h3>

          <div className={styles.statsRow}>
            <span className={styles.statItem}>
              <LuLayers size={15} /> {template.sectionsCount}
            </span>
            <span className={styles.statItem}>
              <LuListChecks size={15} /> {template.fieldCount}
            </span>
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.useLabel} style={{ color: theme.badgeColor }}>
            Usar template
            <LuArrowRight size={15} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default SuggestedFormTemplateCard;
