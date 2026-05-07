import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./PrintOptionsError.module.scss";
import { PrintOptionsErrorProps } from "./types";

const PrintOptionsError: React.FC<PrintOptionsErrorProps> = ({ error }) => {
  return (
    <AnimatePresence>
      {error && (
        <motion.div
          className={styles.container}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.errorBox}>
            <span className={styles.icon}>⚠️</span>
            <p className={styles.message}>
              {error.message || "Erro ao preparar impressão"}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PrintOptionsError;