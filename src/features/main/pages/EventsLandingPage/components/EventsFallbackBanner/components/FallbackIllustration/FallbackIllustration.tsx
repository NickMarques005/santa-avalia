import React from "react";
import clsx from "clsx";
import styles from "./FallbackIllustration.module.scss";
import type { FallbackIllustrationProps } from "./types";

/** Mascote ancorado na base (a imagem é cortada embaixo) com sombra e ícones de vidro flutuando. */
const FallbackIllustration: React.FC<FallbackIllustrationProps> = ({ imageUrl, icons, className }) => (
  <div className={clsx(styles.illustration, className)} aria-hidden="true">
    <span className={styles.shadow} />
    <img src={imageUrl} alt="" className={styles.image} draggable={false} decoding="async" />
    {icons.map(({ icon: Icon, slot }) => (
      <span key={slot} className={clsx(styles.glassIcon, styles[`slot-${slot}`])}>
        <Icon />
      </span>
    ))}
  </div>
);

export default FallbackIllustration;
