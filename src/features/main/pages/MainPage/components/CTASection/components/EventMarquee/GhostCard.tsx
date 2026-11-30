import styles from "./ShowcaseCard.module.scss";
import { GhostCardProps } from "./types";

// Vaga livre: leva para o mesmo destino do "Começar Agora"
const GhostCard = ({ focusable, onStart }: GhostCardProps) => (
  <button
    type="button"
    className={`${styles.card} ${styles.ghost}`}
    onClick={onStart}
    tabIndex={focusable ? undefined : -1}
  >
    Seu evento aqui
  </button>
);

export default GhostCard;
