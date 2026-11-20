import React from "react";
import WrapperLogoApp from "../../../primitives/logo/WrapperLogoApp";
import styles from "./MainHeader.module.scss";
import { MainHeaderProps } from "./types";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import {
  MainHeaderOptionKey,
  mainHeaderOptions,
} from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import AppMainMenuTabBar from "../../tab/AppMainMenuTabBar";
import MainPaths from "@/shared/constants/paths/mainPaths";
import MainSidebar from "@/features/app/components/MainSidebar";
import { mainSidebarOptions } from "@/features/app/constants/MainSidebar.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import {
  useHeaderComponentSize,
  getSizeInPixels,
} from "@/shared/hooks/ui/useHeaderComponentSize";
import UserNavigationContainer from "../../UserNavigationContainer";
import AuthNavigationContainer from "../../AuthNavigationContainer";
import { defaultSolidHeaderToggleItems } from "@/shared/constants/controls/toggle/default-header.toggles";
import RouteBadge from "@/shared/components/primitives/badge/RouteBadge";
import { RiMenuFoldLine, RiMenuUnfoldLine } from "react-icons/ri";
import PublicSearchButton from "@/features/main/components/PublicSearchButton";
import PublicLiveEventsButton from "@/features/main/components/PublicLiveEventsButton";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import useFloatingObstacle from "@/shared/hooks/ui/drag/useFloatingObstacle";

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
  variant = "default",
}) => {
  const { navigateToMainRoot } = useMainNavigation();
  const { isTabletSmallDown, isTabletDown } = useResponsive();

  const headerSizes = useHeaderComponentSize("main");
  const isToggleMenuActive = sidebarToggle.isOpen;
  const authToggle = togglesState?.["auth"];

  const isSupportVariant = variant === "doc" || variant === "help";

  // Widgets flutuantes (DraggableFloating) desviam deste elemento.
  const obstacleRef = useFloatingObstacle();

  return (
    <>
      <div ref={obstacleRef} className="header-fixed-wrapper">
        <header className={styles.header}>
          <div className={styles.headerWrapper}>
            <div className={styles.left}>
              {accountData && (
                <IconToggleButton
                  icon={isToggleMenuActive ? RiMenuUnfoldLine : RiMenuFoldLine}
                  ariaLabel="Abrir menu principal"
                  title="Menu"
                  onClick={sidebarToggle.toggle}
                  ref={
                    sidebarToggle.triggerRef as React.RefObject<HTMLButtonElement>
                  }
                  className={styles.toggleMenu}
                  style={{
                    height: getSizeInPixels(headerSizes.iconButton),
                    width: getSizeInPixels(headerSizes.iconButton),
                  }}
                  radius={"rounded"}
                  variant={"filled"}
                  scheme={"white"}
                />
              )}

              <WrapperLogoApp
                navigateTo={navigateToMainRoot}
                variant={"default"}
                size={headerSizes.logo}
                showLabel={!isTabletDown}
              />
            </div>

            {!isSupportVariant && !isTabletSmallDown && (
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
              {!isSupportVariant && (
                <>
                  <PublicSearchButton scheme="light" />
                  <PublicLiveEventsButton />
                </>
              )}

              {isSupportVariant && (
                <div className={styles.routeBadgeWrap}>
                  <RouteBadge variant={variant} />
                </div>
              )}

              {accountData ? (
                <UserNavigationContainer
                  variant="filled"
                  scheme={"white"}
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
            triggerRef={
              sidebarToggle.triggerRef as React.RefObject<HTMLElement | null>
            }
          />
        )}
      </div>
    </>
  );
};
export default MainHeader;
