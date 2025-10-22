import React from "react";
import WrapperLogoApp from "../../logo/WrapperLogoApp";
import styles from "./MainHeader.module.scss";
import { MainHeaderProps } from "./types";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import { MainHeaderOptionKey, mainHeaderOptions } from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import AppMainMenuTabBar from "../../tab/AppMainMenuTabBar";
import MainPaths from "@/shared/constants/paths/mainPaths";
import BaseIcon from "../../icon/BaseIcon";
import MainSidebar from "../../sidebar/MainSidebar";
import { mainSidebarOptions } from "@/shared/constants/options/sidebar/MainSidebar.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useHeaderComponentSize, getSizeInPixels } from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../navigation/UserNavigationContainer";
import AuthNavigationContainer from "../../navigation/AuthNavigationContainer";
import { defaultSolidHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";

const routeMap = {
  events: MainPaths.EVENTS,
  collaborators: MainPaths.COLLABORATORS,
  projects: MainPaths.PROJECTS,
  about: MainPaths.ABOUT,
} as Record<MainHeaderOptionKey, string>;

const MainHeader: React.FC<MainHeaderProps> = ({
  sidebarToggle,
  togglesState,
  accountData,
  headerBadges,
}) => {
  const { hardNavigateToMainRoot } = useMainNavigation();
  const { isTabletSmallDown } = useResponsive();
  const headerSizes = useHeaderComponentSize("main");

  const isToggleMenuActive = sidebarToggle.isOpen;
  const authToggle = togglesState?.["auth"];

  return (
    <>
      <div className="header-fixed-wrapper">
        <header className={styles.header}>
          <div className={styles.headerWrapper}>
            <div className={styles.left}>
              {accountData && (
                <button
                  aria-label="Abrir menu principal"
                  title="Menu"
                  onClick={sidebarToggle.toggle}
                  ref={sidebarToggle.triggerRef as React.RefObject<HTMLButtonElement>}
                  className={styles.toggleMenu}
                  style={{
                    height: getSizeInPixels(headerSizes.iconButton),
                    width: getSizeInPixels(headerSizes.iconButton),
                  }}
                >
                  <BaseIcon
                    name={isToggleMenuActive ? "RiMenuUnfoldLine" : "RiMenuFoldLine"}
                    color={"#999"}
                    size={getSizeInPixels(headerSizes.iconButton) - 20}
                  />
                </button>
              )}

              <WrapperLogoApp
                navigateTo={hardNavigateToMainRoot}
                variant={"default"}
                showLabel
                size={headerSizes.logo}
              />
            </div>

            {!isTabletSmallDown && (
              <div className={styles.center}>
                <div className={styles.menuWrapper}>
                  <AppMainMenuTabBar
                    options={mainHeaderOptions}
                    routeMap={routeMap}
                    size="md"
                    activeColor="#d12a30"
                    matchEnd={false}
                  />
                </div>
              </div>
            )}

            <div className={styles.right}>
              {accountData ? (
                <UserNavigationContainer
                  variant="default"
                  headerType="main"
                  toggleItems={defaultSolidHeaderToggleItems}
                  togglesState={togglesState}
                  accountData={accountData}
                  toggleBadges={headerBadges}
                  useCompact={true}
                  hideMobileIcons={true}
                />
              ) : (
                <AuthNavigationContainer
                  onAuthToggle={authToggle?.toggle ?? (() => {})}
                  isAuthOpen={authToggle?.isOpen ?? false}
                  variant="light"
                  size="md"
                />
              )}
            </div>
          </div>
        </header>

        {accountData && (
          <MainSidebar
            isOpen={sidebarToggle.isOpen}
            onClose={sidebarToggle.close}
            menuItems={mainSidebarOptions}
            userRole={accountData?.userRole}
            triggerRef={sidebarToggle.triggerRef as React.RefObject<HTMLElement | null>}
          />
        )}
      </div>
    </>
  );
};

export default MainHeader;