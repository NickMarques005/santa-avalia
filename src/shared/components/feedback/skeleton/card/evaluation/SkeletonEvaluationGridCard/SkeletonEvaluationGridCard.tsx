import clsx from "clsx";
import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonEvaluationGridCard.module.scss";

const SkeletonEvaluationGridCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.media}>
      <SkeletonBox height="100%" radius={10} />
      <SkeletonBox className={styles.pill} height={25} width={96} radius={50} variant="surface" animationDelay="0.05s" />
      <SkeletonBox className={styles.dateTile} height={46} width={48} radius={8} variant="surface" animationDelay="0.08s" />
      <SkeletonBox className={styles.ring} height={58} width={58} radius="50%" variant="surface" animationDelay="0.08s" />
    </div>

    <div className={styles.body}>
      <div className={clsx(styles.row, styles.eyebrow)}>
        <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.1s" />
        <SkeletonBox height={10} width="45%" radius={4} variant="surface" animationDelay="0.1s" />
      </div>
      <div className={clsx(styles.row, styles.title)}>
        <SkeletonBox height={15} width="75%" variant="surface" animationDelay="0.13s" />
      </div>
      <div className={clsx(styles.row, styles.formRow)}>
        <SkeletonBox height={22} width={22} radius={6} variant="surface" animationDelay="0.16s" />
        <SkeletonBox height={12} width="42%" variant="surface" animationDelay="0.16s" />
        <SkeletonBox height={23} width={84} radius={50} variant="surface" animationDelay="0.18s" />
      </div>
      <div className={clsx(styles.row, styles.evaluatorRow)}>
        <SkeletonBox height={24} width={24} radius="50%" variant="surface" animationDelay="0.2s" />
        <SkeletonBox height={12} width="38%" variant="surface" animationDelay="0.2s" />
      </div>
    </div>

    <div className={styles.footer}>
      <div className={styles.meta}>
        <SkeletonBox height={14} width={14} radius={4} variant="surface" animationDelay="0.24s" />
        <SkeletonBox height={11} width="55%" radius={5} variant="surface" animationDelay="0.24s" />
      </div>
      <SkeletonBox height={36} width={96} radius={50} variant="surface" animationDelay="0.27s" />
    </div>
  </div>
);

export default SkeletonEvaluationGridCard;
