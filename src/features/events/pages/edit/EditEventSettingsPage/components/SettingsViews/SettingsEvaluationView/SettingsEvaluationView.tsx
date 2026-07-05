import React from "react";
import {
  SettingEvaluationAnonymous,
  SettingEvaluationFeedbackPublic,
  SettingEvaluationMultipleRounds,
} from "../atoms/evaluation.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsEvaluationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingEvaluationAnonymous />
    <SettingEvaluationFeedbackPublic />
    <SettingEvaluationMultipleRounds />
  </div>
);

export default SettingsEvaluationView;
