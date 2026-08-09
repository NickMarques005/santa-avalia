import { FC } from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import SettingsSectionComponent from "./components/SettingsSectionComponent";
import styles from "./BuildFormSettingsPage.module.scss";
import { FORM_SETTINGS_CONFIG } from "@/features/form-builder/constants/formSettings.config";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import clsx from "clsx";

const BuildFormSettingsPage: FC = () => {

  const { theme } = useFormBuilderTheme();

  return (
    <div className={clsx(styles.container, theme.color && `theme-${theme.color}`)}>
      <div className={clsx(styles.contentWrapper, "theme-canvas-bg")}>
        <div className={styles.content}>
          <SectionHeader
            title="Configurações do Formulário"
            description="Personalize como seu formulário será apresentado e como as respostas serão coletadas"
          />

          <div className={styles.sectionsWrapper}>
            {FORM_SETTINGS_CONFIG.map((section) => (
              <SettingsSectionComponent
                key={section.id}
                themeColor={theme.color}
                section={section}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildFormSettingsPage;