import React from "react";
import {
  SettingRegistrationEnabled,
  SettingRegistrationApproval,
  SettingRegistrationMaxParticipants,
  SettingRegistrationDeadline,
} from "../atoms/registration.atoms";
import styles from "../SettingsViews.module.scss";

const SettingsRegistrationView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingRegistrationEnabled />
    <SettingRegistrationApproval />
    <SettingRegistrationMaxParticipants />
    <SettingRegistrationDeadline />
  </div>
);

export default SettingsRegistrationView;
