import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { StatCardProps } from "./types";
import styles from "./StatCard.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const StatCard: React.FC<StatCardProps> = ({
  title,
  subtitle,
  value,
  comment,
  icon,
  onClick,
  onViewMore,
}) => {

  const { isMobileLargeDown } = useResponsive();

  return (
    <div className={styles.statCard} role="group" aria-label={title}>
      <div className={styles.header}>
        <div className={styles.statHeaderInfo}>
          <div className={clsx(styles.iconBox)}>
            {icon ? <BaseIcon name={icon} size={20} color="#fff" /> : null}
          </div>
          {
            isMobileLargeDown && (
              <div className={styles.statHeaderTitleContainer}>
                {subtitle && <div className={styles.subtitle}>{subtitle}</div>}

                <div className={styles.title}>{title}</div>
              </div>
            )
          }
        </div>

        <div className={styles.headerActions}>
          <button
            className={styles.viewMoreBtn}
            aria-label={`Ver mais ${title}`}
            onClick={(e) => { e.stopPropagation(); onViewMore?.(); }}
            type="button"
          >
            <BaseIcon name="FaArrowUpRightFromSquare" size={14} color="#6b7280" />
          </button>
        </div>
      </div>

      <div className={styles.body} onClick={onClick}>
        {
          !isMobileLargeDown && <>
            {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
            <div className={styles.title}>{title}</div>
          </>
        }

        <div className={styles.valueRow}>
          <div className={styles.value}>{value}</div>
        </div>

        {comment && <div className={styles.comment}>{comment}</div>}
      </div>
    </div>
  );
};

export default StatCard;