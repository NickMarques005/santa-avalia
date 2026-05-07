import React from "react";
import clsx from "clsx";
import styles from "./FormPageProgressBar.module.scss";
import { FormPageProgressBarProps } from "./types";
import GenericProgressBar from "../GenericProgressBar";

const FormPageProgressBar: React.FC<FormPageProgressBarProps> = ({
  currentPage,
  totalPages,
  progress,
  mode,
  themeColor = "blue",
  className,
  barHeight = 6,
  sectionName,
}) => {
  // Classe de tema para fill
  const fillClassName = `theme-progress-fill-${themeColor}`;

  // Determina o label baseado no modo
  const getPageLabel = () => {
    if (mode === "pagination") {
      // Modo questão por questão
      const baseLabel = `Questão ${currentPage} de ${totalPages}`;

      // Se tiver nome da seção, adiciona
      if (sectionName) {
        return (
          <span className={styles.sectionLabel}>
            {baseLabel}
            <span className={styles.sectionNameSeparator}> • </span>
            <span className={styles.sectionName}>{sectionName}</span>
          </span>
        );
      }

      return <span className={styles.sectionLabel}>{baseLabel}</span>;
    }

    // Modo seção por seção (padrão)
    return (
      <span className={styles.sectionLabel}>
        Seção {currentPage} de {totalPages}
      </span>
    );
  };

  return (
    <div className={clsx(styles.sectionProgressBar, className)}>
      <div className={styles.progressInfo}>
        {getPageLabel()}
        <span className={styles.percentLabel}>
          {Math.round(progress)}%
        </span>
      </div>

      <GenericProgressBar
        progress={progress}
        height={barHeight}
        fillClassName={fillClassName}
        showLabel={false}
      />
    </div>
  );
};

export default FormPageProgressBar;