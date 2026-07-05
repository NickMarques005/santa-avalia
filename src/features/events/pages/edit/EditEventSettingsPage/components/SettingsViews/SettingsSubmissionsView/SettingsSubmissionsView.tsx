import React from "react";
import { SettingSubmissionsEditsAfterDeadline } from "../atoms/submissions.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsSubmissionsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingSubmissionsEditsAfterDeadline />
  </div>
);

export default SettingsSubmissionsView;
