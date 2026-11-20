import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonFormOverviewGridCard.module.scss";

// Espelha o FormOverviewGridCard: capa de 140px, badges, título, descrição e rodapé (dono + contagens).
const SkeletonFormOverviewGridCard = () => (
  <div className={styles.card} aria-hidden>
    <SkeletonBox height={140} width="100%" radius={0} />
    <div className={styles.content}>
      <div className={styles.row}>
        <SkeletonBox height={22} width={84} radius={11} variant="surface" animationDelay="0.05s" />
        <SkeletonBox height={22} width={72} radius={11} variant="surface" animationDelay="0.05s" />
      </div>
      <SkeletonBox height={18} width="75%" variant="surface" animationDelay="0.1s" />
      <SkeletonBox height={13} width="55%" radius={6} variant="surface" animationDelay="0.14s" />
    </div>
    <div className={styles.footer}>
      <div className={styles.row}>
        <SkeletonBox height={22} width={22} radius="50%" variant="surface" animationDelay="0.18s" />
        <SkeletonBox height={12} width={60} radius={6} variant="surface" animationDelay="0.18s" />
      </div>
      <SkeletonBox height={12} width={90} radius={6} variant="surface" animationDelay="0.22s" />
    </div>
  </div>
);

export default SkeletonFormOverviewGridCard;
