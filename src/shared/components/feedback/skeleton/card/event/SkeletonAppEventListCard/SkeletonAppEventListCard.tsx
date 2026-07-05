import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonAppEventListCard.module.scss";

const SkeletonAppEventListCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.thumbnailWrapper}>
      <SkeletonBox
        style={{ position: "absolute", inset: 0, width: "auto", height: "auto" }}
        radius={10}
      />
    </div>
    <div className={styles.content}>
      <SkeletonBox height={17} width="68%" variant="surface" animationDelay="0.07s" />
      <div className={styles.infoBlock}>
        <div className={styles.infoRow}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.12s" />
          <SkeletonBox height={13} width="55%" variant="surface" animationDelay="0.12s" />
        </div>
        <div className={styles.infoRow}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.16s" />
          <SkeletonBox height={13} width="50%" variant="surface" animationDelay="0.16s" />
        </div>
      </div>
      <div className={styles.statsRow}>
        <SkeletonBox height={13} width="22%" variant="surface" animationDelay="0.2s" />
        <SkeletonBox
          height={22}
          width={22}
          radius="50%"
          variant="surface"
          animationDelay="0.22s"
          style={{ marginLeft: "auto" }}
        />
      </div>
      <SkeletonBox height={11} width="36%" variant="surface" animationDelay="0.26s" />
    </div>
  </div>
);

export default SkeletonAppEventListCard;