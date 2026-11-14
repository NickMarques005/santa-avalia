import React from "react";
import clsx from "clsx";
import type { PresentationGeneralPanelProps } from "./types";
import styles from "./PresentationGeneralPanel.module.scss";

// Card da visão geral (preparo, participantes, detalhes): título opcional com um link de ação à direita.
const PresentationGeneralPanel: React.FC<PresentationGeneralPanelProps> = ({ title, action, className, children }) => (
  <section className={clsx(styles.panel, className)}>
    {title && (
      <header className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {action && (
          <button type="button" className={styles.action} onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </header>
    )}
    {children}
  </section>
);

export default PresentationGeneralPanel;
