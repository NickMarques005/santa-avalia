import styles from "./SettingsStructure.module.scss";
import { Outlet } from "react-router-dom";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import SettingsNavSidebar from "@/features/settings/components/SettingsNavSidebar";

const SettingsStructure = () => {

  return (
    <div className={styles.settingsContainer}>
      <main className={styles.settingsContent}>
        <div className={styles.settingsWrapper}>
          <SettingsNavSidebar />
          <div className={styles.content}>
            <Outlet />
          </div>
        </div>
      </main>
      <MainPageFooter/>
    </div>
  );
};

export default SettingsStructure;
