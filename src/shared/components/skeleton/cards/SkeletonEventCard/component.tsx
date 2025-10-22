import styles from "./SkeletonEventCard.module.scss";

const SkeletonEventCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.image} />
      <div className={styles.textBlock}>
        <div className={styles.lineShort} />
        <div className={styles.lineMedium} />
        <div className={styles.lineLong} />
        <div className={styles.lineThick} />
      </div>
    </div>
  );
};

export default SkeletonEventCard;
