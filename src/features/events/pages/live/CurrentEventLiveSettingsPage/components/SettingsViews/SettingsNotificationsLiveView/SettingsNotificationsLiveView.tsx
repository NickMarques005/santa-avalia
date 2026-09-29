import React from "react";
import {
  SettingNotificationPush,
  SettingNotificationEmailProjectFinalized,
} from "@/features/events/pages/edit/EditEventSettingsPage/components/SettingsViews/atoms/notification.atoms";
import styles from "@/features/events/pages/edit/EditEventSettingsPage/components/SettingsViews/SettingsViews.module.scss";

// Versão curada de SettingsNotificationsView pro evento em andamento —
// emailOnMemberJoined (entrada de membro) e digestFrequency não têm efeito
// prático com o evento já rolando, então ficam fora daqui (mas continuam
// completos em EditEventSettingsPage). Mantém os MESMOS átomos/campo do form
// de Edit — não duplica lógica, só compõe um subconjunto.
const SettingsNotificationsLiveView: React.FC = () => (
  <div className={styles.viewContent}>
    <SettingNotificationPush />
    <SettingNotificationEmailProjectFinalized />
  </div>
);

export default SettingsNotificationsLiveView;
