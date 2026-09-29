import { Suspense } from "react";
import styles from "./SettingsStructure.module.scss";
import { Outlet } from "react-router-dom";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import SettingsNavSidebar from "@/features/settings/components/SettingsNavSidebar";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import SettingsMobileNavigation from "../SettingsMobileNavigation";
import SkeletonSettingsPage from "@/features/settings/components/SkeletonSettingsPage";
import RouteLoadingFallback from "@/app/router/route-components/RouteLoadingFallback";

const SettingsStructure = () => {
  const { isTabletSmallDown } = useResponsive();

  return (
    <div className={styles.settingsContainer}>
      <main className={styles.settingsContent}>
        <div className={styles.settingsWrapper}>
          {isTabletSmallDown ? (
            <SettingsMobileNavigation />
          ) : (
            <SettingsNavSidebar />
          )}
          <div className={styles.content}>
            <Suspense fallback={<RouteLoadingFallback><SkeletonSettingsPage /></RouteLoadingFallback>}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </main>
      <MainPageFooter />
    </div>
  );
};

export default SettingsStructure;
