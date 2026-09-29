import React from "react";
import clsx from "clsx";
import styles from "./StatCardGrid.module.scss";
import { StatCardGridProps } from "./types";

// Grade responsiva (4→2→1 colunas por container-query) pra um conjunto de
// StatCard — layout puro, cada página decide quais/quantos cards renderizar
// como children.
const StatCardGrid: React.FC<StatCardGridProps> = ({ children, className }) => (
  <div className={clsx(styles.wrapper, className)}>
    <div className={styles.grid}>{children}</div>
  </div>
);

export default StatCardGrid;
