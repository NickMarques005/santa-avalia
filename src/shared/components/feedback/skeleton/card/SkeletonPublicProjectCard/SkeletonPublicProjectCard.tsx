import React from "react";
import clsx from "clsx";
import styles from "./SkeletonPublicProjectCard.module.scss";
import { SkeletonPublicProjectCardProps } from "./types";

const SkeletonPublicProjectCard: React.FC<SkeletonPublicProjectCardProps> = ({
  className,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      {/* Image Skeleton */}
      <div className={styles.imageSkeleton}>
        <div className={styles.shimmer} />
      </div>

      {/* Content Skeleton */}
      <div className={styles.contentSection}>
        {/* Title & Description */}
        <div className={styles.header}>
          <div className={clsx(styles.skeletonLine, styles.titleLine)}>
            <div className={styles.shimmer} />
          </div>
          <div className={clsx(styles.skeletonLine, styles.descLine)}>
            <div className={styles.shimmer} />
          </div>
          <div className={clsx(styles.skeletonLine, styles.descLineShort)}>
            <div className={styles.shimmer} />
          </div>
        </div>

        {/* Stats Row */}
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <div className={styles.iconSkeleton}>
              <div className={styles.shimmer} />
            </div>
            <div className={styles.statText}>
              <div className={clsx(styles.skeletonLine, styles.statValueLine)}>
                <div className={styles.shimmer} />
              </div>
              <div className={clsx(styles.skeletonLine, styles.statLabelLine)}>
                <div className={styles.shimmer} />
              </div>
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.statItem}>
            <div className={clsx(styles.skeletonLine, styles.gradeLine)}>
              <div className={styles.shimmer} />
            </div>
          </div>
        </div>

        {/* Members Section */}
        <div className={styles.membersSection}>
          <div className={clsx(styles.skeletonLine, styles.membersLabel)}>
            <div className={styles.shimmer} />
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

export default SkeletonPublicProjectCard;