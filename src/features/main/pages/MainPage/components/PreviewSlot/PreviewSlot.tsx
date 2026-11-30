import styles from "./PreviewSlot.module.scss";
import { PreviewSlotProps } from "./types";

// Moldura de imagem com aspect-ratio fixo: sem src vira placeholder de vidro,
// com src carrega a imagem no mesmo espaço (sem layout shift)
const PreviewSlot = ({ aspectRatio, src, alt, label, children, className }: PreviewSlotProps) => {
  const classes = `${styles.slot} ${src ? "" : styles.placeholder} ${className ?? ""}`;

  return (
    <div className={classes} style={{ aspectRatio }}>
      {src ? (
        <img className={styles.image} src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <div
          className={styles.placeholderBody}
          {...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
        >
          {label && <span className={styles.label}>{label}</span>}
        </div>
      )}
      {children}
    </div>
  );
};

export default PreviewSlot;
