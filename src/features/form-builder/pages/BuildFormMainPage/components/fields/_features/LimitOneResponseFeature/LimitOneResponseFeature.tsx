import React from "react";
import clsx from "clsx";
import styles from "./LimitOneResponseFeature.module.scss";
import { LimitOneResponseFeatureProps } from "./types";
import { TbColumns1 } from "react-icons/tb";

const LimitOneResponseFeature: React.FC<LimitOneResponseFeatureProps> = ({
  themeColor = "blue",
  className,
}) => {
  return (
    <div
      className={clsx(styles.card, styles[`theme-${themeColor}`], className)}
    >
      <div className={styles.iconContainer}>
        <TbColumns1 size={20} color="currentColor" />
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>Limitar a uma resposta por coluna</h4>
        <p className={styles.description}>
          Cada coluna só poderá ser selecionada uma vez, garantindo respostas
          únicas em todas as linhas.
        </p>
      </div>
    </div>
  );
};

export default LimitOneResponseFeature;
