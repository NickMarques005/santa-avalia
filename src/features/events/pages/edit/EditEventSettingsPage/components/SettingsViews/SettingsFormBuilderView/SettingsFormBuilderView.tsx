import React from "react";
import {
  SettingFormBuilderAllowGeneralComment,
  SettingFormBuilderAutoVersioning,
  SettingFormBuilderAverageScore,
  SettingFormBuilderConfirmationMessage,
  SettingFormBuilderMaxScore,
  SettingFormBuilderQuestionsRequired,
  SettingFormBuilderRequireJustification,
  SettingFormBuilderScoringMode,
  SettingFormBuilderShowWeights,
  SettingFormBuilderSubmissionMode,
} from "../atoms/formBuilder.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsFormBuilderView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingFormBuilderAutoVersioning />
    <SettingFormBuilderQuestionsRequired />
    <SettingFormBuilderScoringMode />
    <SettingFormBuilderMaxScore />
    <SettingFormBuilderSubmissionMode />
    <SettingFormBuilderConfirmationMessage />
    <SettingFormBuilderRequireJustification />
    <SettingFormBuilderAverageScore />
    <SettingFormBuilderAllowGeneralComment />
    <SettingFormBuilderShowWeights />
  </div>
);

export default SettingsFormBuilderView;
