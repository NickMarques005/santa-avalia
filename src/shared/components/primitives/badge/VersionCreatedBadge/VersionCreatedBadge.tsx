import React from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { LuGitBranch } from "react-icons/lu";
import styles from "./VersionCreatedBadge.module.scss";

interface VersionCreatedBadgeProps {
  visible: boolean;
  compact?: boolean;
  className?: string;
}

/** Badge "Nova versão criada" — ver `useFormBuilderVersionStatus` (aparece por alguns segundos, auto-hide). */
const VersionCreatedBadge: React.FC<VersionCreatedBadgeProps> = ({
  visible,
  compact = false,
  className,
}) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={clsx(styles.indicator, compact && styles.compact, className)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <div className={styles.iconWrapper}>
            <LuGitBranch size={14} color="currentColor" />
          </div>
          <span className={styles.statusText}>Nova versão criada</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VersionCreatedBadge;
