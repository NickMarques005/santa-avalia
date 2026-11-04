import React from "react";
import styles from "./SessionSection.module.scss";

interface SessionSectionProps {
  isLoading: boolean;
  isEmpty: boolean;
  emptyTitle: string;
  emptyContent: React.ReactNode;
  children: React.ReactNode;
}

// Estados comuns das secoes do card (carregando / vazio); com dados, renderiza o conteudo.
const SessionSection: React.FC<SessionSectionProps> = ({
  isLoading,
  isEmpty,
  emptyTitle,
  emptyContent,
  children,
}) => {
  if (isLoading) return <div className={styles.skeleton} aria-busy="true" />;
  if (isEmpty) {
    return (
      <div className={styles.section}>
        <h4 className={styles.title}>{emptyTitle}</h4>
        <div className={styles.empty}>{emptyContent}</div>
      </div>
    );
  }
  return <>{children}</>;
};

export default SessionSection;
