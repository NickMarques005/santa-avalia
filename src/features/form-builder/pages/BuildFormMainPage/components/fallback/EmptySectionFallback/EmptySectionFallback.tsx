import React from "react";
import styles from "./EmptySectionFallback.module.scss";
import { EmptySectionFallbackProps } from "./types";
import { TbFileTextSpark } from "react-icons/tb";

const EmptySectionFallback: React.FC<EmptySectionFallbackProps> = ({
  message = "Nenhuma questão adicionada",
}) => {
  return (
    <div className={styles.emptySection}>
      <div className={styles.iconWrapper}>
        <TbFileTextSpark
          size={32}
          color="currentColor"
          className={styles.emptyIcon}
        />
      </div>

      <div className={styles.content}>
        <p className={styles.title}>Oops! Essa seção está vazia</p>
        <p className={styles.description}>{message}</p>
      </div>
    </div>
  );
};
export default EmptySectionFallback;
