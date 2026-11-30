import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonReportTemplateCard.module.scss";

const SkeletonReportTemplateCard = () => (
  <div className={styles.card} aria-hidden>
    <div className={styles.cover}>
      <SkeletonBox height="100%" radius={0} />
      <SkeletonBox className={styles.coverIcon} height={34} width={34} radius={8} variant="surface" animationDelay="0.04s" />
      <SkeletonBox className={styles.formatChip} height="calc(0.75rem * 1.5 + 0.375rem)" width={56} radius={999} variant="surface" animationDelay="0.06s" />
      <SkeletonBox className={styles.templateBadge} height={32} width={32} radius="50%" variant="surface" animationDelay="0.06s" />
    </div>

    <div className={styles.body}>
      <div className={styles.contentWrap}>
        <div className={styles.title}>
          <SkeletonBox height={15} width="72%" variant="surface" animationDelay="0.08s" />
        </div>
        <div className={styles.badges}>
          <SkeletonBox height="100%" width={68} radius={999} variant="surface" animationDelay="0.12s" />
          <SkeletonBox height="100%" width={56} radius={999} variant="surface" animationDelay="0.14s" />
        </div>
        <div>
          <div className={styles.desc}>
            <SkeletonBox height={11} width="94%" variant="surface" animationDelay="0.16s" />
          </div>
          <div className={styles.desc}>
            <SkeletonBox height={11} width="62%" variant="surface" animationDelay="0.18s" />
          </div>
        </div>
        <div className={styles.meta}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.2s" />
          <SkeletonBox height={10} width={84} variant="surface" animationDelay="0.2s" />
        </div>
      </div>

      <div className={styles.footerWrap}>
        <div className={styles.divider} />
        <div className={styles.footer}>
          <div className={styles.meta}>
            <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.24s" />
            <SkeletonBox height={10} width={64} variant="surface" animationDelay="0.24s" />
          </div>
          <div className={styles.meta}>
            <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.26s" />
            <SkeletonBox height={10} width={56} variant="surface" animationDelay="0.26s" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default SkeletonReportTemplateCard;
