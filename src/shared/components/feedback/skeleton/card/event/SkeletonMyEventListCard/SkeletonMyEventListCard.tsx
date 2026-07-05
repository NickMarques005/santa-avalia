import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonMyEventListCard.module.scss";

const SkeletonMyEventListCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.imageWrapper}>
      <SkeletonBox
        style={{ position: "absolute", inset: 0, width: "auto", height: "auto" }}
        radius="10px 0 0 10px"
      />
    </div>
    <div className={styles.content}>
      <SkeletonBox height={16} width="75%" variant="surface" animationDelay="0.07s" />
      <SkeletonBox height={16} width="52%" variant="surface" animationDelay="0.11s" />
      <div className={styles.infoRow}>
        <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.15s" />
        <SkeletonBox height={13} width="48%" variant="surface" animationDelay="0.15s" />
      </div>
      <div className={styles.statsRow}>
        <SkeletonBox height={11} width="25%" radius={5} variant="surface" animationDelay="0.19s" />
        <div className={styles.dot} />
        <SkeletonBox height={11} width="32%" radius={5} variant="surface" animationDelay="0.22s" />
      </div>
    </div>
  </div>
);

export default SkeletonMyEventListCard;