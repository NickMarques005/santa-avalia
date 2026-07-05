import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonMyEventGridCard.module.scss";

const SkeletonMyEventGridCard = () => (
  <div className={styles.card} aria-hidden>
    <SkeletonBox
      style={{
        height: "auto",
        aspectRatio: "16 / 9",
        maxHeight: "144px",
        minHeight: "110px",
      }}
      radius={10}
    />
    <div className={styles.info}>
      <div className={styles.titleBlock}>
        <SkeletonBox
          height={15}
          width="80%"
          variant="surface"
          animationDelay="0.07s"
        />
        <SkeletonBox
          height={15}
          width="55%"
          variant="surface"
          animationDelay="0.12s"
        />
      </div>
      <div className={styles.infoRow}>
        <SkeletonBox
          height={14}
          width={14}
          radius={4}
          variant="surface"
          animationDelay="0.16s"
        />
        <SkeletonBox
          height={14}
          width="50%"
          variant="surface"
          animationDelay="0.16s"
        />
      </div>
      <div className={styles.statsRow}>
        <SkeletonBox
          height={12}
          width="26%"
          radius={6}
          variant="surface"
          animationDelay="0.2s"
        />
        <div className={styles.dot} />
        <SkeletonBox
          height={12}
          width="32%"
          radius={6}
          variant="surface"
          animationDelay="0.24s"
        />
      </div>
    </div>
  </div>
);

export default SkeletonMyEventGridCard;
