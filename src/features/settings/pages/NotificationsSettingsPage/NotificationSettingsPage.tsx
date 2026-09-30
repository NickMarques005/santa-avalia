import SettingsMainContainer from "@/features/settings/components/SettingsMainContainer";
import PushDeviceSection from "./components/PushDeviceSection/PushDeviceSection";
import NotificationMatrixSection from "./components/NotificationMatrixSection/NotificationMatrixSection";
import styles from "./NotificationsSettingsPage.module.scss";

const NotificationSettingsPage = () => {
  return (
    <SettingsMainContainer
      title="Notificações"
      description="Gerencie onde e quais avisos você deseja receber."
    >
      <div className={styles.sectionsWrapper}>
        <PushDeviceSection />
        <NotificationMatrixSection />
      </div>
    </SettingsMainContainer>
  );
};

export default NotificationSettingsPage;
