import React from "react";
import clsx from "clsx";
import styles from "./EmptyCanvasFallback.module.scss";
import { EmptyCanvasFallbackProps } from "./types";
import { SiGoogleforms } from "react-icons/si";

const EmptyCanvasFallback: React.FC<EmptyCanvasFallbackProps> = ({
  onAddSection,
}) => {
  return (
    <div className={clsx(styles.emptyCanvas, "theme-empty-bg")}>
      <div className={styles.emptyState}>
        <SiGoogleforms
          size={64}
          className={clsx(styles.emptyIcon, "theme-icon-color")}
          color="currentColor"
        />
        <h3 className={styles.emptyTitle}>Comece criando seu formulário</h3>
        <p className={styles.emptyText}>
          Adicione uma seção para começar a construir suas questões de avaliação
        </p>
        <button
          type="button"
          className={clsx(styles.addSectionBtn, "theme-primary-btn")}
          onClick={onAddSection}
        >
          Adicionar Primeira Seção
        </button>
      </div>
    </div>
  );
};
export default EmptyCanvasFallback;
