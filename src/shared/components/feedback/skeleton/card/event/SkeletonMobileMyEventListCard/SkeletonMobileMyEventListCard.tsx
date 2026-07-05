import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonMobileMyEventListCard.module.scss";

const SkeletonMobileMyEventListCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.imageWrapper}>
      <SkeletonBox
        style={{ position: "absolute", inset: 0, width: "auto", height: "auto" }}
        radius="8px 0 0 8px"
      />
    </div>
    <div className={styles.content}>
      <SkeletonBox height={13} width="78%" variant="surface" animationDelay="0.07s" />
      <SkeletonBox height={13} width="52%" variant="surface" animationDelay="0.11s" />
      <div className={styles.infoRow}>
        <SkeletonBox height={11} width={11} radius={3} variant="surface" animationDelay="0.15s" />
        <SkeletonBox height={11} width="45%" variant="surface" animationDelay="0.15s" />
      </div>
      <div className={styles.statsRow}>
        <SkeletonBox height={10} width="28%" radius={4} variant="surface" animationDelay="0.19s" />
        <div className={styles.dot} />
        <SkeletonBox height={10} width="30%" radius={4} variant="surface" animationDelay="0.22s" />
      </div>
    </div>
  </div>
);

export default SkeletonMobileMyEventListCard;