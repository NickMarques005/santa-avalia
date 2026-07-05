import React from "react";
import {
  SettingFeedbackEnabled,
  SettingFeedbackAnonymous,
  SettingFeedbackPublicComments,
  SettingFeedbackResultsVisibleToEvaluators,
} from "../atoms/feedback.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsFeedbackView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingFeedbackEnabled />
    <SettingFeedbackAnonymous />
    <SettingFeedbackPublicComments />
    <SettingFeedbackResultsVisibleToEvaluators />
  </div>
);

export default SettingsFeedbackView;
