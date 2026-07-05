import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonAppEventGridCard.module.scss";

const SkeletonAppEventGridCard = () => (
  <div className={styles.card} aria-hidden>
    <SkeletonBox height={180} radius={12} />
    <div className={styles.info}>
      <SkeletonBox height={17} width="72%" variant="surface" animationDelay="0.07s" />
      <div className={styles.infoBlock}>
        <div className={styles.infoRow}>
          <SkeletonBox height={14} width={14} radius={4} variant="surface" animationDelay="0.12s" />
          <SkeletonBox height={14} width="58%" variant="surface" animationDelay="0.12s" />
        </div>
        <div className={styles.infoRow}>
          <SkeletonBox height={14} width={14} radius={4} variant="surface" animationDelay="0.16s" />
          <SkeletonBox height={14} width="50%" variant="surface" animationDelay="0.16s" />
        </div>
      </div>
      <div className={styles.statsRow}>
        <SkeletonBox height={13} width="24%" variant="surface" animationDelay="0.2s" />
        <SkeletonBox
          height={22}
          width={22}
          radius="50%"
          variant="surface"
          animationDelay="0.22s"
          style={{ marginLeft: "auto" }}
        />
      </div>
      <SkeletonBox height={11} width="38%" variant="surface" animationDelay="0.26s" />
    </div>
  </div>
);

export default SkeletonAppEventGridCard;