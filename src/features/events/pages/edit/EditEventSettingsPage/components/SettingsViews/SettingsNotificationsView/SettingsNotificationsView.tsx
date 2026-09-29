import React from "react";
import {
  SettingNotificationEmailMemberJoined,
  SettingNotificationEmailProjectFinalized,
  SettingNotificationPush,
  SettingNotificationDigestFrequency,
} from "../atoms/notification.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsNotificationsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationEmailMemberJoined />
    <SettingNotificationEmailProjectFinalized />
    <SettingNotificationPush />
    <SettingNotificationDigestFrequency />
  </div>
);
 
export default SettingsNotificationsView;