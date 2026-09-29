import React from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./EvaluationAutoSaveBadge.module.scss";
import AutoSaveIndicatorBadge from "@/shared/components/primitives/badge/AutoSaveIndicatorBadge";
import { useAutoSave } from "@/app/contexts/local/response-form/AutoSaveContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

/**
 * Badge flutuante de status de salvamento — mesmo padrão visual/estrutural
 * do form-builder (ver BuilderFloatingSaveBadge/SaveAndVersionStatus), só
 * que fora do EvaluationPageHeader de propósito: o header já concentra
 * timer + status da avaliação, então o autosave vive sobreposto à área de
 * conteúdo (montado por MakeEvaluationForm).
 *
 * Split responsivo em isLaptopDown, igual form-builder: telas largas
 * mostram o badge discreto no canto superior direito do conteúdo (com
 * timestamp); telas <= laptop centralizam um badge compacto flutuante.
 */
const EvaluationAutoSaveBadge: React.FC = () => {
  const { status, lastSavedAt } = useAutoSave();
  const { isLaptopDown } = useResponsive();

  const isVisible = status !== "idle";

  return (
    <div className={clsx(styles.wrapper, isLaptopDown ? styles.wrapperFloating : styles.wrapperInline)}>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <AutoSaveIndicatorBadge
              status={status}
              lastSavedAt={lastSavedAt}
              showTimestamp={!isLaptopDown}
              compact={isLaptopDown}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EvaluationAutoSaveBadge;
