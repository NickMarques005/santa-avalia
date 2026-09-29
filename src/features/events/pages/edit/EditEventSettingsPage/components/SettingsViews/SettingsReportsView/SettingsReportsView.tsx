import React from "react";
import {
  SettingReportsAllowEvaluatorSelfReports,
  SettingReportsPrimaryColor,
  SettingReportsLogoUrl,
} from "../atoms/reports.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsReportsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingReportsAllowEvaluatorSelfReports />
    <SettingReportsPrimaryColor />
    <SettingReportsLogoUrl />
  </div>
);

export default SettingsReportsView;
