import React from "react";
import clsx from "clsx";
import styles from "./ResponseTitleDescriptionCard.module.scss";
import { ResponseTitleDescriptionCardProps } from "./types";

const ResponseTitleDescriptionCard: React.FC<
  ResponseTitleDescriptionCardProps
> = ({ content, className }) => {
  return (
    <div className={clsx(styles.textCard, className)}>
      <div className={clsx(styles.borderAccent, "theme-border-accent")} />

      <div className={styles.content}>
        {content.title && <h3 className={styles.title}>{content.title}</h3>}

        {content.description && (
          <p className={styles.description}>{content.description}</p>
        )}

        {!content.title && !content.description && (
          <p className={styles.emptyText}>Texto sem conteúdo</p>
        )}
      </div>
    </div>
  );
};

export default ResponseTitleDescriptionCard;
