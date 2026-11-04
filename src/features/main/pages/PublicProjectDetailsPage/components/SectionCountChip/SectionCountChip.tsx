import React from "react";
import styles from "./SectionCountChip.module.scss";

interface SectionCountChipProps {
  count: number;
}

// Contador do cabeçalho das seções (Disciplinas, Equipe). Lista vazia não mostra "0".
const SectionCountChip: React.FC<SectionCountChipProps> = ({ count }) =>
  count > 0 ? <span className={styles.chip}>{count}</span> : null;

export default SectionCountChip;
