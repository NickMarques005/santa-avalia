import React from "react";
import {
  SettingAdvancedFreezeEvent,
  SettingAdvancedDuplicateEvent,
  SettingAdvancedExportData,
  SettingAdvancedArchiveEvent,
  SettingAdvancedDeleteEvent,
} from "../atoms/advanced.atoms";
import styles from "../SettingsViews.module.scss";
import advancedStyles from "./SettingsAdvancedView.module.scss";

const SettingsAdvancedView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingAdvancedFreezeEvent />
    <SettingAdvancedDuplicateEvent />
    <SettingAdvancedExportData />

    <div className={advancedStyles.dangerZone}>
      <span className={advancedStyles.dangerZoneLabel}>Zona de perigo</span>
      <SettingAdvancedArchiveEvent />
      <SettingAdvancedDeleteEvent />
    </div>
  </div>
);

export default SettingsAdvancedView;
