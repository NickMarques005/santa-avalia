import React, { useRef, useMemo } from "react";
import MainHeader from "@/shared/components/navigation/header/MainHeader";
import styles from "./DefaultStructure.module.scss";
import { Outlet } from "react-router-dom";
import MainPageFooter from "@/shared/components/navigation/footer/MainPageFooter";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useGenericToggle } from "@/shared/hooks/toggle/useGenericToggle";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mainHeaderOptions } from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import MainPaths from "@/shared/constants/paths/mainPaths";
import { MainHeaderOptionKey } from "@/shared/constants/options/menu/app/MainHeaderMenu.options";
import MainBottomNavigation from "@/shared/components/navigation/nav-bar/MainBottomNavigation";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import UserNotificationsPopover from "@/features/notifications/components/UserNotificationsPopover";
import useDefaultToggleBehavior from "../../hooks/useDefaultToggleBehavior";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import AuthNavigationDrawer from "@/shared/components/overlay/drawer/AuthNavigationDrawer";
import Page from "@/shared/components/layout/Page";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import { AccountInfo, HeaderBadgesMeta } from "@/shared/types/components/header.types";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";

const routeMap = {
  events: MainPaths.EVENTS,
  collaborators: MainPaths.COLLABORATORS,
  projects: MainPaths.PROJECTS,
  about: MainPaths.ABOUT,
} as Record<MainHeaderOptionKey, string>;

const DefaultStructure: React.FC = () => {
  const { user } = useUser();
  const { isTabletSmallDown } = useResponsive();
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const sidebarToggle = useGenericToggle(false);
  const { toggles } = useDefaultToggleBehavior();

  const togglesState: TogglesMap = {
    menu: sidebarToggle,
    account: toggles.account,
    notifications: toggles.notifications,
    chat: toggles.chat,
    auth: toggles.auth,
  };

  const accountData = useMemo<AccountInfo | undefined>(() => {
    if (!user) return undefined;
    return {
      userName: user.name ?? null,
      accountImageUri: user.avatar ?? null,
      userRole: user.role,
    };
  }, [user?.name, user?.avatar, user?.role]);

  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({ notifications: 12, chat: 0 }),
    []
  );

  const accountToggle = toggles["account"];
  const notificationsToggle = toggles["notifications"];
  const authToggle = toggles["auth"];

  return (
    <>
      <Page
        scrollable
        scrollId={MAIN_LAYOUT_SCROLL_ID}
        ref={layoutRef}
        withHeader
        withBottomNav={isTabletSmallDown}
        className={styles.root}
        header={
          <MainHeader
            sidebarToggle={sidebarToggle}
            togglesState={togglesState}
            accountData={accountData}
            headerBadges={headerBadges}
          />
        }
        footer={<MainPageFooter />}
      >
        <Outlet />
      </Page>

      {/* Elementos fora do fluxo de scroll — portals e overlays */}

      {isTabletSmallDown && (
        <MainBottomNavigation
          options={mainHeaderOptions}
          routeMap={routeMap}
          activeColor="#d12a30"
          inactiveColor="#666"
          matchEnd={false}
        />
      )}

      {!user && isTabletSmallDown && (
        <AuthNavigationDrawer
          open={!!authToggle?.isOpen}
          onClose={authToggle?.toggle ?? (() => {})}
          variant="light"
          side="bottom"
        />
      )}

      {user && accountToggle && (
        <AccountMenuPopover
          isOpen={accountToggle.isOpen}
          onClose={accountToggle.close}
          triggerRef={accountToggle.triggerRef}
          name={user.name}
          email={user.email}
          avatarUri={user.avatar || ""}
          userRole={user.role}
          username={user.username}
          placement="bottom-end"
        />
      )}

      {user && notificationsToggle && (
        <UserNotificationsPopover
          isOpen={notificationsToggle.isOpen}
          onClose={notificationsToggle.close}
          triggerRef={notificationsToggle.triggerRef}
          placement="bottom-end"
        />
      )}
    </>
  );
};

export default DefaultStructure;