import { RiPaletteLine } from "react-icons/ri";
import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import SettingsSectionComponent from "@/features/form-builder/pages/BuildFormSettingsPage/components/SettingsSectionComponent";
import GlobalSettingRow from "@/features/settings/components/GlobalSettingRow";
import ThemeSidebarColorContent from "@/features/form-builder/components/BuilderThemeSidebar/components/ThemeSidebarColorContent";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import {
  FORM_GLOBAL_SETTINGS_SECTIONS,
  shouldShowGlobalOption,
} from "@/features/settings/constants/formGlobalSettings.config";
import { FormThemeColor } from "@/features/form/types/form-theme.types";
import styles from "./FormBuilderGlobalSettingsPage.module.scss";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader/BaseLoader";

const FormBuilderGlobalSettingsPage = () => {
  const { settings, isLoading, isUpdating, updateSettings } = useFormGlobalSettings();

  return (
    <SettingsMainContainer
      title="Form Builder"
      description="Preferências globais aplicadas a todos os formulários que você edita."
    >
      {isLoading || !settings ? (
        <BaseLoader color={"#666"}/>
      ) : (
        <div className={styles.sectionsWrapper}>
          {FORM_GLOBAL_SETTINGS_SECTIONS.map((section) => (
            <SettingsSectionComponent key={section.id} section={section}>
              {section.options
                .filter((option) => shouldShowGlobalOption(option, settings))
                .map((option) => (
                  <GlobalSettingRow
                    key={option.id}
                    option={option}
                    value={settings[option.settingKey as keyof typeof settings]}
                    onChange={(value) => updateSettings({ [option.settingKey]: value })}
                    disabled={isUpdating}
                    themeColor={"red"}
                  />
                ))}
            </SettingsSectionComponent>
          ))}

          <SettingsSectionComponent
            section={{
              id: "appearance",
              title: "Aparência",
              description: "Cor de tema aplicada por padrão a formulários novos",
              icon: RiPaletteLine,
            }}
          >
            <div className={styles.appearanceSection}>
              <ThemeSidebarColorContent
                selectedColor={settings.defaultThemeColor}
                onColorSelect={(color: FormThemeColor) =>
                  updateSettings({
                    defaultThemeColor:
                      color === settings.defaultThemeColor ? null : color,
                  })
                }
                compact
                itemsPerRow={5}
              />
            </div>
          </SettingsSectionComponent>
        </div>
      )}
    </SettingsMainContainer>
  );
};

export default FormBuilderGlobalSettingsPage;
