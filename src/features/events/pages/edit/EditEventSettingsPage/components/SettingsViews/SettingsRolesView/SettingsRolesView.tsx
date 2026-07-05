import React from "react";
import { SettingRolesPermissions } from "../atoms/roles.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsRolesView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingRolesPermissions />
  </div>
);

export default SettingsRolesView;