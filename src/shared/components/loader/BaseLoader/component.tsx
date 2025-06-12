import { CircularProgress } from "@mui/material";
import styles from "./BaseLoader.module.scss";
import { BaseLoaderProps } from "./types";

const BaseLoader = ({
  size = 15,
  loading = true,
  className = "",
  style = {}
}: BaseLoaderProps) => {
  if (!loading) return null;

  return (
    <div className={`${styles.loaderContainer} ${className}`} style={style}>
      <CircularProgress
        size={size}
        color="inherit"
        aria-label="Ícone de carregamento"
        data-testid="base-loader"
      />
    </div>
  );
};

export default BaseLoader;
