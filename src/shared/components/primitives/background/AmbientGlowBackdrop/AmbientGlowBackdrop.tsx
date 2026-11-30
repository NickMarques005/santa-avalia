import clsx from "clsx";
import styles from "./AmbientGlowBackdrop.module.scss";
import type { AmbientGlowBackdropProps } from "./types";

/**
 * Fundo decorativo escuro com luz ambiente: base vinho, cúpula de luz difusa no topo, dois brilhos que derivam
 * devagar, grade fina e vinheta lateral. Só CSS (sem WebGL). Preenche o pai posicionado e não captura cliques.
 */
const AmbientGlowBackdrop = ({ className }: AmbientGlowBackdropProps) => (
  <div className={clsx(styles.backdrop, className)} aria-hidden>
    <div className={styles.base} />
    <div className={styles.dome} />
    <div className={clsx(styles.glow, styles.glowWarm)} />
    <div className={clsx(styles.glow, styles.glowDeep)} />
    <div className={styles.grid} />
    <div className={styles.vignette} />
  </div>
);

export default AmbientGlowBackdrop;
