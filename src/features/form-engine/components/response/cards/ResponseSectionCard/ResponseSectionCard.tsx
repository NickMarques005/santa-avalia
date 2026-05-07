import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import styles from "./ResponseSectionCard.module.scss";
import { ResponseSectionCardProps } from "./types";
import { cardSlideInVariants } from "../../../../constants/card-response.animations";

const ResponseSectionCard: React.FC<ResponseSectionCardProps> = ({
  title,
  description,
  sectionNumber,
  totalSections,
  children,
  className,
}) => {
  return (
    <motion.div
      className={clsx(styles.sectionCard, className)}
      variants={cardSlideInVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
    >
      {sectionNumber !== undefined && totalSections !== undefined && (
        <div className={clsx(styles.sectionBadge, "theme-badge")}>
          Seção {sectionNumber} de {totalSections}
        </div>
      )}

      <div className={styles.sectionHeader}>
        <div className={clsx(styles.titleContainer, "theme-badge")}>
          <h2 className={styles.title}>{title || "Seção sem título"}</h2>
        </div>

        {description && (
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>{description}</p>
          </div>
        )}
      </div>

      <div className={styles.sectionBody}>{children}</div>
    </motion.div>
  );
};

export default ResponseSectionCard;
