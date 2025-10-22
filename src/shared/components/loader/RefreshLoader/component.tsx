import React from "react";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./RefreshLoader.module.scss";
import { RefreshLoaderProps } from "./types";

const RefreshLoader: React.FC<RefreshLoaderProps> = ({ size = 16, color, className }) => {
  const style = { ["--refresh-size" as any]: `${size}px` };

  return (
    <span className={`${styles.refreshWrap} ${className ?? ""}`} style={style} aria-hidden>
      {/* BaseIcon normalmente renderiza um <svg> — className será aplicada ao svg */}
      <BaseIcon name="RiRefreshLine" size={size} className={styles.refreshIcon} color={color} />
    </span>
  );
};

export default RefreshLoader;