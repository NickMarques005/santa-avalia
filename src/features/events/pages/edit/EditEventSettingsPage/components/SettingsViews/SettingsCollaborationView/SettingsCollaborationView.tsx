import React from "react";
import { SettingCollaborationPresence } from "../atoms/collaboration.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsCollaborationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingCollaborationPresence />
  </div>
);

export default SettingsCollaborationView;
