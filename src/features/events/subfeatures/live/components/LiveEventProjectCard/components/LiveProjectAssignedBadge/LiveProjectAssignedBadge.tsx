import React from "react";
import clsx from "clsx";
import { FaStar } from "react-icons/fa6";
import styles from "./LiveProjectAssignedBadge.module.scss";

interface LiveProjectAssignedBadgeProps {
  className?: string;
}

// Destaque "este projeto é seu pra avaliar" — pensado pra ficar sobre a capa
// do card (cor sólida + sombra pra manter contraste em qualquer imagem).
const LiveProjectAssignedBadge: React.FC<LiveProjectAssignedBadgeProps> = ({ className }) => (
  <span className={clsx(styles.badge, className)}>
    <FaStar size={11} />
    Designado a você
  </span>
);

export default LiveProjectAssignedBadge;
