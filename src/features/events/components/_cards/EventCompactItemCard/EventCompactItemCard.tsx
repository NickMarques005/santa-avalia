import React from "react";
import clsx from "clsx";
import { BiCalendarStar } from "react-icons/bi";
import BaseCard from "@/shared/components/display/card/_base/BaseCard";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import { EventCompactItemCardProps } from "./types";
import styles from "./EventCompactItemCard.module.scss";

// Mesmo formato de PillDisciplineTemplateCard (card compacto/selecionável
// sobre BaseCard) — usado no picker de eventos de
// AddTemplateToEventsFloatingPanel.
const EventCompactItemCard: React.FC<EventCompactItemCardProps> = ({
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
      id={id ? `event-compact-${id}` : undefined}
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
        <div className={clsx(styles.icon, !avatarUrl && styles.iconFallback)}>
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className={styles.avatar} />
          ) : (
            <BiCalendarStar size={18} color="#fff" />
          )}
        </div>

        <div className={styles.textWrapper}>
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
          <span className={styles.already}>Já adicionado</span>
        ) : selected ? (
          <span className={styles.selectedLabel}>Selecionado</span>
        ) : null}
      </div>
    </BaseCard>
  );
};

export default React.memo(EventCompactItemCard);
