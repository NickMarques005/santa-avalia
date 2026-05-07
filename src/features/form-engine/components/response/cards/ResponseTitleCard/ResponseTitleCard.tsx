import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import styles from "./ResponseTitleCard.module.scss";
import { ResponseTitleCardProps } from "./types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  bannerRevealVariants,
  headerRevealVariants,
} from "../../../../constants/response-renderer.animations";

const ResponseTitleCard: React.FC<ResponseTitleCardProps> = ({
  title,
  description,
  bannerUrl,
  imageReferenceUrl,
  className,
}) => {
  const { isTabletSmallDown } = useResponsive();

  return (
    <>
      {bannerUrl && (
        <motion.div
          className={clsx(styles.bannerWrapper, "theme-banner-bg")}
          variants={bannerRevealVariants}
          initial="hidden"
          animate="visible"
        >
          <img
            src={bannerUrl}
            alt="Banner do formulário"
            className={styles.bannerImage}
          />
          {imageReferenceUrl && isTabletSmallDown && (
            <div className={styles.miniImageWrapper}>
              <img
                src={imageReferenceUrl}
                alt="Imagem de referência"
                className={styles.referenceImage}
              />
            </div>
          )}
        </motion.div>
      )}

      <motion.div
        className={clsx(styles.titleCard, className)}
        variants={headerRevealVariants}
        initial="hidden"
        animate="visible"
      >
        <div className={clsx(styles.accentBar, "theme-accent-bar")} />

        <div className={styles.content}>
          {imageReferenceUrl && !isTabletSmallDown && (
            <div className={styles.imageWrapper}>
              <img
                src={imageReferenceUrl}
                alt="Imagem de referência"
                className={styles.referenceImage}
              />
            </div>
          )}

          <div className={styles.infoContainer}>
            <h1 className={styles.title}>{title || "Formulário sem título"}</h1>

            {description && <p className={styles.description}>{description}</p>}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ResponseTitleCard;
