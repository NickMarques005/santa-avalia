import React from "react";
import {
  SettingReportsAllowEvaluatorSelfReports,
  SettingReportsPrimaryColor,
  SettingReportsLogo,
} from "../atoms/reports.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsReportsView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingReportsAllowEvaluatorSelfReports />
    <SettingReportsPrimaryColor />
    <SettingReportsLogo />
  </div>
);

export default SettingsReportsView;
