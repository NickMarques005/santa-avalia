import React from "react";
import {
  SettingCollaborationPresence,
  SettingCollaborationShowCursors,
} from "../atoms/collaboration.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsCollaborationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingCollaborationPresence />
    <SettingCollaborationShowCursors />
  </div>
);

export default SettingsCollaborationView;
