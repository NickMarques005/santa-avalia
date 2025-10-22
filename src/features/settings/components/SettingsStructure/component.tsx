import styles from "./SettingsStructure.module.scss";
import { Outlet } from "react-router-dom";
import MainPageFooter from "@/shared/components/footer/MainPageFooter";
import SettingsSidebar from "@/shared/components/sidebar/MobileSettingsSidebar";

const SettingsStructure = () => {

  return (
    <div className={styles.settingsContainer}>
      <main className={styles.settingsContent}>
        <div className={styles.settingsWrapper}>
          <SettingsSidebar />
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
