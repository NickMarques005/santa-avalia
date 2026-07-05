import React from "react";
import clsx from "clsx";
import styles from "./PillRemovableCard.module.scss";
import { FaGraduationCap } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import NameWithTooltip from "@/shared/components/display/tooltip/NameWithTooltip";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import { PillRemovableCardProps } from "./types";

const PillRemovableCard: React.FC<PillRemovableCardProps> = ({
  name,
  description,
  avatarUrl,
  fallbackIcon: FallbackIcon = FaGraduationCap,
  fallbackIconColor = "#fff",
  iconBg = "#be123c",
  onRemove,
  ariaLabel,
  className,
}) => {
  return (
    <div className={clsx(styles.pill, className)} role="listitem">
      <div className={styles.left}>
        <div className={styles.iconWrapper}>
          <div className={styles.icon} style={{ background: iconBg }}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={name} className={styles.avatar} />
            ) : (
              <FallbackIcon size={18} color={fallbackIconColor} />
            )}
          </div>
        </div>
        <div className={styles.textWrapper}>
          <NameWithTooltip text={name} />
          {description && <div className={styles.desc}>{description}</div>}
        </div>
      </div>

      {onRemove && (
        <div className={styles.meta}>
          <IconToggleButton
            icon={IoMdClose}
            iconSize={14}
            ariaLabel={ariaLabel ?? `Remover ${name}`}
            scheme="neutral"
            variant="ghost"
            size="sm"
            radius="circle"
            onClick={onRemove}
          />
        </div>
      )}
    </div>
  );
};

export default React.memo(PillRemovableCard);
