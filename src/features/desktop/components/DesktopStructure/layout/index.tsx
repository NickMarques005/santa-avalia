import { Outlet } from "react-router-dom";
import clsx from "clsx";
import styles from "./DesktopLayout.module.scss";
import {
  desktopSidebarOptions,
  desktopSidebarSettingsOptions,
} from "@/features/desktop/constants/DesktopSidebar.options";
import { useDesktopSidebarOptionHandler } from "@/shared/hooks/options/useDesktopSidebarOptionHandler";
import DesktopSidebar from "@/features/desktop/components/DesktopSidebar";
import { useDesktopSidebar } from "@/features/desktop/contexts/DesktopSidebarContext";
import { useDesktopContentScroll } from "@/features/desktop/contexts/DesktopContentScrollContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import AppMenuPopover from "@/shared/components/overlay/popover/AppMenuPopover";
import AccountMenuPopover from "@/shared/components/overlay/popover/AccountMenuPopover";
import NotificationController from "@/features/notifications/controller/NotificationController";
import MobileDesktopHeader from "@/shared/components/navigation/header/MobileDesktopHeader";
import MobileDesktopSidebar from "@/features/desktop/components/MobileDesktopSidebar";
import useScrollbarWidth from "@/shared/hooks/ui/scroll/useScrollbarWidth";
import { useRef, useMemo, Suspense } from "react";
import {
  AccountInfo,
  HeaderBadgesMeta,
} from "@/shared/types/components/header.types";
import { TogglesMap } from "@/shared/types/components/toggle.types";
import useDesktopToggleBehavior from "../hooks/useDesktopSidebarToggle";
import SkeletonDesktopPage from "@/features/desktop/components/SkeletonDesktopPage";
import RouteLoadingFallback from "@/app/router/route-components/RouteLoadingFallback";
import { useNotifications } from "@/app/contexts/global/app/notifications/NotificationsContext/useNotifications";

const DesktopLayout = () => {
  const { user } = useUser();
  const { unreadCount } = useNotifications();
  const { isTabletDown } = useResponsive();
  const { ownsScroll } = useDesktopContentScroll();
  const layoutRef = useRef<HTMLDivElement | null>(null);

  useScrollbarWidth({
    containerRef: layoutRef,
    cssVarName: "--default-scrollbar-width",
    throttleMs: 60,
  });

  const {
    collapsed,
    rtl,
    desktopLocation,
    handleToggleSidebarCollapse,
    handleToggleSidebarRtl,
  } = useDesktopSidebar();

  const { toggles, handleToggleOption } = useDesktopToggleBehavior();

  const { handleOptionClick } = useDesktopSidebarOptionHandler({
    handleNotifications: () => handleToggleOption("notifications"),
    handleAccount: () => handleToggleOption("account"),
    handleAppMenu: () => handleToggleOption("app"),
  });

  const togglesState = useMemo<TogglesMap>(
    () => ({
      menu: toggles.menu,
      notifications: toggles.notifications,
      account: toggles.account,
      app: toggles.app,
    }),
    [toggles],
  );

  const accountData = useMemo<AccountInfo | undefined>(() => {
    if (!user) return undefined;
    return {
      userName: user.name ?? null,
      accountImageUri: user.avatar ?? null,
      userRole: user.role,
    };
  }, [user]);

  const headerBadges = useMemo<HeaderBadgesMeta>(
    () => ({
      notifications: unreadCount,
    }),
    [unreadCount],
  );

  const appMenuToggle = toggles.app;
  const notificationsToggle = toggles.notifications;
  const accountToggle = toggles.account;
  const menuToggle = toggles.menu;

  return (
    <div
      className={clsx(
        styles.layoutContainer,
        isTabletDown && styles.withHeader,
        rtl && styles.rtl,
      )}
    >
      {!isTabletDown && (
        <DesktopSidebar
          collapsed={collapsed}
          rtl={rtl}
          desktopLocation={desktopLocation}
          handleToggleSidebarCollapse={handleToggleSidebarCollapse}
          handleToggleSidebarRtl={handleToggleSidebarRtl}
          desktopMenuItems={desktopSidebarOptions}
          desktopMenuSettingItems={desktopSidebarSettingsOptions}
          user={user}
          handleOptionClick={handleOptionClick}
          toggles={toggles}
        />
      )}

      {isTabletDown && menuToggle && (
        <MobileDesktopSidebar
          isOpen={menuToggle.isOpen ?? false}
          onClose={menuToggle.close}
          menuItems={desktopSidebarOptions}
          userRole={user?.role}
          desktopLocation={desktopLocation}
          width={280}
          closeOnEsc={true}
        />
      )}

      <main
        data-scroll="desktop-content"
        className={clsx(
          styles.desktopContent,
          ownsScroll && styles.ownScroll,
          isTabletDown && styles.withHeader,
        )}
        ref={layoutRef}
      >
        {isTabletDown && (
          <MobileDesktopHeader
            onMenuToggle={() => handleToggleOption("menu")}
            menuTriggerRef={toggles.menu?.triggerRef}
            togglesState={togglesState}
            accountData={accountData}
            headerBadges={headerBadges}
          />
        )}
        <Suspense fallback={<RouteLoadingFallback><SkeletonDesktopPage /></RouteLoadingFallback>}>
          <Outlet />
        </Suspense>
      </main>

      {appMenuToggle && (
        <AppMenuPopover
          isOpen={appMenuToggle.isOpen ?? false}
          onClose={appMenuToggle.close}
          triggerRef={appMenuToggle.triggerRef}
          userRole={user?.role}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}

      {accountToggle && user && (
        <AccountMenuPopover
          isOpen={accountToggle.isOpen}
          onClose={accountToggle.close}
          triggerRef={accountToggle.triggerRef}
          name={user.name}
          email={user.email}
          avatarUri={user.avatar}
          userRole={user.role}
          username={user.username}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}

      {notificationsToggle && (
        <NotificationController
          isOpen={notificationsToggle.isOpen ?? false}
          onClose={notificationsToggle.close}
          triggerRef={notificationsToggle.triggerRef}
          placement={!isTabletDown ? "right-end" : "bottom-end"}
        />
      )}
    </div>
  );
};

export default DesktopLayout;
