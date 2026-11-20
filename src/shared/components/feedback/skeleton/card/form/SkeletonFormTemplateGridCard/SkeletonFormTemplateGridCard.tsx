import SkeletonBox from "../../../box/SkeletonBox";
import styles from "./SkeletonFormTemplateGridCard.module.scss";

// Espelha o FormTemplateGridCard: capa de 140px, título, pill, contagens e rodapé.
const SkeletonFormTemplateGridCard = () => (
  <div className={styles.card} aria-hidden>
    <SkeletonBox height={140} width="100%" radius={0} />
    <div className={styles.content}>
      <SkeletonBox height={18} width="75%" variant="surface" animationDelay="0.07s" />
      <SkeletonBox height={20} width={72} radius={10} variant="surface" animationDelay="0.12s" />
      <div className={styles.row}>
        <SkeletonBox height={12} width={70} radius={6} variant="surface" animationDelay="0.16s" />
        <SkeletonBox height={12} width={86} radius={6} variant="surface" animationDelay="0.16s" />
      </div>
    </div>
    <div className={styles.footer}>
      <SkeletonBox height={13} width="35%" radius={6} variant="surface" animationDelay="0.2s" />
      <SkeletonBox height={12} width={80} radius={6} variant="surface" animationDelay="0.24s" />
    </div>
  </div>
);

export default SkeletonFormTemplateGridCard;
