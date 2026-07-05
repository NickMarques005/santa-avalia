import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonMobileAppEventListCard.module.scss";

const SkeletonMobileAppEventListCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.thumbnailWrapper}>
      <SkeletonBox
        style={{ position: "absolute", inset: 0, width: "auto", height: "auto" }}
        radius="8px 0 0 8px"
      />
    </div>
    <div className={styles.content}>
      <SkeletonBox height={13} width="75%" variant="surface" animationDelay="0.07s" />
      <SkeletonBox height={13} width="50%" variant="surface" animationDelay="0.11s" />
      <div className={styles.statsRow}>
        <SkeletonBox height={10} width="25%" radius={4} variant="surface" animationDelay="0.15s" />
        <div className={styles.dot} />
        <SkeletonBox height={10} width="30%" radius={4} variant="surface" animationDelay="0.18s" />
      </div>
    </div>
  </div>
);

export default SkeletonMobileAppEventListCard;