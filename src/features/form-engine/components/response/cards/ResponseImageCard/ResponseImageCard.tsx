import React from "react";
import clsx from "clsx";
import styles from "./ResponseImageCard.module.scss";
import { ResponseImageCardProps } from "./types";

const ResponseImageCard: React.FC<ResponseImageCardProps> = ({
  content,
  className,
}) => {
  return (
    <div className={clsx(styles.imageCard, className)}>
      <div className={clsx(styles.borderAccent, "theme-border-accent")} />

      <div className={styles.content}>
        {content.title && <h3 className={styles.title}>{content.title}</h3>}

        {content.description && (
          <p className={styles.description}>{content.description}</p>
        )}

        {content.image?.url ? (
          <div
            className={clsx(
              styles.imageWrapper,
              styles[`align-${content.image.alignment || "start"}`],
            )}
          >
            <img
              src={content.image.url}
              alt={content.title || "Imagem"}
              className={styles.image}
              style={{
                maxWidth: content.image.width
                  ? `${content.image.width}px`
                  : "100%",
              }}
            />

            {content.caption && (
              <p className={styles.caption}>{content.caption}</p>
            )}
          </div>
        ) : (
          <div className={styles.noImage}>
            <p className={styles.noImageText}>Sem imagem</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResponseImageCard;
