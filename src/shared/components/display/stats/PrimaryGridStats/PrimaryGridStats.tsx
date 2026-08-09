import React, { CSSProperties } from "react";
import classNames from "classnames";
import styles from "./PrimaryGridStats.module.scss";
import { PrimaryGridStatsProps } from "./types";

const PrimaryGridStats: React.FC<PrimaryGridStatsProps> = ({
  children,
  columns = 4,
  gap = 20,
  minCardWidth = 260,
  columnsTablet = 2,
  gapTablet,
  minCardWidthTablet = 220,
  columnsMobile = 1,
  gapMobile,
  minCardWidthMobile = 200,
  className,
}) => {
  const cssVars = {
    "--pgs-max-columns": columns,
    "--pgs-gap": `${gap}px`,
    "--pgs-min-card-width": `${minCardWidth}px`,
    "--pgs-max-columns-tablet": columnsTablet,
    "--pgs-gap-tablet": `${gapTablet ?? gap / 2}px`,
    "--pgs-min-card-width-tablet": `${minCardWidthTablet}px`,
    "--pgs-max-columns-mobile": columnsMobile,
    "--pgs-gap-mobile": `${gapMobile ?? gap / 3}px`,
    "--pgs-min-card-width-mobile": `${minCardWidthMobile}px`,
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