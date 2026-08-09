import React, { CSSProperties } from "react";
import classNames from "classnames";
import styles from "./SecondaryGridStats.module.scss";
import { SecondaryGridStatsProps } from "./types";

const SecondaryGridStats: React.FC<SecondaryGridStatsProps> = ({
  children,
  columns = 4,
  gap = 18,
  minCardWidth = 220,
  columnsTablet = 2,
  gapTablet,
  minCardWidthTablet = 180,
  columnsMobile = 2,
  gapMobile,
  minCardWidthMobile = 140,
  className,
}) => {
  const cssVars = {
    "--scs-max-columns": columns,
    "--scs-gap": `${gap}px`,
    "--scs-min-card-width": `${minCardWidth}px`,
    "--scs-max-columns-tablet": columnsTablet,
    "--scs-gap-tablet": `${gapTablet ?? gap / 2}px`,
    "--scs-min-card-width-tablet": `${minCardWidthTablet}px`,
    "--scs-max-columns-mobile": columnsMobile,
    "--scs-gap-mobile": `${gapMobile ?? gap / 3}px`,
    "--scs-min-card-width-mobile": `${minCardWidthMobile}px`,
  } as CSSProperties;

  return (
    <div className={styles.container}>
      <div className={classNames(styles.grid, className)} style={cssVars}>
        {children}
      </div>
    </div>
  );
};

export default SecondaryGridStats;
