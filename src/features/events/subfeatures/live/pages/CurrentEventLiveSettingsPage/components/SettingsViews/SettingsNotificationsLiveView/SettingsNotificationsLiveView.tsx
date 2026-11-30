import React from "react";
import {
  SettingNotificationNotifyRoles,
  SettingNotificationReminderEndingSoon,
  SettingNotificationReminderPendingEvaluations,
} from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/atoms/notification.atoms";
import styles from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsViews.module.scss";

// Versão de SettingsNotificationsView para o evento em andamento, sem o lembrete "antes do início" (que
// continua em EditEventSettingsPage). Usa os mesmos átomos/campos do form de edição, só compõe um subconjunto.
const SettingsNotificationsLiveView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationNotifyRoles />
    <SettingNotificationReminderEndingSoon />
    <SettingNotificationReminderPendingEvaluations />
  </div>
);

export default SettingsNotificationsLiveView;
