import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./StatProfileItem.module.scss";
import { StatProfileItemProps } from "./types";

const StatProfileItem: React.FC<StatProfileItemProps> = ({
  iconName,
  label,
  value = 0,
  description,
  className,
}) => {
  return (
    <div className={clsx(styles.statItem, className)} role="group" aria-label={label}>
      <div className={styles.iconWrap} aria-hidden>
        <BaseIcon name={iconName} size={18} color="#fff" />
      </div>

      <div className={styles.textWrap}>
        <div className={styles.value} title={String(value)}>
          {value}
        </div>
        <div className={styles.label}>{label}</div>
        {description && <div className={styles.description}>{description}</div>}
      </div>
    </div>
  );
};

export default StatProfileItem;