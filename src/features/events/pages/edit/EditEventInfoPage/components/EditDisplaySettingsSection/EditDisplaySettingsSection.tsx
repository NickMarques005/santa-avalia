import React from "react";
import styles from "./EditDisplaySettingsSection.module.scss";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import MuiSwitchButton from "@/shared/mui/components/toggle/MuiSwitchButton/MuiSwitchButton";
import { EventSettings } from "@/shared/types/features/event/event.settings.types";
import { TbAdjustmentsHorizontal } from "react-icons/tb";
import {
  TbUserPlus,
  TbLayoutGrid,
  TbBook2,
  TbUsers,
  TbMessageCircle,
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
}[] = [
  {
    key: "registration",
    icon: TbUserPlus,
    label: "Inscrições abertas",
    description: "Permitir que novos membros solicitem entrada",
    value: (s) => !!s?.registration?.enabled,
  },
  {
    key: "showProjects",
    icon: TbLayoutGrid,
    label: "Exibir projetos",
    description: "Mostrar projetos na página pública do evento",
    value: (s) => !!s?.display?.showProjects,
  },
  {
    key: "showDisciplines",
    icon: TbBook2,
    label: "Exibir disciplinas",
    description: "Mostrar disciplinas relacionadas ao evento",
    value: (s) => !!s?.display?.showDisciplines,
  },
  {
    key: "showMembers",
    icon: TbUsers,
    label: "Exibir membros",
    description: "Mostrar lista de membros na página pública",
    value: (s) => !!s?.display?.showMembers,
  },
  {
    key: "chat",
    icon: TbMessageCircle,
    label: "Chat habilitado",
    description: "Permitir chat entre participantes do evento",
    value: (s) => !!s?.chat?.enabled,
  },
];

const EditDisplaySettingsSection: React.FC<EditDisplaySettingsSectionProps> = ({
  settings,
}) => {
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
            ({ key, icon: Icon, label, description, value }) => (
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
                  onChange={() => {}}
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
