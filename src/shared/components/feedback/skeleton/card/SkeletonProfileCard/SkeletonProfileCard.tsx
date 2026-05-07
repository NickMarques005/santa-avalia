import { FC } from "react";
import styles from "./SkeletonProfileCard.module.scss";
import { SkeletonProfileCardProps } from "./types";
import clsx from "clsx";

export const SkeletonProfileCard: FC<SkeletonProfileCardProps> = ({
  variant = "horizontal",
  cardHeight = "100%",
  avatarSize = "56px",
  titleWidth = "140px",
  subtitleWidth = "100px",
  style,
}) => {
  if (variant === "vertical") {
    return (
      <div
        className={clsx(styles.card, styles.cardVertical)}
        style={{ height: cardHeight, boxSizing: "border-box", ...style }}
      >
        <div 
          className={styles.skeletonAvatar}
          style={{ width: "100%", height: avatarSize }}
        />
        <div className={styles.details}>
          <div 
            className={styles.skeletonTitle}
            style={{ width: titleWidth }}
          />
          <div 
            className={styles.skeletonSubtitle}
            style={{ width: subtitleWidth }}
          />
          <div className={styles.skeletonBadge} />
        </div>
      </div>
    );
  }

  return (
    <div
      className={clsx(styles.card, styles.cardHorizontal)}
      style={{ height: cardHeight, boxSizing: "border-box", ...style }}
    >
      <div 
        className={styles.skeletonAvatarCircle}
        style={{ width: avatarSize, height: avatarSize }}
      />
      <div className={styles.detailsHorizontal}>
        <div className={styles.textGroup}>
          <div 
            className={styles.skeletonTitle}
            style={{ width: titleWidth }}
          />
          <div 
            className={styles.skeletonSubtitle}
            style={{ width: subtitleWidth }}
          />
        </div>
        <div className={styles.skeletonBadge} />
      </div>
    </div>
  );
};

export default SkeletonProfileCard;