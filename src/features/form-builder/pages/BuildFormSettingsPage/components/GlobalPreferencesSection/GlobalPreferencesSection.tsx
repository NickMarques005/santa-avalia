import React from "react";
import { RiSettings3Line } from "react-icons/ri";
import { LuArrowRight } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import GlobalSettingRow from "@/features/settings/components/GlobalSettingRow";
import SettingsSectionComponent from "../SettingsSectionComponent";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { useCurrentBuildForm } from "@/features/form-builder/contexts/CurrentBuildFormContext";
import { isCoveredByEvent, resolveFormBuilderPrefs } from "@/features/form/helpers/resolveFormBuilderPrefs.helper";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { findGlobalSettingOption } from "@/features/settings/constants/formGlobalSettings.config";
import { FormThemeColor } from "@/features/form/types/form-theme.types";

// "Configurações globais" (Settings > Form Builder) resumidas aqui pra quem
// está dentro do builder não precisar sair pra alterá-las — mesmo hook
// (useFormGlobalSettings) da página completa, só que num card compacto com
// SOMENTE as preferências que afetam o form JÁ ABERTO em edição (as que só
// valem como seed pra formulários novos, ex. cor de tema/escala de nota,
// ficam de fora daqui e só aparecem na página completa via "Ver todas").
const RELEVANT_SETTING_KEYS = [
  "autoVersioningEnabled",
  "defaultQuestionsRequired",
  "confirmBeforeDeleteQuestion",
  "formSessionOnExit",
] as const;

interface GlobalPreferencesSectionProps {
  themeColor?: FormThemeColor;
}

const GlobalPreferencesSection: React.FC<GlobalPreferencesSectionProps> = ({ themeColor }) => {
  const { settings, isLoading, isUpdating, updateSettings } = useFormGlobalSettings();
  // Formulário de evento: o que o evento definiu vale para todos os editores e não é alterável aqui.
  const { currentForm, relatedEvent } = useCurrentBuildForm();
  const eventFormBuilder = currentForm?.type === "event" ? relatedEvent?.settings?.formBuilder : null;
  const effectiveSettings = resolveFormBuilderPrefs(settings, eventFormBuilder);

  return (
    <SettingsSectionComponent
      section={{
        id: "global-preferences",
        title: "Preferências globais",
        description: "Aplicadas a todos os formulários que você edita — não só este",
        icon: RiSettings3Line,
      }}
      headerRight={
        <ButtonLink
          to={CompleteSettingsPaths.FORM_BUILDER}
          variant="ghost"
          scheme="neutral"
          size="sm"
          rightIcon={LuArrowRight}
        >
          Ver todas
        </ButtonLink>
      }
    >
      {isLoading || !settings ? (
        <p>Carregando...</p>
      ) : (
        RELEVANT_SETTING_KEYS.map((settingKey) => {
          const option = findGlobalSettingOption(settingKey);
          if (!option) return null;
          const coveredByEvent = isCoveredByEvent(eventFormBuilder, settingKey);
          return (
            <GlobalSettingRow
              key={option.id}
              option={
                coveredByEvent
                  ? { ...option, description: "Definido pelo evento — vale para todos os formulários dele e não pode ser alterado aqui." }
                  : option
              }
              value={(effectiveSettings ?? settings)[settingKey]}
              onChange={(value) => updateSettings({ [settingKey]: value })}
              disabled={isUpdating || coveredByEvent}
              themeColor={themeColor}
            />
          );
        })
      )}
    </SettingsSectionComponent>
  );
};

export default GlobalPreferencesSection;
