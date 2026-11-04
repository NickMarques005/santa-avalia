import React from "react";
import clsx from "clsx";
import { LuArrowDown, LuArrowUp } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import styles from "./PrimaryGridStatCard.module.scss";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import { PrimaryGridStatCardProps } from "./types";

const toneClassMap: Record<string, string> = {
  red: styles.toneRed,
  amber: styles.toneAmber,
  violet: styles.toneViolet,
  green: styles.toneGreen,
  blue: styles.toneBlue,
  slate: styles.toneSlate,
};

const DEFAULT_HERO_COLOR = { from: "#eb4d5a", to: "#bc234a" };

const PrimaryGridStatCard: React.FC<PrimaryGridStatCardProps> = ({
  icon: Icon,
  tone = "red",
  theme = "light",
  variant = "default",
  heroColor = DEFAULT_HERO_COLOR,
  layout = "stacked",
  value,
  valueLabel,
  title,
  description,
  trend,
  buttonLabel,
  onButtonClick,
  onClick,
  isLoading,
  className,
}) => {
  const TrendIcon = trend?.direction === "down" ? LuArrowDown : LuArrowUp;
  const isHero = variant === "hero";
  // tone so faz sentido em default/outline. hero tem paleta propria via heroColor.
  const toneClass = !isHero ? toneClassMap[tone] : undefined;

  const heroStyle = isHero
    ? ({
        "--hero-from": heroColor.from,
        "--hero-to": heroColor.to,
      } as React.CSSProperties)
    : undefined;

  const renderTrend = () =>
    trend &&
    !isLoading && (
      <span
        className={clsx(
          styles.trend,
          trend.tone === "negative" ? styles.trendDown : styles.trendUp,
        )}
      >
        <TrendIcon size={12} />
        {trend.label}
      </span>
    );

  const renderInline = () => (
    <>
      <div className={styles.inlineTopRow}>
        <div className={styles.inlineValueGroup}>
          {Icon && (
            <span
              className={clsx(styles.iconWrap, styles.iconWrapSm, toneClass)}
            >
              <Icon size={18} />
            </span>
          )}
          <span className={styles.value}>
            {isLoading ? <SkeletonBox width="2.5em" height="1em" radius="8px" /> : value}
          </span>
          {valueLabel && (
            <span className={styles.valueLabel}>{valueLabel}</span>
          )}
        </div>
      </div>

      <h4 className={styles.title}>{title}</h4>
      {description && <p className={styles.description}>{description}</p>}

      {trend && <div className={styles.trendFooter}>{renderTrend()}</div>}
    </>
  );

  const renderStacked = () => (
    <>
      <div className={styles.topRow}>
        {Icon && (
          <span className={clsx(styles.iconWrap, toneClass)}>
            <Icon size={20} />
          </span>
        )}
        {renderTrend()}
      </div>

      <div className={styles.valueRow}>
        <span className={styles.value}>
          {isLoading ? <SkeletonBox width="2.5em" height="1em" radius="8px" /> : value}
        </span>
        {valueLabel && <span className={styles.valueLabel}>{valueLabel}</span>}
      </div>

      <h4 className={styles.title}>{title}</h4>
      {description && <p className={styles.description}>{description}</p>}

      {buttonLabel && (
        <button
          type="button"
          className={styles.actionButton}
          onClick={onButtonClick}
        >
          {buttonLabel}
          <MdArrowOutward size={16} />
        </button>
      )}
    </>
  );

  return (
    <div
      className={clsx(
        styles.card,
        styles[theme],
        styles[variant !== "default" ? variant : ""],
        styles[`layout-${layout}`],
        onClick && styles.clickable,
        className,
      )}
      style={heroStyle}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {layout === "inline" ? renderInline() : renderStacked()}
    </div>
  );
};

export default PrimaryGridStatCard;
