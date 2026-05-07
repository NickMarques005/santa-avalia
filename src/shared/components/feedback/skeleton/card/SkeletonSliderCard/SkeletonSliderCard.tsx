import React from "react";
import styles from "./SkeletonSliderCard.module.scss";

const SkeletonSliderCard: React.FC = () => {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonAvatar} />
      <div className={styles.skeletonContent}>
        <div className={styles.skeletonHeader}>
          <div className={styles.skeletonTextBlock}>
            <div className={styles.skeletonName} />
            <div className={styles.skeletonUsername} />
          </div>
          <div className={styles.skeletonIcon} />
        </div>
        <div className={styles.skeletonEvent} />
        <div className={styles.skeletonBadge} />
      </div>
    </div>
  );
};

export default SkeletonSliderCard;