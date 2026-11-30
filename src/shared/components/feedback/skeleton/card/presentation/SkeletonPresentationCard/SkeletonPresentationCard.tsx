import clsx from "clsx";
import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonPresentationCard.module.scss";

const SkeletonPresentationCard = () => (
  <div className={styles.card} aria-hidden>
    <SkeletonBox height={140} radius={0} style={{ flexShrink: 0 }} />

    <div className={styles.body}>
      <div className={styles.content}>
        <div className={clsx(styles.row, styles.badges)}>
          <SkeletonBox height={24} width={84} radius={999} variant="surface" animationDelay="0.06s" />
          <SkeletonBox height={24} width={80} radius={999} variant="surface" animationDelay="0.08s" />
        </div>
        <div className={clsx(styles.row, styles.title)}>
          <SkeletonBox height={16} width="72%" variant="surface" animationDelay="0.11s" />
        </div>
        <div className={clsx(styles.row, styles.description)}>
          <SkeletonBox height={12} width="90%" variant="surface" animationDelay="0.14s" />
        </div>
        <div className={clsx(styles.row, styles.context)}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.17s" />
          <SkeletonBox height={11} width="42%" radius={5} variant="surface" animationDelay="0.17s" />
        </div>
      </div>

      <div className={styles.footerWrap}>
        <div className={styles.divider} />
        <div className={styles.footer}>
          <div className={styles.footerMeta}>
            <SkeletonBox height={15} width={34} radius={5} variant="surface" animationDelay="0.2s" />
            <SkeletonBox height={15} width={34} radius={5} variant="surface" animationDelay="0.22s" />
          </div>
          <SkeletonBox height={13} width={92} radius={5} variant="surface" animationDelay="0.24s" />
        </div>
      </div>
    </div>
  </div>
);

export default SkeletonPresentationCard;
