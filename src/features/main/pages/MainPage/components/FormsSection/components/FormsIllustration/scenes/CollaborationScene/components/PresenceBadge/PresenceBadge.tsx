import styles from "./PresenceBadge.module.scss";
import InitialsAvatar from "../../../../../../../InitialsAvatar";

interface PresenceBadgeProps {
  name: string;
  color: string;
  className?: string;
}

// Quem está editando a questão, no canto de cima do card, como o
// ObjectPresenceBadge do builder: pill branca, anel na cor da pessoa e a
// bolinha de "ao vivo" piscando
const PresenceBadge = ({ name, color, className }: PresenceBadgeProps) => (
  <span className={`${styles.badge} ${className ?? ""}`}>
    <span className={styles.ring} style={{ color }}>
      <InitialsAvatar name={name} color={color} size={44} />
    </span>
  </span>
);

export default PresenceBadge;
