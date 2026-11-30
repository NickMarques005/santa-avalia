import React from "react";
import styles from "./SettingsGroupSection.module.scss";
import {
  SETTINGS_VIEW_METADATA,
  SETTINGS_VIEWS,
} from "../../../../types/settings.view.types";
import { SettingsGroupSectionProps } from "./types";
import ActionPanel from "@/shared/components/composition/action-bar/ActionPanel";
import PresenceFloatingWrapper from "@/shared/components/collaboration/PresenceFloatingWrapper";
import { useSettingsCollaboration } from "@/features/events/subfeatures/edit/contexts/SettingsCollaborationContext";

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
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.COLLABORATION],
    SETTINGS_VIEW_METADATA[SETTINGS_VIEWS.REPORTS],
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
            <PresenceFloatingWrapper
              key={group.id}
              entries={sectionEntries}
              fill={false}
              right="1.1rem"
              className={styles.panelItem}
              labelRenderer={(entry) => `${entry.actor.name} está em ${group.title}`}
            >
              <ActionPanel
                title={group.title}
                description={group.description}
                icon={group.icon ?? undefined}
                variant={"red"}
                onClick={() => onNavigate(group.id)}
              />
            </PresenceFloatingWrapper>
          );
        })}
      </div>
    </div>
  );
};

export default SettingsGroupSection;
