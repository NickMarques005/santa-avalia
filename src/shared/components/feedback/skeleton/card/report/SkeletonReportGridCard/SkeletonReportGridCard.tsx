import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonReportGridCard.module.scss";

interface SkeletonReportGridCardProps {
  compact?: boolean;
}

// chip do preview: font × line-height 1.2 + padding vertical + borda
const chipHeight = (compact: boolean) =>
  compact ? "calc(0.64rem * 1.2 + 6px)" : "calc(0.7rem * 1.2 + 8px)";

const SkeletonReportGridCard = ({ compact = false }: SkeletonReportGridCardProps) => (
  <div className={`${styles.card} ${compact ? styles.compact : ""}`} aria-hidden>
    <div className={styles.preview}>
      <SkeletonBox height="100%" radius={0} />
      <SkeletonBox className={styles.formatChip} height={chipHeight(compact)} width={compact ? 30 : 36} radius={6} variant="surface" animationDelay="0.04s" />
      <SkeletonBox className={styles.statusChip} height={chipHeight(compact)} width={compact ? 52 : 64} radius={6} variant="surface" animationDelay="0.06s" />
      <SkeletonBox className={styles.illustration} height="56%" width="38%" radius={10} variant="surface" animationDelay="0.08s" />
    </div>

    <div className={styles.content}>
      <div className={styles.type}>
        <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.1s" />
        <SkeletonBox height={10} width="32%" variant="surface" animationDelay="0.1s" />
      </div>

      <div className={styles.title}>
        <SkeletonBox height={13} width="88%" variant="surface" animationDelay="0.14s" />
        <SkeletonBox height={13} width="56%" variant="surface" animationDelay="0.18s" />
      </div>

      <div className={styles.detail}>
        <SkeletonBox height={14} width={14} radius={4} variant="surface" animationDelay="0.2s" />
        <SkeletonBox height={11} width="52%" variant="surface" animationDelay="0.2s" />
      </div>

      <div className={styles.footer}>
        <div className={styles.origin}>
          <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.24s" />
          <SkeletonBox height={10} width={compact ? 48 : 96} variant="surface" animationDelay="0.24s" />
        </div>
        <SkeletonBox height={38} width={38} radius="50%" variant="surface" animationDelay="0.26s" />
      </div>
    </div>
  </div>
);

export default SkeletonReportGridCard;
