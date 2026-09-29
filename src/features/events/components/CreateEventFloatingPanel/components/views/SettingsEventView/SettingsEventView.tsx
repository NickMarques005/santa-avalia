import React from "react";
import styles from "./SettingsEventView.module.scss";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import SettingVisibilityGroup from "./components/SettingVisibilityGroup";
import SettingRolesGroup from "./components/SettingRolesGroup";
import SettingRegistrationGroup from "./components/SettingRegistrationGroup";
import SettingNotificationGroup from "./components/SettingNotificationGroup";

const SettingsEventView: React.FC = () => {
  return (
    <FormViewContainer stretch>
      <CustomWrapper>
        <ContentSection
          title="Configurações"
          description="Ajuste as preferências do evento: visibilidade, permissões por cargo e inscrições."
        >
          <div className={styles.gridGroup}>
            <SettingVisibilityGroup />
            <SettingRolesGroup />
            <SettingRegistrationGroup />
            <SettingNotificationGroup />
          </div>
        </ContentSection>
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default SettingsEventView;
