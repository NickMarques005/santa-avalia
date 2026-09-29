import React from "react";
import { SettingAdvancedExportData } from "../atoms/advanced.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsAdvancedView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingAdvancedExportData />
  </div>
);

export default SettingsAdvancedView;
