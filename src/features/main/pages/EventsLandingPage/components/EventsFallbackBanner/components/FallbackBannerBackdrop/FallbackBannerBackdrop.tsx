import React from "react";
import clsx from "clsx";
import styles from "./FallbackBannerBackdrop.module.scss";
import type { FallbackBannerBackdropProps } from "./types";

/** Fundo do banner em largura total: gradiente claro, grade de blocos de vidro e luzes rosé. */
const FallbackBannerBackdrop: React.FC<FallbackBannerBackdropProps> = ({ intenseSide }) => (
  <div className={clsx(styles.backdrop, styles[`intense-${intenseSide}`])} aria-hidden="true">
    <div className={styles.tiles} />
    <div className={styles.glow} />
  </div>
);

export default FallbackBannerBackdrop;
