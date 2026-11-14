import { FC } from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import SettingsSectionComponent from "./components/SettingsSectionComponent";
import SettingsOptionRow from "./components/SettingsOptionRow";
import GlobalPreferencesSection from "./components/GlobalPreferencesSection";
import PresentationGradesNotice from "./components/PresentationGradesNotice";
import styles from "./BuildFormSettingsPage.module.scss";
import { FORM_SETTINGS_CONFIG } from "@/features/form-builder/constants/formSettings.config";
import { useFormBuilderTheme } from "../../contexts/FormBuilderThemeContext";
import { useFormBuilderSettingsCollaboration } from "@/features/form-builder/hooks/settings/useFormBuilderSettingsCollaboration";
import clsx from "clsx";

const BuildFormSettingsPage: FC = () => {
  const { theme } = useFormBuilderTheme();
  const { entriesByObject, announceStart, announceStop } =
    useFormBuilderSettingsCollaboration();

  return (
    <div
      className={clsx(styles.container, theme.color && `theme-${theme.color}`)}
    >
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
                section={section}
                presenceEntries={entriesByObject.get(section.id) ?? []}
                onFocusSection={() =>
                  announceStart("settings-section", section.id)
                }
                onBlurSection={() => announceStop(section.id)}
              >
                {section.id === "evaluation" && <PresentationGradesNotice />}
                {section.options.map((option) => (
                  <SettingsOptionRow
                    key={option.id}
                    option={option}
                    themeColor={theme.color}
                  />
                ))}
              </SettingsSectionComponent>
            ))}

            <GlobalPreferencesSection themeColor={theme.color} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildFormSettingsPage;
