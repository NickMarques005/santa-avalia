import React from "react";
import { CircularProgress } from "@mui/material";
import styles from "./BaseLoader.module.scss";
import { BaseLoaderProps } from "./types";

const BaseLoader: React.FC<BaseLoaderProps> = ({
  size = 15,
  loading = true,
  className = "",
  style = {},
  color = "#ffffff",
  showLabel = false,
  label = "Carregando",
  labelClassName,
  labelColor,
  labelFontSize,
}) => {
  if (!loading) return null;

  return (
    <div className={`${styles.loaderContainer} ${className}`} style={style}>
      <CircularProgress
        size={size}
        sx={{ color }}
        aria-label="Ícone de carregamento"
        data-testid="base-loader"
      />
      {showLabel && (
        <p
          className={`${styles.label} ${labelClassName || ""}`}
          style={{
            color: labelColor,
            fontSize: labelFontSize,
          }}
        >
          {label}
          <span className={styles.dot}>.</span>
          <span className={styles.dot}>.</span>
          <span className={styles.dot}>.</span>
        </p>
      )}
    </div>
  );
};

export default BaseLoader;