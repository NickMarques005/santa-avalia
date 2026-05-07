import styles from "./SkeletonPendingEventCard.module.scss";
import SkeletonBox from "../../box/SkeletonBox";

const SkeletonPendingEventCard = () => {
  return (
    <div className={styles.card}>
      {/* Top container */}
      <div className={styles.top}>
        <div className={styles.textBlock}>
          <SkeletonBox height="26px" width="60%" />
          <SkeletonBox height="16px" width="80%" />
          <SkeletonBox height="16px" width="50%" />
          <SkeletonBox height="24px" width="90%" />
        </div>
        <div className={styles.image} />
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomAction}>
          <SkeletonBox height="20px" width="100%" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonPendingEventCard;