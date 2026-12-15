import { CSSProperties } from "react";
import styles from "./FloatingCard.module.scss";
import { FloatingCardProps } from "./types";

// Card claro que flutua sobre a janela; entra escalonado (pela ordem) quando a aba fica ativa
const FloatingCard = ({ rotate = 0, order = 0, className, children }: FloatingCardProps) => (
  <div
    className={`${styles.card} ${className ?? ""}`}
    style={{ "--card-rotate": `${rotate}deg`, "--i": order } as CSSProperties}
  >
    {children}
  </div>
);

export default FloatingCard;
