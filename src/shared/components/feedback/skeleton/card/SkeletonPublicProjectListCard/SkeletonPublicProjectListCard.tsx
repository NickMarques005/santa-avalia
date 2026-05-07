import React from "react";
import clsx from "clsx";
import styles from "./SkeletonPublicProjectListCard.module.scss";
import { SkeletonPublicProjectListCardProps } from "./types";

const SkeletonPublicProjectListCard: React.FC<SkeletonPublicProjectListCardProps> = ({
  className,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      {/* Image Skeleton */}
      <div className={styles.imageSkeleton}>
        <div className={styles.shimmer} />
      </div>

      {/* Content Skeleton */}
      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.header}>
            <div className={clsx(styles.skeletonLine, styles.titleLine)}>
              <div className={styles.shimmer} />
            </div>
            <div className={clsx(styles.skeletonLine, styles.descLine)}>
              <div className={styles.shimmer} />
            </div>
          </div>
          <div className={clsx(styles.skeletonLine, styles.statusBadge)}>
            <div className={styles.shimmer} />
          </div>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.stats}>
            <div className={clsx(styles.skeletonLine, styles.statLine)}>
              <div className={styles.shimmer} />
            </div>
            <div className={clsx(styles.skeletonLine, styles.statLine)}>
              <div className={styles.shimmer} />
            </div>
            <div className={clsx(styles.skeletonLine, styles.gradeLine)}>
              <div className={styles.shimmer} />
            </div>
          </div>

          <div className={styles.avatars}>
            {[1, 2, 3].map((i) => (
              <div key={i} className={styles.avatarSkeleton}>
                <div className={styles.shimmer} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonPublicProjectListCard;