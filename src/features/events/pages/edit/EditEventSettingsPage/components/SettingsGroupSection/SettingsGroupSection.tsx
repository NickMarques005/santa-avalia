import React from "react";
import styles from "./SettingsGroupSection.module.scss";
import {
  SETTINGS_VIEW_METADATA,
  SETTINGS_VIEWS,
} from "../../../../../types/edit/settings.view.types";
import { SettingsGroupSectionProps } from "./types";
import ActionPanel from "@/shared/components/composition/action-bar/ActionPanel";

const SettingsGroupSection: React.FC<SettingsGroupSectionProps> = ({
  onNavigate,
}) => {
  const settingsGroups = [
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.VISIBILITY],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.ROLES],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.CHAT],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.REGISTRATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.NOTIFICATIONS],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.EVALUATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.SUBMISSIONS],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.FORM_BUILDER],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.FEEDBACK],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.COLLABORATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.ADVANCED],
    //SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.ANALYTICS],
    //SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.SECURITY],
  ];

  return (
    <div className={styles.groupsSection}>
      <div className={styles.panelGrid}>
        {settingsGroups.map((group) => (
          <ActionPanel
            key={group.id}
            title={group.title}
            description={group.description}
            icon={group.icon}
            variant={"red"}
            onClick={() => onNavigate(group.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default SettingsGroupSection;
