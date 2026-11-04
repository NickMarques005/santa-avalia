import React from "react";
import {
  SettingNotificationNotifyRoles,
  SettingNotificationReminderBeforeStart,
  SettingNotificationReminderEndingSoon,
  SettingNotificationReminderPendingEvaluations,
} from "../atoms/notification.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsNotificationsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationNotifyRoles />
    <SettingNotificationReminderBeforeStart />
    <SettingNotificationReminderEndingSoon />
    <SettingNotificationReminderPendingEvaluations />
  </div>
);

export default SettingsNotificationsView;
