import React from "react";
import {
  SettingDisplayShowProjects,
  SettingDisplayShowDisciplines,
  SettingDisplayShowMembers,
} from "../atoms/display.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsDisplayView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingDisplayShowProjects />
    <SettingDisplayShowDisciplines />
    <SettingDisplayShowMembers />
  </div>
);

export default SettingsDisplayView;
