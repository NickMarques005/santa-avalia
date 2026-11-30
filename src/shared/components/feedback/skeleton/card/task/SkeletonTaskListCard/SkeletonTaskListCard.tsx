import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonTaskListCard.module.scss";

interface SkeletonTaskListCardProps {
  kind?: "default" | "event" | "my";
}

const SkeletonTaskListCard = ({ kind = "default" }: SkeletonTaskListCardProps) => {
  const isMy = kind === "my";

  const check = (
    <div className={styles.checkWrap}>
      <SkeletonBox height={isMy ? 40 : 44} width={isMy ? 40 : 44} radius={isMy ? 10 : 12} />
    </div>
  );

  const menu = <SkeletonBox height={38} width={38} radius="50%" variant="surface" animationDelay="0.04s" />;

  const title = (
    <div className={styles.title}>
      <SkeletonBox height={14} width="58%" variant="surface" animationDelay="0.08s" />
    </div>
  );

  const badges = (
    <div className={styles.badges}>
      <SkeletonBox height="100%" width={58} radius={999} variant="surface" animationDelay="0.12s" />
      <SkeletonBox height="100%" width={72} radius={999} variant="surface" animationDelay="0.14s" />
    </div>
  );

  const desc = (width: string, delay: string) => (
    <div className={styles.desc}>
      <SkeletonBox height={11} width={width} variant="surface" animationDelay={delay} />
    </div>
  );

  const metaColumn = (
    <div className={styles.metaColumn}>
      <SkeletonBox height="calc(0.8125rem * 1.5 + 0.375rem)" width={72} radius={999} variant="surface" animationDelay="0.2s" />
      <div className={styles.due}>
        <SkeletonBox height={11} width={64} variant="surface" animationDelay="0.24s" />
      </div>
    </div>
  );

  if (kind === "default") {
    return (
      <div className={`${styles.card} ${styles.default}`} aria-hidden>
        {check}
        <div className={styles.body}>
          <div className={styles.rowTop}>
            <div className={styles.titleContainer}>
              {title}
              {badges}
            </div>
            {menu}
          </div>
          <div>
            {desc("88%", "0.16s")}
            {desc("60%", "0.18s")}
          </div>
          <div className={styles.rowBottom}>
            <div className={styles.due}>
              <SkeletonBox height={13} width={13} radius={4} variant="surface" animationDelay="0.22s" />
              <SkeletonBox height={11} width={64} variant="surface" animationDelay="0.24s" />
            </div>
            {/* AvatarGroup com 3 avatares de 26px */}
            <SkeletonBox height={26} width={56} radius={999} variant="surface" animationDelay="0.26s" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${styles[kind] ?? ""}`} aria-hidden>
      {check}
      <div className={styles.main}>
        {title}
        {badges}
        {!isMy && (
          <SkeletonBox height="calc(0.75rem * 1.5 + 4px)" width="32%" radius={6} variant="surface" animationDelay="0.16s" />
        )}
        {desc("72%", "0.18s")}
      </div>
      {isMy ? (
        <>
          {metaColumn}
          {menu}
        </>
      ) : (
        <div className={styles.metaRow}>
          {metaColumn}
          {/* AvatarGroup com 3 avatares de 28px */}
          <SkeletonBox height={28} width={60} radius={999} variant="surface" animationDelay="0.26s" />
          {menu}
        </div>
      )}
    </div>
  );
};

export default SkeletonTaskListCard;
