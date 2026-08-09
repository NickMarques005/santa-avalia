import React from "react";
import clsx from "clsx";
import { LuArrowDown, LuArrowUp } from "react-icons/lu";
import styles from "./FormBuilderStatCard.module.scss";
import { FormBuilderStatCardData } from "../../../../types/form-builder-overview.types";

interface FormBuilderStatCardProps extends FormBuilderStatCardData {
  className?: string;
}
const FormBuilderStatCard: React.FC<FormBuilderStatCardProps> = ({
  icon: Icon,
  tone,
  value,
  valueLabel,
  title,
  description,
  trend,
  className,
}) => {
  const TrendIcon = trend?.direction === "down" ? LuArrowDown : LuArrowUp;

  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.topRow}>
        <div className={styles.valueGroup}>
          <span className={clsx(styles.iconWrap, styles[`tone-${tone}`])}>
            <Icon size={18} />
          </span>
          <span className={styles.value}>{value}</span>
          <span className={styles.valueLabel}>{valueLabel}</span>
        </div>
      </div>

      <h4 className={styles.title}>{title}</h4>
      <p className={styles.description}>{description}</p>

      {trend && (
        <div className={styles.footer}>
          <span className={clsx(styles.trend, styles[`trend-${trend.tone}`])}>
            <TrendIcon size={12} />
            {trend.label}
          </span>
        </div>
      )}
    </div>
  );
};

export default FormBuilderStatCard;
