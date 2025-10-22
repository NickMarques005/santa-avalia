import styles from "./SkeletonHorizontalEventCard.module.scss";

const SkeletonHorizontalEventCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.image} />
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <div className={styles.lineShort} />
          <div className={styles.lineMedium} />
          <div className={styles.lineLong} />
          <div className={styles.lineThick} />
        </div>
      </div>
      <div className={styles.sideAction} />
    </div>
  );
};

export default SkeletonHorizontalEventCard;