import { FeatureCardProps } from "./types";
import styles from "./FeatureCard.module.scss";

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIconContainer}>
        {Icon && <Icon color={"currentColor"} />}
      </div>

      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDescription}>{description}</p>
    </div>
  );
};

export default FeatureCard;
