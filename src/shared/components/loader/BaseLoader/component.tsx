import { CircularProgress } from "@mui/material";
import styles from "./BaseLoader.module.scss";
import { BaseLoaderProps } from "./types";

const BaseLoader = ({
  size = 15,
  loading = true,
  className = "",
  style = {},
  color = "#ffffff"
}: BaseLoaderProps) => {
  if (!loading) return null;

  return (
    <div className={`${styles.loaderContainer} ${className}`} style={style}>
      <CircularProgress
        size={size}
        sx={{ color }}
        aria-label="Ícone de carregamento"
        data-testid="base-loader"
      />
    </div>
  );
};

export default BaseLoader;
