import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonTaskGridCard.module.scss";

interface SkeletonTaskGridCardProps {
  kind?: "default" | "event" | "my";
}

const SkeletonTaskGridCard = ({ kind = "default" }: SkeletonTaskGridCardProps) => {
  const isMy = kind === "my";

  const badges = (
    <div className={styles.badges}>
      <SkeletonBox height="100%" width={58} radius={999} variant="surface" animationDelay="0.12s" />
      <SkeletonBox height="100%" width={72} radius={999} variant="surface" animationDelay="0.14s" />
    </div>
  );

  const due = (
    <div className={styles.due}>
      <SkeletonBox height={11} width={64} variant="surface" animationDelay="0.24s" />
    </div>
  );

  return (
    <div className={`${styles.card} ${styles[kind] ?? ""}`} aria-hidden>
      <div className={styles.topRow}>
        <SkeletonBox height={isMy ? 40 : 44} width={isMy ? 40 : 44} radius={isMy ? 10 : 12} />
        <SkeletonBox height={38} width={38} radius="50%" variant="surface" animationDelay="0.04s" />
      </div>

      <div className={styles.content}>
        {kind === "default" ? (
          <div className={styles.header}>
            <div className={styles.title}>
              <SkeletonBox height={14} width="72%" variant="surface" animationDelay="0.08s" />
            </div>
            {badges}
          </div>
        ) : (
          <>
            <div className={styles.title}>
              <SkeletonBox height={14} width="72%" variant="surface" animationDelay="0.08s" />
            </div>
            {badges}
          </>
        )}

        {kind === "event" && (
          <SkeletonBox height="calc(0.75rem * 1.5 + 4px)" width="42%" radius={6} variant="surface" animationDelay="0.16s" />
        )}

        <div>
          <div className={styles.desc}>
            <SkeletonBox height={11} width="92%" variant="surface" animationDelay="0.18s" />
          </div>
          {kind === "default" && (
            <div className={styles.desc}>
              <SkeletonBox height={11} width="64%" variant="surface" animationDelay="0.2s" />
            </div>
          )}
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.footerLeft}>
          {kind === "default" ? (
            <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.22s" />
          ) : (
            <SkeletonBox height="calc(0.8125rem * 1.5 + 0.375rem)" width={72} radius={999} variant="surface" animationDelay="0.22s" />
          )}
          {!isMy && due}
        </div>
        {isMy && due}
        {/* largura do AvatarGroup com 3 avatares: 3 × 0.575 × size + 0.425 × size */}
        {kind === "default" && <SkeletonBox height={26} width={56} radius={999} variant="surface" animationDelay="0.26s" />}
        {kind === "event" && <SkeletonBox height={28} width={60} radius={999} variant="surface" animationDelay="0.26s" />}
      </div>
    </div>
  );
};

export default SkeletonTaskGridCard;
