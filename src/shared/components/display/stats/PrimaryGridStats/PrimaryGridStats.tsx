import React, { CSSProperties } from "react";
import classNames from "classnames";
import styles from "./PrimaryGridStats.module.scss";
import { PrimaryGridStatsProps } from "./types";

// Colunas permitidas: 1, 2 ou 4 (evita 3 + 1 orfao).
const snapColumns = (n: number) => (n >= 4 ? 4 : n >= 2 ? 2 : 1);

const PrimaryGridStats: React.FC<PrimaryGridStatsProps> = ({
  children,
  columns = 4,
  gap = 20,
  columnsTablet = 2,
  gapTablet,
  columnsMobile = 2,
  gapMobile,
  className,
}) => {
  const cssVars = {
    "--pgs-max-columns": snapColumns(columns),
    "--pgs-gap": `${gap}px`,
    "--pgs-max-columns-tablet": snapColumns(columnsTablet),
    "--pgs-gap-tablet": `${gapTablet ?? gap / 2}px`,
    "--pgs-max-columns-mobile": snapColumns(columnsMobile),
    "--pgs-gap-mobile": `${gapMobile ?? gap / 3}px`,
  } as CSSProperties;

  return (
    <div className={styles.container}>
      <div className={classNames(styles.grid, className)} style={cssVars}>
        {children}
      </div>
    </div>
  );
};

export default PrimaryGridStats;