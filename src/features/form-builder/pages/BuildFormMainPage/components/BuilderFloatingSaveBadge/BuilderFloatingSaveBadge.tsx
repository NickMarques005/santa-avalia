import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./BuilderFloatingSaveBadge.module.scss";
import SaveAndVersionStatus from "@/features/form-builder/components/SaveAndVersionStatus";
import {
  useFormBuilderSaveStatus,
  useFormBuilderVersionStatus,
} from "@/app/stores/form-builder/hooks/useFormBuilderStore";

// Badge flutuante de status de salvamento (+ indicador de nova versão),
// ancorado no topo-centro do canvas. Usado quando a tela é estreita demais
// para o badge inline do header (ver FormBuilderWorkspaceHeader, que mostra
// a versão inline em telas maiores).
const BuilderFloatingSaveBadge: React.FC = () => {
  const { status, lastSavedAt } = useFormBuilderSaveStatus();
  const { visible: versionBadgeVisible } = useFormBuilderVersionStatus();
  const isVisible = status !== "idle" || versionBadgeVisible;

  return (
    <div className={styles.wrapper}>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={styles.floatingBadge}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <SaveAndVersionStatus
              status={status}
              lastSavedAt={lastSavedAt}
              showTimestamp={false}
              compact
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BuilderFloatingSaveBadge;
