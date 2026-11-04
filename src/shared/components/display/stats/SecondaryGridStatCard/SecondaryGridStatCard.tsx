import React from "react";
import classNames from "classnames";
import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";
import styles from "./SecondaryGridStatCard.module.scss";
import { SecondaryGridStatCardProps } from "./types";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";

const toneClassMap: Record<
  NonNullable<SecondaryGridStatCardProps["tone"]>,
  string
> = {
  red: styles.toneRed,
  amber: styles.toneAmber,
  violet: styles.toneViolet,
  green: styles.toneGreen,
  blue: styles.toneBlue,
  slate: styles.toneSlate,
};

const SecondaryGridStatCard: React.FC<SecondaryGridStatCardProps> = ({
  title,
  value,
  sublabel,
  icon: Icon,
  trend,
  trendLabel,
  variant = "default",
  tone,
  isLoading,
  onClick,
}) => {
  const variantClass =
    variant === "hero"
      ? styles.hero
      : variant === "outline"
        ? styles.outline
        : undefined;

  const toneClass = tone ? toneClassMap[tone] : undefined;

  return (
    <div
      className={classNames(
        styles.card,
        variantClass,
        toneClass,
        onClick && styles.clickable,
      )}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className={styles.header}>
        <div className={styles.titleRow}>
          {Icon && (
            <span className={styles.iconWrapper}>
              <Icon />
            </span>
          )}
          <span className={styles.title}>{title}</span>
        </div>
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>
          {isLoading ? <SkeletonBox width="2.5em" height="1em" radius="8px" /> : value}
        </span>
        {trend && trendLabel && !isLoading && (
          <span
            className={classNames(
              styles.trendBadge,
              trend === "up" ? styles.trendUp : styles.trendDown,
            )}
          >
            {trend === "up" ? <FiArrowUpRight /> : <FiArrowDownRight />}
            {trendLabel}
          </span>
        )}
      </div>

      {sublabel && <span className={styles.sublabel}>{sublabel}</span>}
    </div>
  );
};

export default SecondaryGridStatCard;
