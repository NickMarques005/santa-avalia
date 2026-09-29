import React from "react";
import {
  SettingSubmissionsDeadline,
  SettingSubmissionsEditsAfterDeadline,
} from "../atoms/submissions.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsSubmissionsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingSubmissionsDeadline />
    <SettingSubmissionsEditsAfterDeadline />
  </div>
);

export default SettingsSubmissionsView;
