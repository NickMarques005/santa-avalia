import React from "react";
import styles from "./RefreshLoader.module.scss";
import { RefreshLoaderProps } from "./types";
import { RiRefreshLine } from "react-icons/ri";

const RefreshLoader: React.FC<RefreshLoaderProps> = ({
  size = 16,
  color,
  className,
}) => {
  const style = {
    ["--refresh-size" as any]: `${size}px`,
  };
  return (
    <span
      className={`${styles.refreshWrap} ${className ?? ""}`}
      style={style}
      aria-hidden
    >
      {/* BaseIcon normalmente renderiza um <svg> — className será aplicada ao svg */}
      <RiRefreshLine size={size} className={styles.refreshIcon} color={color} />
    </span>
  );
};
export default RefreshLoader;
