import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useEditEventSettings } from "@/features/events/subfeatures/edit/contexts/EditEventSettingsContext";
import styles from "./SettingsSaveFooter.module.scss";

// Footer da página de Configurações
const SettingsSaveFooter: React.FC = () => {
  const { isDirty, isSaving, save, cancel } = useEditEventSettings();

  return (
    <AnimatePresence>
      {isDirty && (
        <motion.div
          className={styles.footer}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className={styles.message}>Você tem alterações não salvas.</span>
          <div className={styles.actions}>
            <Button
              variant="outline"
              scheme="neutral"
              size="sm"
              onClick={cancel}
              disabled={isSaving}
            >
              Cancelar
            </Button>
            <Button
              variant="filled"
              scheme="primary"
              size="sm"
              onClick={save}
              loading={isSaving}
            >
              Salvar Configurações
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SettingsSaveFooter;
