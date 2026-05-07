import React from "react";
import styles from "./PillDisciplineCard.module.scss";
import clsx from "clsx";
import { PillDisciplineCardProps } from "./types";
import { MdCheck, MdSchool } from "react-icons/md";

const PillDisciplineCard: React.FC<PillDisciplineCardProps> = ({
  discipline,
  selected = false,
  disabled = false,
  onClick,
  showIcon = true,
  className,
}) => {
  return (
    <div
      className={clsx(
        styles.pill,
        selected && styles.pillSelected,
        disabled && styles.pillDisabled,
        className,
      )}
      onClick={disabled ? undefined : onClick}
    >
      {showIcon && (
        <div className={styles.icon}>
          {discipline.imageUrl ? (
            <img
              src={discipline.imageUrl}
              alt={discipline.name}
              className={styles.iconImage}
            />
          ) : (
            <MdSchool size={16} color="#fff" />
          )}
        </div>
      )}
      <span className={styles.name} title={discipline.name}>
        {discipline.name}
      </span>
      {selected && (
        <div className={styles.checkIcon}>
          <MdCheck size={16} color="#bd263f" />
        </div>
      )}
    </div>
  );
};

export default PillDisciplineCard;
