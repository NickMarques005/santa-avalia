import React from "react";
import clsx from "clsx";
import styles from "./PostEventStatCard.module.scss";
import type { PostEventStatCardProps } from "./types";
import { LuChevronRight } from "react-icons/lu";

const PostEventStatCard: React.FC<PostEventStatCardProps> = ({
  icon: Icon,
  label,
  value,
  valueUnit,
  description,
  className,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.header}>
        <div className={styles.iconWrap}>
          <Icon size={19} color="currentColor" />
        </div>
        <span className={styles.label}>{label}</span>
        <LuChevronRight size={16} className={styles.chevron} aria-hidden="true" />
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {valueUnit && <span className={styles.valueUnit}>{valueUnit}</span>}
      </div>

      {description && <span className={styles.description}>{description}</span>}
    </div>
  );
};

export default PostEventStatCard;
