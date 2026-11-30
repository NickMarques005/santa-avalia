import React from "react";
import {
  SettingFormBuilderAllowGeneralComment,
  SettingFormBuilderAutoVersioning,
  SettingFormBuilderAverageScore,
  SettingFormBuilderMaxScore,
  SettingFormBuilderQuestionsRequired,
  SettingFormBuilderRequireJustification,
  SettingFormBuilderScoringMode,
  SettingFormBuilderShowWeights,
} from "../atoms/formBuilder.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsFormBuilderView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingFormBuilderAutoVersioning />
    <SettingFormBuilderQuestionsRequired />
    <SettingFormBuilderScoringMode />
    <SettingFormBuilderMaxScore />
    <SettingFormBuilderRequireJustification />
    <SettingFormBuilderAverageScore />
    <SettingFormBuilderAllowGeneralComment />
    <SettingFormBuilderShowWeights />
  </div>
);

export default SettingsFormBuilderView;
