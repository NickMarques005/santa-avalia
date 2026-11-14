import React from "react";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationResultsVisible,
  SettingEvaluationResultScale,
  SettingEvaluationConsolidationMethod,
  SettingEvaluationOutlierThreshold,
} from "../atoms/evaluation.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsEvaluationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingEvaluationAnonymous />
    <SettingEvaluationFeedbackPublic />
    <SettingEvaluationResultsVisible />
    <SettingEvaluationResultScale />
    <SettingEvaluationConsolidationMethod />
    <SettingEvaluationOutlierThreshold />
  </div>
);

export default SettingsEvaluationView;
