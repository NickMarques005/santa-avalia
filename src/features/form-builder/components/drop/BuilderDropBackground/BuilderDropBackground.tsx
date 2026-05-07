import React from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import styles from "./BuilderDropBackground.module.scss";
import { BuilderDropBackgroundProps } from "./types";

const BuilderDropBackground: React.FC<BuilderDropBackgroundProps> = ({
  isSection = false,
  minHeight,
  className,
}) => {
  return (
    <motion.div
      className={clsx(
        styles.dropBackground,
        "theme-drop-bg",
        isSection && styles.section,
        className,
      )}
      style={{ minHeight }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <div className={styles.backgroundPattern} />
      <div className={clsx(styles.pulseEffect, "theme-drop-pulse")} />
    </motion.div>
  );
};

export default BuilderDropBackground;
