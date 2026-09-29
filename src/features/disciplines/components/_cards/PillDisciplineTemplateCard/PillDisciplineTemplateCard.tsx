import React from "react";
import clsx from "clsx";
import styles from "./PillDisciplineTemplateCard.module.scss";
import { FaGraduationCap } from "react-icons/fa6";
import { PillDisciplineTemplateCardProps } from "./types";
import BaseCard from "@/shared/components/display/card/_base/BaseCard";
import { TbCube } from "react-icons/tb";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import cardStyles from "@/shared/components/display/card/_base/BaseCard/BaseCard.module.scss";

const PillDisciplineTemplateCard: React.FC<PillDisciplineTemplateCardProps> = ({
  id,
  name,
  description,
  avatarUrl,
  selectionMode = false,
  selected = false,
  disabled = false,
  ariaLabel,
  onToggleSelect,
}) => {
  return (
    <BaseCard
      id={id ? `pill-discipline-template-${id}` : undefined}
      as="button"
      ariaLabel={ariaLabel ?? name}
      selected={selected}
      disabled={disabled}
      onClick={() => !disabled && selectionMode && onToggleSelect?.()}
      className={clsx(
        styles.pill,
        selectionMode && styles.selectable,
        selected && styles.selected,
        disabled && styles.disabled,
      )}
    >
      <div className={styles.left}>
        <div className={styles.iconWrapper}>
          <div className={clsx(styles.icon, !avatarUrl && styles.iconFallback)}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className={styles.avatar} />
            ) : (
              <FaGraduationCap size={18} color="#fff" />
            )}
          </div>
          <div className={styles.templateBadge}>
            <TbCube size={12} color="#374151" />
          </div>
        </div>

        <div
          className={clsx(styles.textWrapper, cardStyles.interactive)}
          onClick={() => !disabled && selectionMode && onToggleSelect?.()} // Permite clicar no texto para selecionar, além do botão inteiro
        >
          <NameWithTooltip
            text={name}
            fontWeight={400}
            fontSize="0.9rem"
            color="#0f172a"
          />
          {description && <div className={styles.desc}>{description}</div>}
        </div>
      </div>

      <div className={styles.meta}>
        {disabled ? (
          <span className={styles.already}>Adicionado</span>
        ) : selected ? (
          <span className={styles.selectedLabel}>Selecionado</span>
        ) : null}
      </div>
    </BaseCard>
  );
};

export default React.memo(PillDisciplineTemplateCard);
