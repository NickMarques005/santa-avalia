import React from "react";
import styles from "./SettingsEventView.module.scss";
import FormCustomWrapper from "@/shared/components/form/FormCustomWrapper";
import FormSection from "@/shared/components/form/FormSection";
import SettingVisibilityGroup from "./components/SettingVisibilityGroup";
import SettingRolesGroup from "./components/SettingRolesGroup";
import SettingChatGroup from "./components/SettingChatGroup";
import SettingRegistrationGroup from "./components/SettingRegistrationGroup";
import SettingNotificationGroup from "./components/SettingsNotificationGroup";

const SettingsEventView: React.FC = () => {
  return (
    <div className={styles.viewContainer}>
      <div className={styles.wrapper}>
        <FormCustomWrapper>
          <FormSection
            title="Configurações"
            description="Ajuste as preferências do evento: visibilidade, permissões por cargo, chat e inscrições."
          >
            <div className={styles.gridGroup}>
              <SettingVisibilityGroup />
              <SettingRolesGroup/>
              <SettingChatGroup />
              <SettingRegistrationGroup />
              <SettingNotificationGroup />
            </div>
          </FormSection>
        </FormCustomWrapper>
      </div>
    </div>
  );
};

export default SettingsEventView;