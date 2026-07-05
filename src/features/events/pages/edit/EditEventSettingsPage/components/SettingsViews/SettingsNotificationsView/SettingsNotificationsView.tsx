import React from "react";
import {
  SettingNotificationEmailRegistration,
  SettingNotificationEmailProjectSubmission,
  SettingNotificationPush,
  SettingNotificationDigestFrequency,
} from "../atoms/notification.atoms";
import styles from "../SettingsViews.module.scss";
 
const SettingsNotificationsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationEmailRegistration />
    <SettingNotificationEmailProjectSubmission />
    <SettingNotificationPush />
    <SettingNotificationDigestFrequency />
  </div>
);
 
export default SettingsNotificationsView;