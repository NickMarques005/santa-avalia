import React from "react";
import { SettingChatEnabled, SettingChatModeration, SettingChatRetention } from "../atoms/chat.atoms";
import styles from "../SettingsViews.module.scss";
 
const SettingsChatView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingChatEnabled />
    <SettingChatModeration />
    <SettingChatRetention />
  </div>
);
 
export default SettingsChatView;