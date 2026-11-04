import React from "react";
import clsx from "clsx";
import { LuStar } from "react-icons/lu";
import styles from "./ScoringIndicator.module.scss";
import { ScoringIndicatorProps } from "./types";

// Marca discreta de "possui pontuação" para cards sem o footer de peso
// visível. A cor vem do `theme-*` do ancestral, igual ao badge de obrigatória.
const ScoringIndicator: React.FC<ScoringIndicatorProps> = ({
  label = "Possui pontuação",
  className,
}) => (
  <span
    className={clsx(styles.indicator, "theme-badge-outline", className)}
    role="img"
    aria-label={label}
    title={label}
  >
    <LuStar size={16} color="currentColor" />
  </span>
);

export default ScoringIndicator;
