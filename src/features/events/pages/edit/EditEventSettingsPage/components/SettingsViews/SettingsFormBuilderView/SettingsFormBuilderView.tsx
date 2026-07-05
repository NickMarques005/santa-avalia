import React from "react";
import {
  SettingFormBuilderEditsAfterSubmit,
  SettingFormBuilderMaxCollaborators,
  SettingFormBuilderRequiredFields,
} from "../atoms/formBuilder.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsFormBuilderView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingFormBuilderEditsAfterSubmit />
    <SettingFormBuilderMaxCollaborators />
    <SettingFormBuilderRequiredFields />
  </div>
);

export default SettingsFormBuilderView;
