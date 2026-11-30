import React from "react";
import styles from "./EditDisplaySettingsSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton/MuiSwitchButton";
import { EventSettings } from "@/shared/types/event/event.settings.types";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventSettingsUpdateService } from "@/features/events/hooks/useEventSettingsUpdateService";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { isEventClosedStatus } from "@/features/events/helpers/eventStatusHandler";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import {
  TbUserPlus,
  TbLayoutGrid,
  TbBook2,
  TbUsers,
} from "react-icons/tb";

interface EditDisplaySettingsSectionProps {
  settings?: EventSettings;
}

const SETTINGS_CONFIG: {
  key: string;
  icon: React.ElementType;
  label: string;
  description: string;
  value: (s?: EventSettings) => boolean;
  patch: (checked: boolean) => Partial<EventSettings>;
}[] = [
  {
    key: "registration",
    icon: TbUserPlus,
    label: "Inscrições abertas",
    description: "Permitir que novos membros solicitem entrada",
    value: (s) => !!s?.registration?.enabled,
    patch: (enabled) => ({ registration: { enabled } }),
  },
  {
    key: "showProjects",
    icon: TbLayoutGrid,
    label: "Exibir projetos",
    description: "Mostrar projetos na página pública do evento",
    value: (s) => !!s?.display?.showProjects,
    patch: (showProjects) => ({ display: { showProjects } }),
  },
  {
    key: "showDisciplines",
    icon: TbBook2,
    label: "Exibir disciplinas",
    description: "Mostrar disciplinas relacionadas ao evento",
    value: (s) => !!s?.display?.showDisciplines,
    patch: (showDisciplines) => ({ display: { showDisciplines } }),
  },
  {
    key: "showMembers",
    icon: TbUsers,
    label: "Exibir membros",
    description: "Mostrar lista de membros na página pública",
    value: (s) => !!s?.display?.showMembers,
    patch: (showMembers) => ({ display: { showMembers } }),
  },
];

const EditDisplaySettingsSection: React.FC<EditDisplaySettingsSectionProps> = ({
  settings,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;
  const { updateSettings, isUpdating } = useEventSettingsUpdateService({
    id: event?.id ?? "",
  });
  const { canManageSettings } = useEventManagementPermissions(event);
  const { error: toastError } = useRequestToast();
  // O backend congela `registration` quando o evento termina (exibição segue livre).
  const registrationLocked = isEventClosedStatus(event?.status);

  const handleToggle = async (patch: Partial<EventSettings>) => {
    try {
      await updateSettings(patch);
    } catch (err) {
      toastError(
        err instanceof Error
          ? err.message
          : "Não foi possível salvar a configuração.",
      );
    }
  };

  return (
    <div className={styles.sectionWrapper}>
      <ContentSection
        title="Configurações de Exibição"
        groupIcon={TbAdjustmentsHorizontal}
        groupIconSize={20}
        hasDivider={false}
      >
        <div className={styles.settingsList}>
          {SETTINGS_CONFIG.map(
            ({ key, icon: Icon, label, description, value, patch }) => (
              <div key={key} className={styles.settingRow}>
                <div className={styles.settingLeft}>
                  <div className={styles.settingIconBox}>
                    <Icon size={18} color="currentColor" />
                  </div>
                  <div className={styles.settingText}>
                    <span className={styles.settingLabel}>{label}</span>
                    <span className={styles.settingDescription}>
                      {description}
                    </span>
                  </div>
                </div>
                <MuiSwitchButton
                  checked={value(settings)}
                  size="small"
                  disabled={
                    !canManageSettings ||
                    isUpdating ||
                    (key === "registration" && registrationLocked)
                  }
                  onChange={(_, checked) => void handleToggle(patch(checked))}
                />
              </div>
            ),
          )}
        </div>
      </ContentSection>
    </div>
  );
};

export default EditDisplaySettingsSection;
