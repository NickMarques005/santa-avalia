import clsx from "clsx";
import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonEvaluationListCard.module.scss";

const SkeletonEvaluationListCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.grid}>
      <div className={styles.thumb}>
        <SkeletonBox style={{ position: "absolute", inset: 0, width: "auto", height: "auto" }} radius={10} />
      </div>

      <div className={styles.main}>
        <div className={clsx(styles.row, styles.eyebrow)}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.06s" />
          <SkeletonBox height={10} width="40%" radius={4} variant="surface" animationDelay="0.06s" />
        </div>
        <div className={clsx(styles.row, styles.title)}>
          <SkeletonBox height={15} width="70%" variant="surface" animationDelay="0.09s" />
        </div>
      </div>

      <div className={clsx(styles.col, styles.form)}>
        <div className={clsx(styles.row, styles.formRow)}>
          <SkeletonBox height={22} width={22} radius={6} variant="surface" animationDelay="0.12s" />
          <SkeletonBox height={12} width="45%" variant="surface" animationDelay="0.12s" />
          <SkeletonBox className={styles.chip} height={23} width={84} radius={50} variant="surface" animationDelay="0.14s" />
        </div>
        <div className={clsx(styles.row, styles.evaluatorRow)}>
          <SkeletonBox height={24} width={24} radius="50%" variant="surface" animationDelay="0.16s" />
          <SkeletonBox height={12} width="40%" variant="surface" animationDelay="0.16s" />
        </div>
      </div>

      <div className={clsx(styles.col, styles.status)}>
        <SkeletonBox height={25} width={104} radius={50} variant="surface" animationDelay="0.18s" style={{ flexShrink: 0 }} />
        <div className={clsx(styles.row, styles.meta)}>
          <SkeletonBox height={11} width="70%" radius={5} variant="surface" animationDelay="0.2s" />
        </div>
      </div>

      <div className={styles.ring}>
        <div className={styles.ringDisc}>
          <SkeletonBox height="100%" radius="50%" variant="surface" animationDelay="0.22s" />
        </div>
      </div>
      <div className={styles.cta}>
        <SkeletonBox height={36} width={96} radius={50} variant="surface" animationDelay="0.24s" />
      </div>
      <div className={styles.menu}>
        <SkeletonBox height={32} width={32} radius="50%" variant="surface" animationDelay="0.26s" />
      </div>
    </div>
  </div>
);

export default SkeletonEvaluationListCard;
