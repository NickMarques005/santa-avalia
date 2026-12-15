import React from "react";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationGradesPublic,
  SettingEvaluationResultsVisible,
  SettingEvaluationResultScale,
  SettingEvaluationConsolidationMethod,
  SettingEvaluationOutlierThreshold,
  SettingEvaluationTimerMinutes,
} from "../atoms/evaluation.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsEvaluationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingEvaluationTimerMinutes />
    <SettingEvaluationAnonymous />
    <SettingEvaluationFeedbackPublic />
    <SettingEvaluationGradesPublic />
    <SettingEvaluationResultsVisible />
    <SettingEvaluationResultScale />
    <SettingEvaluationConsolidationMethod />
    <SettingEvaluationOutlierThreshold />
  </div>
);

export default SettingsEvaluationView;
