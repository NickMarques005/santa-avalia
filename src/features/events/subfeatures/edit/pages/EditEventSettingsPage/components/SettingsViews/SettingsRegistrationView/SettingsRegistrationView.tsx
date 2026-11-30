import React from "react";
import {
  SettingRegistrationEnabled,
  SettingRegistrationApproval,
  SettingRegistrationMaxParticipants,
  SettingRegistrationDeadline,
  SettingRegistrationAllowDirectAdd,
} from "../atoms/registration.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsRegistrationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingRegistrationEnabled />
    <SettingRegistrationApproval />
    <SettingRegistrationMaxParticipants />
    <SettingRegistrationDeadline />
    <SettingRegistrationAllowDirectAdd />
  </div>
);

export default SettingsRegistrationView;
