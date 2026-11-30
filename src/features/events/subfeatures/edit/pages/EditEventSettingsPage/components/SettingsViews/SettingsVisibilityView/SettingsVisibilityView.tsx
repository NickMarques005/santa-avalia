import React from "react";
import { SettingVisibility } from "../atoms/visibility.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsVisibilityView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingVisibility />
  </div>
);

export default SettingsVisibilityView;
