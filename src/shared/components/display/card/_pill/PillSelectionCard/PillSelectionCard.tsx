import React from "react";
import clsx from "clsx";
import styles from "./PillSelectionCard.module.scss";
import BaseCard from "@/shared/components/display/card/_base/BaseCard";
import { FaGraduationCap } from "react-icons/fa6";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import { PillSelectionCardProps } from "./types";

const PillSelectionCard: React.FC<PillSelectionCardProps> = ({
  id,
  name,
  description,
  avatarUrl,
  fallbackIcon: FallbackIcon = FaGraduationCap,
  fallbackIconColor = "#fff",
  iconBg = "#be415c",
  selectionMode = false,
  selected = false,
  disabled = false,
  disabledLabel = "Adicionado",
  selectedLabel = "Selecionado",
  ariaLabel,
  onToggleSelect,
  badge,
}) => {
  return (
    <BaseCard
      id={id ? `pill-selection-${id}` : undefined}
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
          <div className={styles.icon} style={{ background: iconBg }}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className={styles.avatar} />
            ) : (
              <FallbackIcon size={18} color={fallbackIconColor} />
            )}
          </div>
          {badge}
        </div>

        <div className={styles.textWrapper}>
          <NameWithTooltip text={name} />
          {description && <div className={styles.desc}>{description}</div>}
        </div>
      </div>

      <div className={styles.meta}>
        {disabled ? (
          <span className={styles.disabledLabel}>{disabledLabel}</span>
        ) : selected ? (
          <span className={styles.selectedLabel}>{selectedLabel}</span>
        ) : null}
      </div>
    </BaseCard>
  );
};

export default React.memo(PillSelectionCard);
