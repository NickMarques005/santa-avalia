import React from "react";
import { LuSettings2 } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import styles from "./FormAssignmentSettingsSection.module.scss";

interface FormAssignmentSettingsSectionProps {
  item: SessionFormAssignmentItem;
}

const FormAssignmentSettingsSection: React.FC<
  FormAssignmentSettingsSectionProps
> = ({ item }) => {
  return (
    <ContentSection title="Configurações do vínculo" groupIcon={LuSettings2}>
      <div className={styles.settingsGrid}>
        <div className={styles.settingItem}>
          <span className={styles.settingLabel}>Modo de acesso</span>
          <span className={styles.settingValue}>
            {item.accessMode === "open"
              ? "Aberto — qualquer avaliador do evento"
              : "Restrito — só os avaliadores selecionados"}
          </span>
        </div>
        <div className={styles.settingItem}>
          <span className={styles.settingLabel}>Período da sessão</span>
          <span className={styles.settingValue}>
            {item.restrictedToSessionPeriod
              ? "Restrito — avaliação só dentro da janela da sessão designada"
              : "Informativo — avaliação liberada em todo o período do evento"}
          </span>
        </div>
        <div className={styles.settingItem}>
          <span className={styles.settingLabel}>Peso relativo</span>
          <span className={styles.settingValue}>
            {item.relativeWeight != null ? item.relativeWeight : "Não definido"}
          </span>
        </div>
      </div>
    </ContentSection>
  );
};

export default FormAssignmentSettingsSection;
