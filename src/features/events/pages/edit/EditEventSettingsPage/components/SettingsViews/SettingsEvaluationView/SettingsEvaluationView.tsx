import React from "react";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationMultipleRounds,
  SettingEvaluationResultsVisible,
  SettingEvaluationConsolidationMethod,
  SettingEvaluationOutlierThreshold,
} from "../atoms/evaluation.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsEvaluationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingEvaluationAnonymous />
    <SettingEvaluationFeedbackPublic />
    <SettingEvaluationResultsVisible />
    <SettingEvaluationMultipleRounds />
    <SettingEvaluationConsolidationMethod />
    <SettingEvaluationOutlierThreshold />
  </div>
);

export default SettingsEvaluationView;
