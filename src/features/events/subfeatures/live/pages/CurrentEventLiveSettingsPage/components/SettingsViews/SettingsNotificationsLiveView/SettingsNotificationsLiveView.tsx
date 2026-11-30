import React from "react";
import {
  SettingNotificationNotifyRoles,
  SettingNotificationReminderEndingSoon,
  SettingNotificationReminderPendingEvaluations,
} from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/atoms/notification.atoms";
import styles from "@/features/events/subfeatures/edit/pages/EditEventSettingsPage/components/SettingsViews/SettingsViews.module.scss";

// Versão curada de SettingsNotificationsView pro evento em andamento — o lembrete de
// "antes do início" não tem mais o que fazer com o evento já rolando, então fica fora
// daqui (mas continua completo em EditEventSettingsPage). Mantém os MESMOS átomos/campo
// do form de Edit — não duplica lógica, só compõe um subconjunto.
const SettingsNotificationsLiveView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationNotifyRoles />
    <SettingNotificationReminderEndingSoon />
    <SettingNotificationReminderPendingEvaluations />
  </div>
);

export default SettingsNotificationsLiveView;
