import React from "react";
import styles from "./SettingsGroupSection.module.scss";
import {
  SETTINGS_VIEW_METADATA,
  SETTINGS_VIEWS,
} from "../../../../../types/edit/settings.view.types";
import { SettingsGroupSectionProps } from "./types";
import ActionPanel from "@/shared/components/composition/action-bar/ActionPanel";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useSettingsCollaboration } from "@/features/events/contexts/edit/SettingsCollaborationContext";

const SettingsGroupSection: React.FC<SettingsGroupSectionProps> = ({
  onNavigate,
  visibleGroups,
}) => {
  const { entriesBySection } = useSettingsCollaboration();

  const allGroups = [
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.VISIBILITY],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.ROLES],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.DISPLAY],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.REGISTRATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.NOTIFICATIONS],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.EVALUATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.SUBMISSIONS],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.FORM_BUILDER],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.FEEDBACK],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.COLLABORATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.REPORTS],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.ADVANCED],
  ];

  const settingsGroups = visibleGroups
    ? allGroups.filter((group) => visibleGroups.includes(group.id))
    : allGroups;

  return (
    <div className={styles.groupsSection}>
      <div className={styles.panelGrid}>
        {settingsGroups.map((group) => {
          const sectionEntries = entriesBySection.get(group.id) ?? [];
          return (
            <div key={group.id} className={styles.panelItem}>
              {sectionEntries.length > 0 && (
                <ObjectPresenceBadge
                  entries={sectionEntries}
                  className={styles.presenceStack}
                  labelRenderer={(entry) => `${entry.actor.name} está em ${group.title}`}
                />
              )}
              <ActionPanel
                title={group.title}
                description={group.description}
                icon={group.icon}
                variant={"red"}
                onClick={() => onNavigate(group.id)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SettingsGroupSection;
